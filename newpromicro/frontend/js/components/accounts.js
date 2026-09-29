const AccountsComponent = {
  async render() {
    try {
      const data = await DealMindAPI.getAccounts();
      const accounts = data.accounts || [];

      let rows = accounts.map(a => `
        <tr style="cursor:pointer;" onclick="App.navigateTo('accounts-detail', {accountId: ${a.id}})">
          <td>
            <div style="font-weight: 700; color: var(--text-main); font-size: 14px;">${a.name}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${a.website || ''}</div>
          </td>
          <td>${a.industry}</td>
          <td><span class="badge" style="background: #e0e7ff; color: #3730a3;">${a.tier}</span></td>
          <td><strong>${a.deal_count}</strong> deals</td>
          <td><strong style="color: var(--primary);">$${(a.pipeline_value || 0).toLocaleString()}</strong></td>
          <td><strong>${a.contact_count}</strong> contacts</td>
          <td><span class="badge" style="background: #eff6ff; color: #1d4ed8;">${a.memory_count} memories</span></td>
        </tr>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Accounts</h1>
            <p class="page-subtitle">Manage customer accounts and track Hindsight memory enrichment.</p>
          </div>
        </div>

        <div class="kpi-card" style="padding:0; overflow:hidden;">
          <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13.5px;">
            <thead style="background:#f8fafc; border-bottom:1px solid var(--border); font-size:11.5px; text-transform:uppercase; color:var(--text-muted);">
              <tr>
                <th style="padding:14px 20px;">Account</th>
                <th style="padding:14px 20px;">Industry</th>
                <th style="padding:14px 20px;">Tier</th>
                <th style="padding:14px 20px;">Deals</th>
                <th style="padding:14px 20px;">Pipeline Value</th>
                <th style="padding:14px 20px;">Contacts</th>
                <th style="padding:14px 20px;">Hindsight Memories</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading accounts</div>`;
    }
  }
};
