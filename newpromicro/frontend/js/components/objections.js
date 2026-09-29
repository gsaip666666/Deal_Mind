const ObjectionsComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getObjections();
      const types = data.objection_types || {};
      const reflection = data.hindsight_reflection || {};

      let cardsHtml = Object.keys(types).map(key => {
        const item = types[key];
        return `
          <div class="kpi-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <h3 style="font-size: 16px; font-weight: 800; color: var(--text-main);">${key.toUpperCase()}</h3>
              <span class="badge" style="background: #fef2f2; color: #ef4444; font-weight: 700;">${item.occurrences} Historical Occurrences</span>
            </div>
            
            <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 4px;">Affecting ${item.deals_affected} enterprise deals</div>

            <div style="margin-top: 14px; border-top: 1px solid var(--border); padding-top: 10px;">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-green); margin-bottom: 6px;">Successful Approaches:</div>
              ${Object.keys(item.successful_responses || {}).map(s => `
                <div style="font-size: 12.5px; display: flex; justify-content: space-between; padding: 4px 0;">
                  <span>${s}</span>
                  <strong style="color: var(--color-green);">${item.successful_responses[s]} Wins</strong>
                </div>
              `).join('')}
            </div>

            <div style="margin-top: 8px; border-top: 1px dashed var(--border); padding-top: 8px;">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-red); margin-bottom: 4px;">Unsuccessful Approaches:</div>
              ${Object.keys(item.unsuccessful_responses || {}).map(u => `
                <div style="font-size: 12px; display: flex; justify-content: space-between; color: var(--text-muted);">
                  <span>${u}</span>
                  <span style="color: var(--color-red);">${item.unsuccessful_responses[u]} Losses</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Objection Intelligence</h1>
            <p class="page-subtitle">Track historical customer objections, response strategy performance, and win-rate correlations.</p>
          </div>
        </div>

        <!-- Hindsight Reflection Summary Banner -->
        <div class="kpi-card" style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-color: #3b82f6; margin-bottom: 24px; padding: 22px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
            <i data-lucide="brain-circuit" style="color: #2563eb; width: 22px; height: 22px;"></i>
            <h2 style="font-size: 16px; font-weight: 800; color: #1e3a8a;">Hindsight Reflect Synthesis: Enterprise Pricing Strategy</h2>
          </div>
          <p style="font-size: 13.5px; color: #1e3a8a; line-height: 1.6;">
            "${reflection.synthesis || 'In 14 historical cases involving pricing objections, ROI explanation produced positive outcomes in 88% of cases compared to immediate discounting.'}"
          </p>
          <div style="margin-top: 10px; font-size: 11.5px; color: #2563eb; font-weight: 700;">
            Recommendation based on historical deal memory — ${reflection.memories_count || 8} supporting evidence memories.
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          ${cardsHtml}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading objection intelligence</div>`;
    }
  }
};
