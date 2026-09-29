const AssistantComponent = {
  chatHistory: [],

  async render() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Deal Assistant</h1>
          <p class="page-subtitle">Ask any deal question — DealMind uses persistent Hindsight memory for contextual, evidence-based answers.</p>
        </div>
      </div>

      <div id="assistant-layout-grid" style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px; align-items: start;">
        <!-- Chat Panel -->
        <div class="kpi-card" style="padding: 0; display: flex; flex-direction: column; height: 600px;">
          <div style="padding: 18px 22px; border-bottom: 1px solid var(--border); background: #f8fafc; border-radius: var(--radius-lg) var(--radius-lg) 0 0; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h3 style="font-size: 15px; font-weight: 700;">Deal Intelligence Chat</h3>
              <p style="font-size: 12px; color: var(--text-muted); margin: 0;">Powered by Hindsight Memory + Groq LLM</p>
            </div>
            <span class="badge" style="background:#ecfdf5; color:#059669; font-weight:700;">● Memory Active</span>
          </div>

          <!-- Chat Scroll Area -->
          <div id="assistant-chat-messages" style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px;">
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; padding: 14px 18px; border-radius: 0 var(--radius-md) var(--radius-md) var(--radius-md); font-size: 13.5px; color: #1e3a8a; line-height: 1.5;">
              <strong>DealMind AI:</strong> Hello Alex! I'm your deal intelligence assistant. I have access to persistent Hindsight memories across your deals. Ask me anything about your accounts, objections, competitors, or strategies.
            </div>
          </div>

          <!-- Input Bar -->
          <div style="padding: 16px; border-top: 1px solid var(--border); background: white;">
            <div style="display: flex; gap: 10px;">
              <input type="text" id="assistant-input" placeholder="Ask about any deal, objection, competitor, or strategy..." 
                style="flex:1; border: 1px solid var(--border); border-radius: var(--radius-md); padding: 10px 14px; font-size: 13.5px; outline: none;"
                onkeyup="if(event.key==='Enter') AssistantComponent.sendMessage()" />
              <button class="btn btn-primary" onclick="AssistantComponent.sendMessage()">
                <i data-lucide="send"></i> Ask
              </button>
            </div>
          </div>
        </div>

        <!-- Suggested Questions Panel (Disappears after first query) -->
        <div id="suggested-questions-panel" style="display: flex; flex-direction: column; gap: 16px;">
          <div class="kpi-card">
            <h3 style="font-size: 14px; font-weight: 700; margin-bottom: 12px;"><i data-lucide="lightbulb" style="color: #f59e0b;"></i> Suggested Questions</h3>
            <p style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 10px;">Click any suggestion to start your consultation.</p>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${[
                "What do I need to know before meeting Acme?",
                "What are Acme's biggest objections?",
                "Which competitors are involved in the Acme deal?",
                "What pricing strategies worked previously?",
                "What commitments are overdue?",
                "Why is the Acme deal at risk?",
                "Show similar historical deals.",
                "Summarize all Acme interactions."
              ].map(q => `
                <button class="btn btn-outline" style="text-align: left; font-size: 12px; justify-content: flex-start; line-height: 1.4; padding: 8px 10px;" onclick="AssistantComponent.quickAsk('${q.replace(/'/g, "\\'")}')">
                  <i data-lucide="message-circle" style="width: 14px; flex-shrink: 0;"></i> ${q}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  quickAsk(question) {
    const input = document.getElementById('assistant-input');
    if (input) input.value = question;
    this.sendMessage();
  },

  async sendMessage() {
    const input = document.getElementById('assistant-input');
    if (!input) return;
    const query = input.value.trim();
    if (!query) return;
    input.value = '';

    // Hide suggested questions panel after first query
    const sugPanel = document.getElementById('suggested-questions-panel');
    const layoutGrid = document.getElementById('assistant-layout-grid');
    if (sugPanel) {
      sugPanel.style.display = 'none';
    }
    if (layoutGrid) {
      layoutGrid.style.gridTemplateColumns = '1fr';
    }

    const chatContainer = document.getElementById('assistant-chat-messages');

    // Add user message
    chatContainer.innerHTML += `
      <div style="align-self: flex-end; background: var(--primary); color: white; padding: 12px 16px; border-radius: var(--radius-md) var(--radius-md) 0 var(--radius-md); font-size: 13.5px; max-width: 80%;">
        ${query}
      </div>
    `;

    // Add loading indicator
    chatContainer.innerHTML += `
      <div id="ai-loading" style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-muted);">
        <div style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%; animation: pulse 1s infinite;"></div>
        Searching Hindsight memories...
      </div>
    `;
    chatContainer.scrollTop = chatContainer.scrollHeight;

    try {
      const res = await DealMindAPI.askAssistant(query, 1);
      const r = res.response || {};

      document.getElementById('ai-loading')?.remove();

      const memCount = (r.memories || []).length;

      chatContainer.innerHTML += `
        <div style="background: #f8fafc; border: 1px solid var(--border); padding: 18px; border-radius: 0 var(--radius-md) var(--radius-md) var(--radius-md); font-size: 13px; max-width: 90%; display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase;">AI Response — ${r.confidence || 'Historical Evidence'}</div>

          <div style="background: #eff6ff; border-left: 3px solid var(--primary); padding: 10px 14px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 11px; font-weight: 700; color: #1e40af;">FACTS</div>
            <div style="font-size: 13px; color: #1e3a8a;">${r.facts || ''}</div>
          </div>

          <div style="background: #f0fdf4; border-left: 3px solid var(--color-green); padding: 10px 14px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 11px; font-weight: 700; color: #166534;">PATTERNS</div>
            <div style="font-size: 13px; color: #14532d;">${r.patterns || ''}</div>
          </div>

          <div style="background: #fefce8; border-left: 3px solid var(--color-yellow); padding: 10px 14px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 11px; font-weight: 700; color: #854d0e;">RECOMMENDATION</div>
            <div style="font-size: 13px; color: #713f12; font-weight: 600;">${r.recommendation || ''}</div>
          </div>

          <div style="font-size: 11.5px; color: var(--text-muted); display: flex; align-items: center; gap: 6px; border-top: 1px solid var(--border); padding-top: 8px;">
            <i data-lucide="database" style="width: 14px; color: var(--primary);"></i>
            <strong>Evidence:</strong> ${r.evidence || ''} | <strong>Memories Used:</strong> ${memCount}
          </div>
        </div>
      `;
      // Direct scroll down to newest answer
      setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }, 50);
      if (window.lucide) lucide.createIcons();
    } catch (e) {
      document.getElementById('ai-loading')?.remove();
      chatContainer.innerHTML += `
        <div style="background: #fef2f2; border: 1px solid #fecaca; padding: 12px; border-radius: var(--radius-md); font-size: 13px; color: var(--color-red);">
          Unable to process query. Please check backend connectivity.
        </div>
      `;
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }
};
