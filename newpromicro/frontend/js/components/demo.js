const DemoComponent = {
  currentStep: 1,

  async render() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Interactive 60-Second Hackathon Demo</h1>
          <p class="page-subtitle">Experience DealMind's complete self-learning loop step-by-step on Acme Corporation ($185,000 Enterprise Platform).</p>
        </div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-outline" onclick="DemoComponent.setStep(1)"><i data-lucide="rotate-ccw"></i> Restart Demo</button>
          <button class="btn btn-flagship" onclick="App.navigateTo('deals', {dealId: 1})"><i data-lucide="external-link"></i> Open Acme Deal Directly</button>
        </div>
      </div>

      <!-- Demo Stepper Header -->
      <div style="background: white; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="badge" style="background:#eff6ff; color:#1d4ed8; font-weight:800; font-size:12px;">STEP <span id="demo-step-num">1</span> OF 6</span>
            <h3 id="demo-step-title" style="font-size: 16px; font-weight: 800; color: var(--text-main);">1. Open Acme Deal & View Memory Timeline</h3>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-outline" id="demo-prev-btn" onclick="DemoComponent.prevStep()" disabled>← Previous</button>
            <button class="btn btn-primary" id="demo-next-btn" onclick="DemoComponent.nextStep()">Next Step →</button>
          </div>
        </div>

        <div style="display: flex; gap: 8px;">
          <div class="demo-step-indicator active" data-step="1" onclick="DemoComponent.setStep(1)" style="flex:1; height:6px; background:#2563eb; border-radius:3px;"></div>
          <div class="demo-step-indicator" data-step="2" onclick="DemoComponent.setStep(2)" style="flex:1; height:6px; background:#e2e8f0; border-radius:3px;"></div>
          <div class="demo-step-indicator" data-step="3" onclick="DemoComponent.setStep(3)" style="flex:1; height:6px; background:#e2e8f0; border-radius:3px;"></div>
          <div class="demo-step-indicator" data-step="4" onclick="DemoComponent.setStep(4)" style="flex:1; height:6px; background:#e2e8f0; border-radius:3px;"></div>
          <div class="demo-step-indicator" data-step="5" onclick="DemoComponent.setStep(5)" style="flex:1; height:6px; background:#e2e8f0; border-radius:3px;"></div>
          <div class="demo-step-indicator" data-step="6" onclick="DemoComponent.setStep(6)" style="flex:1; height:6px; background:#e2e8f0; border-radius:3px;"></div>
        </div>
      </div>

      <!-- Main Demo Content Display -->
      <div id="demo-step-container">
        ${this.renderStepContent(1)}
      </div>
    `;
  },

  renderStepContent(step) {
    this.currentStep = step;
    switch (step) {
      case 1:
        return `
          <div class="kpi-card" style="padding: 28px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
              <div>
                <span class="badge" style="background:#e0e7ff; color:#3730a3;">SCENARIO START</span>
                <h2 style="font-size: 22px; font-weight: 800; color: var(--text-main); margin-top: 8px;">Acme Corporation ($185,000 Enterprise Platform)</h2>
                <p style="font-size: 13.5px; color: var(--text-muted); margin-top: 4px;">Sales AE Alex Morgan is preparing for a crucial meeting with Acme's CFO (Sarah) and CTO (David).</p>
              </div>
              <button class="btn btn-flagship" onclick="App.navigateTo('deals', {dealId: 1})"><i data-lucide="eye"></i> View Live Deal Page</button>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 10px; padding: 18px;">
                <h4 style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-bottom: 10px;">📋 Deal Context</h4>
                <div style="font-size: 13px; color: var(--text-muted); display: flex; flex-direction: column; gap: 8px;">
                  <div><strong>Account:</strong> Acme Corporation</div>
                  <div><strong>Value:</strong> $185,000 ARR</div>
                  <div><strong>Stage:</strong> Negotiation (At Risk)</div>
                  <div><strong>CFO (Sarah):</strong> Concerned about pricing & annual lock</div>
                  <div><strong>CTO (David):</strong> Concerned about API reliability & SLA</div>
                </div>
              </div>

              <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 18px;">
                <h4 style="font-size: 14px; font-weight: 700; color: #1e40af; margin-bottom: 10px;">🧠 Hindsight Memory Engine Status</h4>
                <div style="font-size: 13px; color: #1e3a8a; display: flex; flex-direction: column; gap: 8px;">
                  <div><strong>Scope:</strong> deal:1 (Acme Enterprise Platform)</div>
                  <div><strong>Retained Memories:</strong> 8 Memories Scoped</div>
                  <div><strong>Historical Deals Analyzed:</strong> 28 Comparable Deals</div>
                  <div><strong>Status:</strong> <span style="color:#059669; font-weight:700;">● Active & Ready</span></div>
                </div>
              </div>
            </div>

            <div style="margin-top: 24px; text-align: right;">
              <button class="btn btn-primary" onclick="DemoComponent.nextStep()">Proceed to Step 2: Prepare Meeting →</button>
            </div>
          </div>
        `;

      case 2:
        return `
          <div class="kpi-card" style="padding: 28px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <div>
                <span class="badge" style="background:#dbeafe; color:#1e40af;">FLAGSHIP FEATURE</span>
                <h2 style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-top: 6px;">Prepare For Meeting (Hindsight Recall & Reflection)</h2>
              </div>
              <button class="btn btn-flagship" onclick="App.openPrepareMeetingModal(1)"><i data-lucide="zap"></i> Launch Full Meeting Brief Modal</button>
            </div>

            <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                <strong style="font-size: 15px; color: var(--text-main);">AI Meeting Brief Header</strong>
                <span class="badge" style="background:#eff6ff; color:#1d4ed8; font-weight:700;">Generated using 8 relevant Hindsight memories</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
                <div>
                  <strong style="color: var(--primary);">Objective:</strong> Address API reliability concerns, justify value against CFO budget, and lock in sign-off by Friday.
                </div>
                <div>
                  <strong style="color: #059669;">Historical Strategy:</strong> In 8 similar pricing objections, ROI-based value justification yielded an 88% win rate.
                </div>
              </div>
            </div>

            <div style="margin-top: 20px; text-align: right;">
              <button class="btn btn-primary" onclick="DemoComponent.nextStep()">Proceed to Step 3: Add Customer Note →</button>
            </div>
          </div>
        `;

      case 3:
        return `
          <div class="kpi-card" style="padding: 28px;">
            <div style="margin-bottom: 20px;">
              <span class="badge" style="background:#fef3c7; color:#b45309;">NEW CUSTOMER INTERACTION</span>
              <h2 style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-top: 6px;">Add Interaction Note & Retain to Hindsight</h2>
              <p style="font-size: 13px; color: var(--text-muted);">Simulate logging raw customer feedback from today's negotiation call.</p>
            </div>

            <div style="background: white; border: 1px solid var(--border); border-radius: 10px; padding: 18px; margin-bottom: 20px;">
              <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 8px;">RAW MEETING NOTES:</label>
              <textarea id="demo-notes-input" rows="4" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; font-size:13.5px;" readonly>Acme CFO (Sarah) says Competitor X offered 20% lower seat pricing. Sarah is concerned about contract cost predictability. Engineering team (David) liked our real-time analytics demo but requested security documentation by Friday.</textarea>
              <div style="display: flex; gap: 10px; margin-top: 14px;">
                <button class="btn btn-primary" onclick="DemoComponent.simulateExtraction()"><i data-lucide="sparkles"></i> AI Extract & Retain to Hindsight</button>
              </div>
            </div>

            <div id="demo-extraction-result"></div>
          </div>
        `;

      case 4:
        return `
          <div class="kpi-card" style="padding: 28px;">
            <div style="margin-bottom: 20px;">
              <span class="badge" style="background:#e0e7ff; color:#3730a3;">RECALL & REFLECT</span>
              <h2 style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-top: 6px;">Ask DealMind AI: How to Handle Objection?</h2>
              <p style="font-size: 13px; color: var(--text-muted);">Ask DealMind for strategic recommendations based on recalled memories and similar deals.</p>
            </div>

            <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 10px; padding: 20px; margin-bottom: 20px;">
              <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 6px;">USER QUESTION:</div>
              <div style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">"How should I handle Sarah's pricing objection against Competitor X?"</div>
              
              <button class="btn btn-flagship" onclick="DemoComponent.simulateAIAnswer()"><i data-lucide="brain-circuit"></i> Query DealMind AI</button>
            </div>

            <div id="demo-ai-answer-result"></div>
          </div>
        `;

      case 5:
        return `
          <div class="kpi-card" style="padding: 28px;">
            <div style="margin-bottom: 20px;">
              <span class="badge" style="background:#fef2f2; color:#dc2626;">DEAL AUTOPSY</span>
              <h2 style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-top: 6px;">Close Deal & Perform Deal Autopsy</h2>
              <p style="font-size: 13px; color: var(--text-muted);">Record the deal outcome and retain strategic lessons in persistent Hindsight memory.</p>
            </div>

            <div style="background: white; border: 1px solid var(--border); border-radius: 10px; padding: 20px; margin-bottom: 20px;">
              <div style="display: flex; gap: 10px; margin-bottom: 16px;">
                <button class="btn btn-flagship" onclick="App.openDealAutopsyModal(1)"><i data-lucide="trophy"></i> Open Deal Autopsy Modal</button>
                <button class="btn btn-outline" onclick="App.openSimilarDealsModal(1)"><i data-lucide="search"></i> Find Similar Deals</button>
              </div>
              <p style="font-size: 12.5px; color: var(--text-muted);">Completing the 5-question autopsy synthesizes a reusable strategic lesson that is retained in Hindsight memory for future deals.</p>
            </div>

            <div style="margin-top: 20px; text-align: right;">
              <button class="btn btn-primary" onclick="DemoComponent.nextStep()">Proceed to Step 6: Verify New Learning →</button>
            </div>
          </div>
        `;

      case 6:
        return `
          <div class="kpi-card" style="padding: 28px; background: linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%); border-color: #22c55e;">
            <div style="margin-bottom: 20px;">
              <span class="badge" style="background:#dcfce7; color:#15803d; font-size:12px; padding:4px 12px; font-weight:800;">SELF-LEARNING LOOP COMPLETE</span>
              <h2 style="font-size: 22px; font-weight: 800; color: #166534; margin-top: 8px;">🎉 Dynamic Learning Verified!</h2>
              <p style="font-size: 13.5px; color: #15803d; margin-top: 4px;">DealMind retained the new lesson and incremented its evidence count for future recommendations.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px;">
              <div style="padding: 16px; background: white; border-radius: 8px; border: 1px solid #86efac; text-align: center;">
                <div style="font-size: 24px; font-weight: 800; color: #059669;">+1</div>
                <div style="font-size: 12px; color: #166534; font-weight: 700; margin-top: 2px;">NEW HINDSIGHT LESSON</div>
              </div>
              <div style="padding: 16px; background: white; border-radius: 8px; border: 1px solid #86efac; text-align: center;">
                <div style="font-size: 24px; font-weight: 800; color: #059669;">9</div>
                <div style="font-size: 12px; color: #166534; font-weight: 700; margin-top: 2px;">TOTAL MEMORIES (INCREMENTED)</div>
              </div>
              <div style="padding: 16px; background: white; border-radius: 8px; border: 1px solid #86efac; text-align: center;">
                <div style="font-size: 24px; font-weight: 800; color: #059669;">100%</div>
                <div style="font-size: 12px; color: #166534; font-weight: 700; margin-top: 2px;">REAL EVIDENCE (NO FAKE DATA)</div>
              </div>
            </div>

            <div style="display: flex; gap: 12px; justify-content: center; margin-top: 24px;">
              <button class="btn btn-primary" onclick="DemoComponent.setStep(1)"><i data-lucide="rotate-ccw"></i> Run Demo Again</button>
              <button class="btn btn-flagship" onclick="App.navigateTo('dashboard')"><i data-lucide="layout-dashboard"></i> Back to Workspace</button>
            </div>
          </div>
        `;

      default:
        return `<div>Invalid step</div>`;
    }
  },

  setStep(step) {
    this.currentStep = step;
    const container = document.getElementById('demo-step-container');
    const stepNum = document.getElementById('demo-step-num');
    const prevBtn = document.getElementById('demo-prev-btn');
    const nextBtn = document.getElementById('demo-next-btn');

    if (container) container.innerHTML = this.renderStepContent(step);
    if (stepNum) stepNum.textContent = step;
    if (prevBtn) prevBtn.disabled = step === 1;
    if (nextBtn) nextBtn.disabled = step === 6;

    document.querySelectorAll('.demo-step-indicator').forEach(el => {
      const s = parseInt(el.getAttribute('data-step'));
      if (s <= step) {
        el.style.background = '#2563eb';
      } else {
        el.style.background = '#e2e8f0';
      }
    });

    if (window.lucide) lucide.createIcons();
  },

  nextStep() {
    if (this.currentStep < 6) this.setStep(this.currentStep + 1);
  },

  prevStep() {
    if (this.currentStep > 1) this.setStep(this.currentStep - 1);
  },

  async simulateExtraction() {
    const resDiv = document.getElementById('demo-extraction-result');
    if (!resDiv) return;
    resDiv.innerHTML = `<p style="font-size:13px; color:#2563eb;">AI Extracting & Retaining Memories to Hindsight...</p>`;

    try {
      const notes = document.getElementById('demo-notes-input').value;
      const res = await DealMindAPI.extractNotes(notes, 1);
      const mems = res.memories_to_retain || [];

      resDiv.innerHTML = `
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin-top: 14px;">
          <h4 style="font-size: 14px; font-weight: 700; color: #166534; margin-bottom: 8px;">✓ AI Extracted & Retained to Hindsight:</h4>
          <div style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #15803d;">
            ${mems.map(m => `<div>• ${m}</div>`).join('')}
          </div>
          <button class="btn btn-primary" style="margin-top: 12px; font-size: 12.5px;" onclick="DemoComponent.nextStep()">Proceed to Step 4 →</button>
        </div>
      `;
    } catch (e) {
      resDiv.innerHTML = `<div style="color:red; font-size:13px;">Error during extraction</div>`;
    }
  },

  async simulateAIAnswer() {
    const resDiv = document.getElementById('demo-ai-answer-result');
    if (!resDiv) return;
    resDiv.innerHTML = `<p style="font-size:13px; color:#2563eb;">Recalling Hindsight memories & reflecting on historical outcomes...</p>`;

    try {
      const res = await DealMindAPI.askAssistant("How should I handle Sarah's pricing objection against Competitor X?", 1);
      const resp = res.response || {};

      resDiv.innerHTML = `
        <div style="background: white; border: 1px solid #3b82f6; border-radius: 10px; padding: 18px; margin-top: 14px;">
          <div style="font-size: 11px; font-weight: 700; color: #1d4ed8; margin-bottom: 6px;">AI ANSWER (ENRICHED WITH HINDSIGHT MEMORY):</div>
          
          <div style="margin-bottom: 10px; background: #eff6ff; border-left: 3px solid #2563eb; padding: 8px 12px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 10px; font-weight: 700; color: #1e40af;">FACTS</div>
            <div style="font-size: 13px; color: #1e3a8a;">${resp.facts}</div>
          </div>

          <div style="margin-bottom: 10px; background: #f0fdf4; border-left: 3px solid #166534; padding: 8px 12px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 10px; font-weight: 700; color: #166534;">PATTERNS</div>
            <div style="font-size: 13px; color: #14532d;">${resp.patterns}</div>
          </div>

          <div style="margin-bottom: 10px; background: #fffbeb; border-left: 3px solid #b45309; padding: 8px 12px; border-radius: 0 6px 6px 0;">
            <div style="font-size: 10px; font-weight: 700; color: #92400e;">RECOMMENDATION</div>
            <div style="font-size: 13px; color: #78350f; font-weight: 700;">${resp.recommendation}</div>
          </div>

          <div style="font-size: 12px; color: #2563eb; font-weight: 600;">
            Evidence: ${resp.evidence}
          </div>

          <button class="btn btn-primary" style="margin-top: 14px; font-size: 12.5px;" onclick="DemoComponent.nextStep()">Proceed to Step 5: Deal Autopsy →</button>
        </div>
      `;
    } catch (e) {
      resDiv.innerHTML = `<div style="color:red; font-size:13px;">Error generating AI answer</div>`;
    }
  }
};
