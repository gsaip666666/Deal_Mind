const CompetitorsComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getCompetitors();
      const competitors = data.competitors || [];

      let cardsHtml = competitors.map(c => `
        <div class="kpi-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h3 style="font-size: 17px; font-weight: 800; color: var(--text-main);">${c.name}</h3>
              <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 2px;">${c.pricing_info}</div>
            </div>
            <span class="badge" style="background: #eff6ff; color: #1d4ed8; font-weight: 700;">Mentioned in ${c.mention_count} Deals</span>
          </div>

          <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 10px;">
            <strong>Positioning:</strong> ${c.positioning}
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; background: #f8fafc; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: var(--color-green); text-transform: uppercase;">Their Strengths</div>
              <div style="font-size: 12px; color: var(--text-main); margin-top: 2px;">${c.strengths}</div>
            </div>
            <div>
              <div style="font-size: 11px; font-weight: 700; color: var(--color-red); text-transform: uppercase;">Our Counter Strategy</div>
              <div style="font-size: 12px; color: var(--text-main); margin-top: 2px;">${c.weaknesses}</div>
            </div>
          </div>

          <div style="margin-top: 12px; font-size: 12px; color: var(--text-muted);">
            <strong>Active Deals Mentioned:</strong> ${(c.deals_mentioned || []).join(', ')}
          </div>
        </div>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Competitor Intelligence</h1>
            <p class="page-subtitle">Track competitive mentions, pricing comparison data, and win strategies based on deal history.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
          ${cardsHtml}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading competitors</div>`;
    }
  }
};
