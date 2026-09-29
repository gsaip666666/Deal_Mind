const InsightsComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getInsights();
      const insights = data.insights || [];

      let cardsHtml = insights.map(item => `
        <div class="kpi-card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
            <div>
              <span class="badge" style="background: #eff6ff; color: #1d4ed8; font-weight: 700; font-size: 11px;">${item.category}</span>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--text-main); margin-top: 6px;">${item.headline}</h3>
            </div>
            <span class="badge" style="background: #ecfdf5; color: #10b981; font-weight: 700;">${item.confidence}</span>
          </div>

          <p style="font-size: 13.5px; color: var(--text-muted); line-height: 1.6; margin-bottom: 14px;">
            ${item.description}
          </p>

          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 12px; font-size: 12px; color: var(--primary); font-weight: 600;">
            <span><i data-lucide="database" style="width:14px;"></i> Synthesized from ${item.evidence_count} Hindsight memories</span>
            <span>Badge: ${item.badge}</span>
          </div>
        </div>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">WHAT DEALMIND HAS LEARNED</h1>
            <p class="page-subtitle">Persistent deal patterns and strategic lessons synthesized from historical customer interactions and outcomes.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
          ${cardsHtml}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading insights</div>`;
    }
  }
};
