const DashboardComponent = {
  async render() {
    try {
      const currentUser = JSON.parse(
        localStorage.getItem('dealmind_user') || '{}'
      );

      const userName = currentUser.name || 'User';

      const data = await DealMindAPI.getDeals();
      const activeDeals = data.active_deals || 24;
      const pipelineVal = (data.total_pipeline || 2400000) / 1000000;
      const atRiskCount = data.at_risk_count || 3;

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Good morning, ${userName}</h1>
            <p class="page-subtitle">Here's what needs your attention today — 3 deals require Hindsight preparation.</p>
          </div>
          <button class="btn btn-flagship" onclick="App.openPrepareMeetingModal(1)">
            <i data-lucide="zap"></i> PREPARE FOR MEETING
          </button>
        </div>

        <!-- Top KPI Cards -->
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="label">ACTIVE DEALS</span>
            <span class="val">${activeDeals}</span>
            <span class="trend trend-positive"><i data-lucide="trending-up"></i> +4 this month</span>
          </div>
          <div class="kpi-card">
            <span class="label">TOTAL PIPELINE</span>
            <span class="val">$${pipelineVal.toFixed(1)}M</span>
            <span class="trend trend-positive"><i data-lucide="arrow-up-right"></i> Weighted $1.8M</span>
          </div>
          <div class="kpi-card">
            <span class="label">MEETINGS TODAY</span>
            <span class="val">5</span>
            <span class="trend trend-warning"><i data-lucide="clock"></i> Next in 45m</span>
          </div>
          <div class="kpi-card">
            <span class="label">AT-RISK DEALS</span>
            <span class="val">${atRiskCount}</span>
            <span class="trend trend-risk"><i data-lucide="alert-triangle"></i> 2 objection flags</span>
          </div>
          <div class="kpi-card">
            <span class="label">OPEN COMMITMENTS</span>
            <span class="val">11</span>
            <span class="trend trend-warning"><i data-lucide="calendar"></i> 2 due by Friday</span>
          </div>
        </div>

        <!-- Today's Priorities Section -->
        <div class="priorities-section">
          <h2 class="section-title"><i data-lucide="star" style="color:#f59e0b;"></i> Today's Priorities</h2>
          
          <div class="priority-cards-grid">
            <!-- Acme Priority Card -->
            <div class="priority-card at-risk">
              <div>
                <div class="card-header">
                  <div>
                    <div class="company">ACME CORPORATION</div>
                    <div class="sub-time"><i data-lucide="clock"></i> Meeting in 45 minutes</div>
                  </div>
                  <span class="badge-health badge-risk">AT RISK</span>
                </div>
                
                <div class="signals-list" style="margin-top: 14px;">
                  <div class="signal-item"><i data-lucide="check-circle-2" style="color:#ef4444;"></i> 2 unresolved commitments (Security docs)</div>
                  <div class="signal-item"><i data-lucide="alert-circle" style="color:#f59e0b;"></i> 1 pricing objection raised by CFO (Sarah)</div>
                  <div class="signal-item"><i data-lucide="shield" style="color:#3b82f6;"></i> Competitor X mentioned in tech evaluation</div>
                </div>
              </div>
              
              <button class="btn btn-primary" onclick="App.openPrepareMeetingModal(1)">
                <i data-lucide="sparkles"></i> Prepare Meeting
              </button>
            </div>

            <!-- TechNova Card -->
            <div class="priority-card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="company">TECHNOVA SYSTEMS</div>
                    <div class="sub-time" style="color:#f59e0b;"><i data-lucide="alert-triangle"></i> Follow-up overdue by 2 days</div>
                  </div>
                  <span class="badge-health badge-healthy">HEALTHY</span>
                </div>
                
                <div class="signals-list" style="margin-top: 14px;">
                  <div class="signal-item"><i data-lucide="check" style="color:#10b981;"></i> Budget confirmed for multi-region rollout</div>
                  <div class="signal-item"><i data-lucide="clock" style="color:#f59e0b;"></i> Pending 99.99% uptime SLA proposal</div>
                </div>
              </div>
              
              <button class="btn btn-outline" onclick="App.navigateTo('deals', {dealId: 2})">
                <i data-lucide="file-text"></i> Review Deal
              </button>
            </div>

            <!-- GlobalSoft Card -->
            <div class="priority-card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="company">GLOBALSOFT ENTERPRISE</div>
                    <div class="sub-time" style="color:#64748b;"><i data-lucide="calendar"></i> Renewal opportunity ($450k)</div>
                  </div>
                  <span class="badge-health badge-neutral">NEUTRAL</span>
                </div>
                
                <div class="signals-list" style="margin-top: 14px;">
                  <div class="signal-item"><i data-lucide="user" style="color:#6366f1;"></i> CTO Michael Chang requested ROI breakdown</div>
                  <div class="signal-item"><i data-lucide="database" style="color:#3b82f6;"></i> Legacy Oracle CRM migration scope</div>
                </div>
              </div>
              
              <button class="btn btn-outline" onclick="App.navigateTo('deals', {dealId: 3})">
                <i data-lucide="eye"></i> View Deal
              </button>
            </div>
          </div>
        </div>

        <!-- Pipeline Health Chart Full Width -->
        <div class="kpi-card" style="padding: 24px; margin-bottom: 24px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <h3 style="font-size: 15px; font-weight: 700;">Pipeline Health by Stage</h3>
            <span style="font-size: 12px; color: var(--text-muted);">Total $${pipelineVal.toFixed(1)}M Active Pipeline</span>
          </div>
          <canvas id="pipelineChart" height="90"></canvas>
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading dashboard</div>`;
    }
  },

  initCharts() {
    const ctx = document.getElementById('pipelineChart');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Lead', 'Qualified', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'],
        datasets: [{
          label: 'Pipeline ($)',
          data: [150000, 320000, 480000, 620000, 850000, 520000],
          backgroundColor: '#3b82f6',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
}
