const MemoryComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getMemories();
      const memories = data.memories || [];

      let memoryCardsHtml = memories.map(m => `
        <div class="kpi-card" style="padding: 18px; position: relative;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge" style="background: #eff6ff; color: #1d4ed8; font-weight: 700; font-size: 11px;">${m.category}</span>
              <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 600;">Scope: ${m.scope}</span>
            </div>
            <span class="badge" style="background: #f1f5f9; color: #475569; font-size: 10.5px;">${m.importance} Importance</span>
          </div>

          <div style="font-size: 14px; font-weight: 600; color: var(--text-main); line-height: 1.4; margin-bottom: 10px;">
            ${m.content}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 10px; font-size: 12px; color: var(--text-muted);">
            <div>Source: <strong>${m.source}</strong></div>
            <div>${m.created_at}</div>
          </div>

          <div style="margin-top: 8px; font-size: 11.5px; background: #f8fafc; padding: 6px 10px; border-radius: 4px; color: #334155;">
            <strong>How Used:</strong> ${m.how_used}
          </div>
        </div>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">DEAL MEMORY EXPLORER</h1>
            <p class="page-subtitle">Persistent long-term Hindsight memory store — 200+ deal observations retained across interactions.</p>
          </div>
        </div>

        <!-- Search and Filter Bar -->
        <div class="kpi-card" style="padding: 16px; margin-bottom: 24px;">
          <div style="display: flex; gap: 14px; align-items: center;">
            <div class="global-search" style="flex: 2;">
              <i data-lucide="search"></i>
              <input type="text" id="memory-search-input" placeholder="Search historical memory (e.g. pricing, Competitor X, security)..." onkeyup="MemoryComponent.handleSearch(event)" />
            </div>

            <select id="memory-category-filter" class="btn btn-outline" onchange="MemoryComponent.filterCategory(this.value)">
              <option value="">All Categories</option>
              <option value="PRICING">PRICING</option>
              <option value="OBJECTION">OBJECTION</option>
              <option value="COMPETITOR">COMPETITOR</option>
              <option value="REQUIREMENT">REQUIREMENT</option>
              <option value="STAKEHOLDER">STAKEHOLDER</option>
              <option value="COMMITMENT">COMMITMENT</option>
              <option value="STRATEGY">STRATEGY</option>
              <option value="LESSON">LESSON</option>
            </select>
          </div>
        </div>

        <div id="memory-cards-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px;">
          ${memoryCardsHtml}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading memories</div>`;
    }
  },

  async handleSearch(e) {
    if (e.key === 'Enter') {
      const q = e.target.value;
      const res = await DealMindAPI.getMemories(q);
      this.updateContainer(res.memories);
    }
  },

  async filterCategory(cat) {
    const res = await DealMindAPI.getMemories('', cat);
    this.updateContainer(res.memories);
  },

  updateContainer(memories) {
    const container = document.getElementById('memory-cards-container');
    if (!container) return;
    container.innerHTML = memories.map(m => `
      <div class="kpi-card" style="padding: 18px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <span class="badge" style="background: #eff6ff; color: #1d4ed8; font-weight: 700; font-size: 11px;">${m.category}</span>
          <span class="badge" style="background: #f1f5f9; color: #475569; font-size: 10.5px;">${m.importance} Importance</span>
        </div>
        <div style="font-size: 14px; font-weight: 600; color: var(--text-main); margin-bottom: 10px;">${m.content}</div>
        <div style="font-size: 12px; color: var(--text-muted);">Source: <strong>${m.source}</strong></div>
      </div>
    `).join('');
  }
};
