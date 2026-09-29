const MeetingBriefComponent = {
  renderModalContent(brief) {
    const snap = brief.customer_snapshot || {};
    const memorySources = brief.memory_sources || [];

    let memoryAccordionHtml = memorySources.map(m => `
      <div class="memory-citation-card">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong style="color: var(--primary); font-size: 12px;">Memory #${m.number} — ${m.date}</strong>
          <span class="badge" style="background: #e2e8f0; color: #475569; font-size: 10px;">${m.importance} Importance</span>
        </div>
        <div style="font-weight: 600; color: var(--text-main); font-size: 13px;">${m.content}</div>
        <div style="font-size: 11px; color: var(--text-muted);">Source: ${m.source}</div>
      </div>
    `).join('');

    return `
      <div class="modal-card">
        <!-- Modal Header -->
        <div class="modal-header">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: 0.8px;">AI MEETING BRIEF — HINDSIGHT POWERED</div>
            <h2>${brief.account_name || 'ACME CORPORATION'}</h2>
            <p style="font-size: 13px; color: var(--text-muted);">${brief.meeting_title || 'Enterprise Contract Negotiation'}</p>
          </div>
          <button class="close-btn" onclick="App.closeModal()">&times;</button>
        </div>

        <div class="modal-body">
          <!-- Meeting Objective Banner -->
          <div class="brief-section">
            <div class="brief-section-title">MEETING OBJECTIVE</div>
            <div class="brief-quote">${brief.objective}</div>
          </div>

          <!-- Customer Snapshot & Key Stakeholders -->
          <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 16px;">
            <div class="brief-section">
              <div class="brief-section-title">CUSTOMER SNAPSHOT</div>
              <div style="display: flex; flex-direction: column; gap: 6px; font-size: 13px;">
                <div>Company: <strong>${snap.company || 'Acme Corporation'}</strong></div>
                <div>Deal Value: <strong style="color: var(--primary);">${snap.deal || '$185,000'}</strong></div>
                <div>Stage: <strong>${snap.stage || 'Negotiation'}</strong></div>
                <div>Health: <span class="badge-health badge-risk">${snap.health || 'AT RISK'}</span></div>
              </div>
            </div>

            <div class="brief-section">
              <div class="brief-section-title">KEY STAKEHOLDERS</div>
              <div style="display: flex; gap: 12px;">
                ${(brief.key_stakeholders || []).map(s => `
                  <div style="flex: 1; padding: 10px; background: white; border: 1px solid var(--border); border-radius: var(--radius-sm);">
                    <strong style="color: var(--text-main); font-size: 13.5px;">${s.name} — ${s.role}</strong>
                    <div style="font-size: 11.5px; color: var(--color-red); margin-top: 2px;">Concern: ${s.primary_concern}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- What Happened Before & Open Commitments -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="brief-section">
              <div class="brief-section-title">WHAT HAPPENED BEFORE</div>
              <ul style="padding-left: 18px; font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 4px;">
                ${(brief.what_happened_before || []).map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>

            <div class="brief-section">
              <div class="brief-section-title">OPEN COMMITMENTS</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${(brief.open_commitments || []).map(c => `
                  <div style="font-size: 12.5px; display: flex; justify-content: space-between; padding: 6px 10px; background: white; border-radius: 4px; border: 1px solid var(--border);">
                    <span>${c.title}</span>
                    <span style="font-weight: 700; font-size: 11px;">${c.status}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Competitive Context & Historical Strategy -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="brief-section">
              <div class="brief-section-title">COMPETITIVE CONTEXT</div>
              <div style="font-size: 12.5px; color: var(--text-main);">${brief.competitive_context}</div>
            </div>

            <div class="brief-section" style="background: #f0f9ff; border-color: #3b82f6;">
              <div class="brief-section-title" style="color: #1e40af;">HISTORICAL STRATEGY (HINDSIGHT REFLECT)</div>
              <div style="font-size: 12.5px; color: #1e3a8a; font-weight: 600;">${brief.historical_strategy}</div>
            </div>
          </div>

          <!-- AI Recommendation -->
          <div class="brief-section" style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-color: #2563eb;">
            <div class="brief-section-title" style="color: #1d4ed8; font-size: 13px;">💡 AI STRATEGIC RECOMMENDATION</div>
            <div style="font-size: 14px; font-weight: 700; color: #1e3a8a;">${brief.ai_recommendation}</div>
          </div>

          <!-- Questions to Ask & Risks -->
          <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
            <div class="brief-section">
              <div class="brief-section-title">RECOMMENDED QUESTIONS TO ASK</div>
              <ol style="padding-left: 18px; font-size: 12.5px; display: flex; flex-direction: column; gap: 4px;">
                ${(brief.questions_to_ask || []).map(q => `<li>${q}</li>`).join('')}
              </ol>
            </div>

            <div class="brief-section">
              <div class="brief-section-title">RISKS</div>
              <div style="display: flex; flex-direction: column; gap: 6px;">
                ${(brief.risks || []).map(r => `
                  <div style="font-size: 12px; padding: 4px 8px; border-radius: 4px; background: white; border: 1px solid var(--border);">
                    <strong style="color: var(--color-red);">${r.level}:</strong> ${r.desc}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Memory Sources Accordion (Hindsight Visibility) -->
          <div class="memory-accordion">
            <div class="accordion-header" onclick="MeetingBriefComponent.toggleAccordion()">
              <span style="display: flex; align-items: center; gap: 8px;">
                <i data-lucide="database" style="color: var(--primary);"></i>
                Generated using ${brief.memory_count || 8} relevant Hindsight memories
              </span>
              <i data-lucide="chevron-down" id="accordion-icon"></i>
            </div>
            <div class="accordion-body" id="accordion-body-content" style="display: none;">
              ${memoryAccordionHtml}
            </div>
          </div>

          <!-- Modal Footer Buttons -->
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 16px; margin-top: 8px;">
            <button class="btn btn-outline" onclick="App.generateFollowupEmail(${brief.deal_id || 1})">
              <i data-lucide="mail"></i> Generate Follow-up Strategy
            </button>
            <div style="display: flex; gap: 10px;">
              <button class="btn btn-outline" onclick="alert('Talking points exported to notes!')">
                <i data-lucide="copy"></i> Copy Talking Points
              </button>
              <button class="btn btn-primary" onclick="App.closeModal()">
                Done Preparing
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  toggleAccordion() {
    const body = document.getElementById('accordion-body-content');
    if (body) {
      body.style.display = body.style.display === 'none' ? 'flex' : 'none';
    }
  }
};
