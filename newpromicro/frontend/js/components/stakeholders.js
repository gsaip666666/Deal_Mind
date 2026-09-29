const StakeholdersComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getContacts();
      const contacts = data.contacts || [];

      let rows = contacts.map(c => `
        <tr>
          <td>
            <div style="font-weight: 700; color: var(--text-main);">${c.name}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${c.role}</div>
          </td>
          <td><strong>${c.account_name}</strong></td>
          <td><span class="badge" style="background:#e0e7ff; color:#3730a3;">${c.influence} Influence</span></td>
          <td><span style="color: var(--color-red); font-size: 12.5px; font-weight: 500;">${c.primary_concern}</span></td>
          <td>${c.last_interaction}</td>
          <td><span class="badge" style="background:#f1f5f9; color:#475569;">${c.memory_count} memories</span></td>
        </tr>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Stakeholder Intelligence</h1>
            <p class="page-subtitle">Understand decision-maker concerns, communication history, and preferences across every account.</p>
          </div>
        </div>

        <div class="kpi-card" style="padding:0; overflow:hidden;">
          <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13.5px;">
            <thead style="background:#f8fafc; border-bottom:1px solid var(--border); font-size:11.5px; text-transform:uppercase; color:var(--text-muted);">
              <tr>
                <th style="padding:14px 20px;">Contact & Role</th>
                <th style="padding:14px 20px;">Account</th>
                <th style="padding:14px 20px;">Influence Level</th>
                <th style="padding:14px 20px;">Primary Concern</th>
                <th style="padding:14px 20px;">Last Interaction</th>
                <th style="padding:14px 20px;">Hindsight Memory Count</th>
              </tr>
            </thead>
            <tbody style="divide-y: 1px solid var(--border);">
              ${rows}
            </tbody>
          </table>
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading stakeholders</div>`;
    }
  }
};
