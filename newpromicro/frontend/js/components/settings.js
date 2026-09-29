const SettingsComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getSettings();
      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Settings</h1>
            <p class="page-subtitle">System configuration, API keys, LLM provider, and Hindsight memory engine settings.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div class="kpi-card" style="padding: 24px;">
            <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 16px;">System Status</h3>
            <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13.5px;">
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>Project</span><strong>${data.project_name}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>Version</span><strong>${data.version}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>LLM Model</span><strong>${data.llm_model}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>Fallback LLM</span><strong>${data.fallback_llm_model}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>Groq API</span>
                <span class="badge-health ${data.groq_configured ? 'badge-healthy' : 'badge-neutral'}">${data.groq_configured ? 'Configured' : 'Not Configured (Using Fallback)'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
                <span>Hindsight Engine</span>
                <span class="badge-health badge-healthy">${data.use_local_hindsight ? 'Local Engine Active' : 'Cloud Connected'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px 0;">
                <span>Database</span><strong>${data.database_type}</strong>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div class="kpi-card" style="padding: 24px;">
              <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 16px;">Data Management</h3>
              <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 16px;">
                Reset and re-seed the database with 20 accounts, 30 deals, 50 contacts, 200+ Hindsight memories, and full demo data.
              </p>
              <button class="btn btn-primary" onclick="SettingsComponent.resetData()" style="width: 100%;">
                <i data-lucide="refresh-cw"></i> Reset & Seed Demo Data
              </button>
            </div>

            <div class="kpi-card" style="padding: 24px; background: #f0f9ff; border-color: #3b82f6;">
              <h3 style="font-size: 14px; font-weight: 700; color: #1e3a8a; margin-bottom: 8px;">Hindsight Memory Architecture</h3>
              <div style="font-size: 12px; color: #334155; line-height: 1.6;">
                <strong>RETAIN</strong> — Store meaningful deal facts, objections, outcomes<br/>
                <strong>RECALL</strong> — Retrieve relevant memories by scope & category<br/>
                <strong>REFLECT</strong> — Deep synthesis across historical patterns<br/><br/>
                PostgreSQL stores structured CRM records.<br/>
                Hindsight stores long-term agent experience & deal intelligence.
              </div>
            </div>
          </div>
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading settings</div>`;
    }
  },

  async resetData() {
    if (!confirm('Reset database and re-seed all demo data? This will clear existing data.')) return;
    try {
      const res = await DealMindAPI.resetSeedData();
      alert('Database reset and seeded successfully! Refreshing...');
      App.navigateTo('dashboard');
    } catch (e) {
      alert('Seed failed. Check backend connectivity.');
    }
  }
};
