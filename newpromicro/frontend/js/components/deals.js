const DealsComponent = {
  currentDetail: null,

  async render(params = {}) {
    if (params.dealId) {
      return await this.renderDealDetail(params.dealId);
    }
    return await this.renderKanban();
  },

  async renderKanban() {
    try {
      const data = await DealMindAPI.getDeals();
      const kanban = data.kanban || {};
      const stages = ["Lead", "Qualified", "Discovery", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];

      let kanbanColsHtml = '';
      stages.forEach(stage => {
        const dealsInStage = kanban[stage] || [];
        let cardsHtml = '';
        
        dealsInStage.forEach(d => {
          const healthClass = d.health === 'At Risk' ? 'badge-risk' : (d.health === 'Healthy' ? 'badge-healthy' : 'badge-neutral');
          cardsHtml += `
            <div class="kanban-card" onclick="App.navigateTo('deals', {dealId: ${d.id}})">
              <div class="company-name">${d.account_name}</div>
              <div class="deal-name">${d.name}</div>
              <div class="deal-value">$${d.value.toLocaleString()}</div>
              
              <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-top: 4px;">
                ${(d.signals || []).map(s => `<span style="font-size: 10.5px; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #475569;">${s}</span>`).join('')}
              </div>

              <div class="card-footer">
                <span class="badge-health ${healthClass}">${d.health}</span>
                <span><i data-lucide="calendar" style="width:12px;"></i> ${d.expected_close_date || 'Oct 15'}</span>
              </div>
            </div>
          `;
        });

        kanbanColsHtml += `
          <div class="kanban-column">
            <div class="kanban-header">
              <span>${stage}</span>
              <span class="badge" style="background:#e2e8f0; color:#475569; border-radius:10px; padding:2px 8px;">${dealsInStage.length}</span>
            </div>
            ${cardsHtml || '<div style="font-size:12px; color:#94a3b8; text-align:center; padding:12px;">No deals</div>'}
          </div>
        `;
      });

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Deal Pipeline</h1>
            <p class="page-subtitle">Track deal health, Hindsight memory signals, and stage progression.</p>
          </div>
          <div style="display: flex; gap: 10px;">
            <button class="btn btn-outline" onclick="App.openAddNoteModal()"><i data-lucide="plus"></i> Add Note</button>
            <button class="btn btn-flagship" onclick="App.openPrepareMeetingModal(1)"><i data-lucide="sparkles"></i> PREPARE FOR MEETING</button>
          </div>
        </div>

        <div class="kanban-board">
          ${kanbanColsHtml}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading deals pipeline</div>`;
    }
  },

  async renderDealDetail(dealId) {
    try {
      const detail = await DealMindAPI.getDealDetail(dealId);
      this.currentDetail = detail;
      const d = detail.deal;

      return `
        <!-- Deal Detail Header -->
        <div style="background: white; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 24px;">
          <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <button class="btn btn-outline" style="padding: 4px 8px; font-size: 11px;" onclick="App.navigateTo('deals')">← Back to Pipeline</button>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">${d.account_name}</span>
              </div>
              <h1 style="font-size: 24px; font-weight: 800; color: var(--text-main); margin-top: 6px;">${d.name}</h1>
              <div style="display: flex; align-items: center; gap: 16px; margin-top: 8px; font-size: 13.5px; color: var(--text-muted);">
                <span><strong style="color: var(--primary); font-size: 18px;">$${d.value.toLocaleString()}</strong></span>
                <span>Stage: <strong>${d.stage}</strong></span>
                <span>Probability: <strong>${d.probability}%</strong></span>
                <span>Close Date: <strong>${d.expected_close_date || 'Oct 15, 2026'}</strong></span>
              </div>
            </div>

            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
              <span class="badge-health ${d.health === 'At Risk' ? 'badge-risk' : 'badge-healthy'}">${d.health}</span>
              <button class="btn btn-flagship" onclick="App.openPrepareMeetingModal(${d.id})">
                <i data-lucide="zap"></i> PREPARE FOR MEETING
              </button>
              <button class="btn btn-outline" onclick="App.openSimilarDealsModal(${d.id})">
                <i data-lucide="search"></i> Similar Deals
              </button>
              <button class="btn btn-outline" onclick="App.openAssistantDrawer('Tell me about ${d.name}')">
                <i data-lucide="message-square"></i> Ask AI
              </button>
              <button class="btn btn-outline" onclick="App.openAddNoteModal()">
                <i data-lucide="plus"></i> Add Note
              </button>
              <button class="btn btn-outline" style="color: #dc2626; border-color: #fca5a5;" onclick="App.openDealAutopsyModal(${d.id})">
                <i data-lucide="trophy"></i> Close Deal
              </button>
            </div>
          </div>

          <!-- Deal Risk Warning Banner -->
          ${d.health === 'At Risk' ? `
            <div style="background: var(--bg-red-light); border: 1px solid rgba(239,68,68,0.3); border-radius: var(--radius-md); padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 10px; color: var(--color-red); font-weight: 600; font-size: 13px;">
                <i data-lucide="alert-triangle"></i>
                <span>DEAL AT RISK: Pricing objection raised twice by CFO (Sarah) & Competitor X mentioned in recent meetings.</span>
              </div>
              <button class="btn btn-outline" style="font-size:12px; padding:4px 10px;" onclick="App.openPrepareMeetingModal(${d.id})">View Evidence</button>
            </div>
          ` : ''}

          <!-- Tabs Header -->
          <div style="display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin-top: 10px; overflow-x: auto;">
            <div class="deal-tab active" data-tab="overview" onclick="DealsComponent.switchTab('overview')">Overview</div>
            <div class="deal-tab" data-tab="timeline" onclick="DealsComponent.switchTab('timeline')">Timeline</div>
            <div class="deal-tab" data-tab="meetings" onclick="DealsComponent.switchTab('meetings')">Meetings (${(detail.meetings || []).length})</div>
            <div class="deal-tab" data-tab="stakeholders" onclick="DealsComponent.switchTab('stakeholders')">Stakeholders (${(detail.stakeholders || []).length})</div>
            <div class="deal-tab" data-tab="objections" onclick="DealsComponent.switchTab('objections')">Objections (${(detail.objections || []).length})</div>
            <div class="deal-tab" data-tab="competitors" onclick="DealsComponent.switchTab('competitors')">Competitors</div>
            <div class="deal-tab" data-tab="commitments" onclick="DealsComponent.switchTab('commitments')">Commitments (${(detail.commitments || []).length})</div>
            <div class="deal-tab" data-tab="memory" onclick="DealsComponent.switchTab('memory')">Memory (${(detail.memories || []).length})</div>
            <div class="deal-tab" data-tab="insights" onclick="DealsComponent.switchTab('insights')">Insights</div>
          </div>
        </div>

        <!-- Tab Contents Container -->
        <div id="deal-tab-content">
          ${this.renderOverviewTab(detail)}
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div>Error loading deal details</div>`;
    }
  },

  switchTab(tabName) {
    document.querySelectorAll('.deal-tab').forEach(el => el.classList.remove('active'));
    const clickedTab = document.querySelector(`.deal-tab[data-tab="${tabName}"]`);
    if (clickedTab) clickedTab.classList.add('active');

    const container = document.getElementById('deal-tab-content');
    if (!container || !this.currentDetail) return;

    let contentHtml = '';
    switch (tabName) {
      case 'overview':
        contentHtml = this.renderOverviewTab(this.currentDetail);
        break;
      case 'timeline':
        contentHtml = this.renderTimelineTab(this.currentDetail);
        break;
      case 'meetings':
        contentHtml = this.renderMeetingsTab(this.currentDetail);
        break;
      case 'stakeholders':
        contentHtml = this.renderStakeholdersTab(this.currentDetail);
        break;
      case 'objections':
        contentHtml = this.renderObjectionsTab(this.currentDetail);
        break;
      case 'competitors':
        contentHtml = this.renderCompetitorsTab(this.currentDetail);
        break;
      case 'commitments':
        contentHtml = this.renderCommitmentsTab(this.currentDetail);
        break;
      case 'memory':
        contentHtml = this.renderMemoryTab(this.currentDetail);
        break;
      case 'insights':
        contentHtml = this.renderInsightsTab(this.currentDetail);
        break;
      default:
        contentHtml = this.renderOverviewTab(this.currentDetail);
    }
    container.innerHTML = contentHtml;
    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  },

  renderOverviewTab(detail) {
    const d = detail.deal;
    const learned = detail.learned_lessons || [];
    return `
      <!-- Deal Pulse Section -->
      <div class="deal-pulse-card">
        <div class="deal-pulse-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <i data-lucide="activity" style="color:#2563eb; width:22px; height:22px;"></i>
            <div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--text-main);">DEAL PULSE</h3>
              <span style="font-size: 12px; color: var(--text-muted);">Real-time momentum & risk evaluation from Hindsight memory</span>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="momentum-badge momentum-warning">
              <i data-lucide="trending-up"></i> Momentum: Stable
            </span>
            <button class="btn btn-outline" style="font-size: 11.5px; padding: 4px 10px;" onclick="App.openModal(\`<div style='padding:24px;'><h3 style='font-size:16px; font-weight:800; margin-bottom:12px;'>Why This Assessment?</h3><p style='font-size:13px; color:#475569; line-height:1.6;'>Calculated transparently from 3 positive buying signals, 2 active risk flags (Pricing objection & Competitor evaluation), and 8 recalled deal memories.<br/><br/><strong>Formula:</strong> (Positive Signals * 2) - Active Risks</p></div>\`)">
              Why?
            </button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 4px;">
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-sm); padding: 12px 14px;">
            <div style="font-size: 12px; font-weight: 700; color: #166534; margin-bottom: 6px; text-transform: uppercase;">Positive Signals</div>
            <div style="font-size: 12.5px; color: #15803d; display: flex; flex-direction: column; gap: 4px;">
              <div>✓ Budget confirmed for current fiscal cycle</div>
              <div>✓ Executive engagement with CFO & CTO</div>
              <div>✓ Analytics dashboard received strong feedback</div>
            </div>
          </div>
          <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-sm); padding: 12px 14px;">
            <div style="font-size: 12px; font-weight: 700; color: #991b1b; margin-bottom: 6px; text-transform: uppercase;">Active Risks</div>
            <div style="font-size: 12.5px; color: #b91c1c; display: flex; flex-direction: column; gap: 4px;">
              <div>⚠ Pricing objection raised twice by CFO (Sarah)</div>
              <div>⚠ Competitor X active in technical evaluation</div>
              <div>⚠ Security compliance packet pending delivery</div>
            </div>
          </div>
        </div>

        <div style="font-size: 13px; color: var(--text-main); background: #f8fafc; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
          <strong>AI Assessment:</strong> The deal is progressing with high stakeholder engagement, but resolving the pricing objection and security documentation is critical to lock in close date.
        </div>
      </div>

      <!-- What Did DealMind Learn Panel -->
      ${learned.length > 0 ? `
        <div class="what-learned-panel">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <i data-lucide="sparkles" style="color:#059669;"></i>
              <h3 style="font-size: 15px; font-weight: 800; color: #065f46;">WHAT DEALMIND LEARNED</h3>
            </div>
            <span class="badge" style="background:#dcfce7; color:#15803d; font-weight:700;">${learned.length} Lessons Retained</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 4px;">
            ${learned.map(l => `
              <div style="font-size: 13px; color: #166534; background: white; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid #86efac;">
                <strong>Lesson:</strong> ${l.content}
                <div style="font-size: 11px; color: #059669; margin-top: 4px; display: flex; justify-content: space-between;">
                  <span>Source: ${l.source}</span>
                  <button class="btn btn-outline" style="font-size: 10.5px; padding: 2px 6px; color: #059669; border-color: #059669;" onclick="App.navigateTo('memory')">View Memory</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Key Stakeholders Card -->
          <div class="kpi-card">
            <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 12px;"><i data-lucide="users" style="color:#2563eb;"></i> Key Stakeholders</h3>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${(detail.stakeholders || []).map(s => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #f8fafc; border-radius: var(--radius-sm); border: 1px solid var(--border);">
                  <div>
                    <strong style="color: var(--text-main); font-size: 14px;">${s.name}</strong> — <span style="color: var(--text-muted); font-weight: 500;">${s.role}</span>
                    <div style="font-size: 12px; color: #dc2626; margin-top: 2px;">Primary concern: ${s.primary_concern}</div>
                  </div>
                  <span class="badge" style="background:#e0e7ff; color:#3730a3; font-size:11px;">${s.influence} Influence</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Chronological Activity Timeline -->
          <div class="kpi-card">
            <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 14px;"><i data-lucide="history" style="color:#2563eb;"></i> Deal Memory Timeline</h3>
            <div style="display: flex; flex-direction: column; gap: 14px; border-left: 2px solid var(--border); padding-left: 16px; margin-left: 8px;">
              ${(detail.timeline || []).map(t => `
                <div style="position: relative;">
                  <div style="position: absolute; left: -22px; top: 2px; width: 10px; height: 10px; border-radius: 50%; background: var(--primary);"></div>
                  <div style="font-size: 11px; font-weight: 700; color: var(--text-muted);">${t.date}</div>
                  <div style="font-size: 13.5px; font-weight: 700; color: var(--text-main); margin-top: 2px;">${t.title}</div>
                  <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">${t.content || t.event || ''}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Open Commitments -->
          <div class="kpi-card">
            <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 12px;"><i data-lucide="check-square" style="color:#f59e0b;"></i> Open Commitments</h3>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${(detail.commitments || []).map(c => `
                <div style="padding: 10px; background: #fffbeb; border: 1px solid rgba(245,158,11,0.3); border-radius: var(--radius-sm); font-size: 12.5px;">
                  <strong style="color: #92400e;">${c.title}</strong>
                  <div style="font-size: 11px; color: #b45309; margin-top: 2px;">Due: ${c.due_date} | Owner: ${c.owner}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Outcome Learning Action -->
          <div class="kpi-card" style="background: #f8fafc;">
            <h3 style="font-size: 14px; font-weight: 700; margin-bottom: 8px;">Record Deal Outcome</h3>
            <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">Record deal win/loss experience to retain strategic lessons in Hindsight memory.</p>
            <button class="btn btn-outline" style="width: 100%; font-size: 12.5px;" onclick="DealsComponent.openRecordOutcomeModal(${d.id})">
              <i data-lucide="trophy"></i> Record Outcome & Retain
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderTimelineTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 20px;"><i data-lucide="history" style="color:#2563eb;"></i> Full Chronological Deal Timeline</h3>
        <div style="display: flex; flex-direction: column; gap: 18px; border-left: 2px solid var(--border); padding-left: 20px; margin-left: 10px;">
          ${(detail.timeline || []).map(t => `
            <div style="position: relative;">
              <div style="position: absolute; left: -26px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: var(--primary);"></div>
              <div style="font-size: 12px; font-weight: 700; color: var(--primary);">${t.date} · ${t.type}</div>
              <div style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-top: 2px;">${t.title}</div>
              <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px; line-height: 1.5;">${t.content}</div>
              ${t.outcome ? `<div style="font-size: 11px; margin-top: 4px; color: var(--color-green); font-weight: 600;">Outcome: ${t.outcome}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderMeetingsTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3 style="font-size: 16px; font-weight: 800;"><i data-lucide="calendar" style="color:#2563eb;"></i> Logged Customer Meetings</h3>
          <button class="btn btn-primary" onclick="App.openAddNoteModal()"><i data-lucide="plus"></i> Add Meeting Notes</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${(detail.meetings || []).map(m => `
            <div style="padding: 16px; background: #f8fafc; border: 1px solid var(--border); border-radius: var(--radius-md);">
              <div style="display: flex; justify-content: space-between;">
                <strong style="font-size: 14px; color: var(--text-main);">${m.title}</strong>
                <span style="font-size: 12px; color: var(--text-muted);">${m.date}</span>
              </div>
              <p style="font-size: 13px; color: var(--text-muted); margin-top: 6px; line-height: 1.5;">${m.summary || 'Meeting notes recorded.'}</p>
              ${m.outcome ? `<div style="margin-top: 8px; font-size: 11.5px;"><span class="badge" style="background:#e0e7ff; color:#3730a3;">Status: ${m.outcome}</span></div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderStakeholdersTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 16px;"><i data-lucide="users" style="color:#2563eb;"></i> Stakeholder Decision Committee</h3>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
          ${(detail.stakeholders || []).map(s => `
            <div style="padding: 16px; background: #f8fafc; border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                  <div style="font-size: 15px; font-weight: 700; color: var(--text-main);">${s.name}</div>
                  <div style="font-size: 12px; color: var(--text-muted);">${s.role}</div>
                </div>
                <span class="badge" style="background:#eff6ff; color:#1d4ed8;">${s.influence} Influence</span>
              </div>
              <div style="font-size: 12.5px; color: var(--color-red); background: #fef2f2; padding: 6px 10px; border-radius: 4px; border: 1px solid #fee2e2;">
                <strong>Key Concern:</strong> ${s.primary_concern}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderObjectionsTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 16px;"><i data-lucide="alert-circle" style="color:#ef4444;"></i> Deal Objections & Counter-Strategies</h3>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${(detail.objections || []).map(o => `
            <div style="padding: 16px; background: white; border: 1px solid var(--border); border-radius: var(--radius-md); border-left: 4px solid var(--color-red);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span class="badge" style="background:#fef2f2; color:#ef4444; font-weight:700;">${o.type} Objection</span>
                <span class="badge" style="background:#f1f5f9; color:#475569;">${o.outcome}</span>
              </div>
              <div style="font-size: 13.5px; font-weight: 600; color: var(--text-main);">${o.description}</div>
              <div style="margin-top: 8px; font-size: 12.5px; color: #15803d; background: #f0fdf4; padding: 8px 12px; border-radius: 4px; border: 1px solid #bbf7d0;">
                <strong>Recommended Counter-Strategy:</strong> ${o.response_strategy || 'ROI-based value explanation'}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderCompetitorsTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 16px;"><i data-lucide="shield" style="color:#3b82f6;"></i> Competitors Under Active Evaluation</h3>
        <div style="padding: 16px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); margin-bottom: 16px;">
          <h4 style="font-size: 14px; font-weight: 700; color: #1e40af; margin-bottom: 4px;">Competitor X — Active in Negotiation</h4>
          <p style="font-size: 12.5px; color: #1e3a8a; line-height: 1.5;">
            Competitor X is currently offering introductory discounting. Historical deal memory shows they lack real-time analytics and suffer from API SLA penalties in enterprise environments.
          </p>
          <div style="margin-top: 8px; font-size: 12px; color: #2563eb; font-weight: 600;">
            Winning strategy: Highlight real-time analytics engine and 99.99% uptime SLA guarantees.
          </div>
        </div>
      </div>
    `;
  },

  renderCommitmentsTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 16px;"><i data-lucide="check-square" style="color:#f59e0b;"></i> Deal Commitments & Action Items</h3>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${(detail.commitments || []).map(c => `
            <div style="padding: 14px; background: #fffbeb; border: 1px solid #fde68a; border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-size: 13.5px; font-weight: 700; color: #92400e;">${c.title}</div>
                <div style="font-size: 11.5px; color: #b45309; margin-top: 2px;">Assigned to: <strong>${c.owner}</strong></div>
              </div>
              <div style="text-align: right;">
                <span class="badge" style="background:#fef3c7; color:#b45309; font-weight:700;">Due: ${c.due_date}</span>
                <div style="font-size: 11px; color: var(--color-red); margin-top: 4px; font-weight: 600;">${c.status}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderMemoryTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3 style="font-size: 16px; font-weight: 800;"><i data-lucide="database" style="color:#2563eb;"></i> Hindsight Memories Scoped to This Deal</h3>
          <span class="badge" style="background:#eff6ff; color:#1d4ed8; font-weight:700;">${(detail.memories || []).length} Retained Memories</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${(detail.memories || []).map(m => `
            <div style="padding: 14px; background: #f8fafc; border: 1px solid var(--border); border-radius: var(--radius-md);">
              <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <span class="badge" style="background:#e0e7ff; color:#3730a3; font-weight:700; font-size:10.5px;">${m.category}</span>
                <span style="font-size: 11px; color: var(--text-muted);">${m.created_at || 'Sep 2026'}</span>
              </div>
              <div style="font-size: 13.5px; font-weight: 600; color: var(--text-main);">${m.content}</div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">Source: <strong>${m.source}</strong></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderInsightsTab(detail) {
    return `
      <div class="kpi-card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 16px;"><i data-lucide="brain-circuit" style="color:#2563eb;"></i> Deal-Specific Strategic Insights</h3>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="padding: 16px; background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border: 1px solid #3b82f6; border-radius: var(--radius-md);">
            <h4 style="font-size: 14px; font-weight: 700; color: #1e40af; margin-bottom: 6px;">💡 Recommended Negotiation Strategy</h4>
            <p style="font-size: 13px; color: #1e3a8a; line-height: 1.6;">
              Prior historical analysis on similar $180k+ enterprise deals showed an 88% win rate when opening discussions with quantified annual operational savings ($240k/yr) before presenting pricing terms.
            </p>
          </div>
          <div style="padding: 16px; background: #f8fafc; border: 1px solid var(--border); border-radius: var(--radius-md);">
            <h4 style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-bottom: 6px;">CFO Engagement Recommendation</h4>
            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5;">
              Sarah Johnson (CFO) is primarily concerned with pricing predictability. Propose a 2-year price freeze rather than a single upfront discount to preserve contract ARR.
            </p>
          </div>
        </div>
      </div>
    `;
  },

  openRecordOutcomeModal(dealId) {
    const outcomeStr = prompt("Record Outcome result (Won/Lost):", "Won");
    if (!outcomeStr) return;
    const strategy = prompt("Strategy used:", "ROI-based value justification");
    const lesson = prompt("Lessons learned:", "Early CFO engagement on annual pricing cap ensured fast approval.");
    
    DealMindAPI.recordOutcome(dealId, {
      deal_id: dealId,
      result: outcomeStr,
      strategy_used: strategy,
      description: "Deal outcome recorded from AE portal",
      lessons_learned: lesson
    }).then(res => {
      alert("Outcome recorded and retained in persistent Hindsight memory!");
      App.navigateTo('deals', {dealId: dealId});
    });
  }
};
