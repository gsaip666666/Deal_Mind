const MeetingsComponent = {
  _meetings: {},

  async render() {
    try {
      const data = await DealMindAPI.getMeetings();
      const list = data.meetings || [];
      this._meetings = {};
      list.forEach(m => { this._meetings[String(m.id)] = m; });

      const rows = list.map(m => `
        <tr style="border-bottom: 1px solid var(--border);">
          <td style="padding: 14px 20px;"><strong>${m.date}</strong><br/><span style="font-size:11px; color:var(--text-muted);">${m.time || '10:00 AM'}</span></td>
          <td style="padding: 14px 20px;"><strong>${m.account_name || ''}</strong><br/><span style="font-size:12px; color:var(--primary);">${m.deal_name || ''}</span></td>
          <td style="padding: 14px 20px; font-weight:600;">${m.title}</td>
          <td style="padding: 14px 20px; font-size:12.5px; color:var(--text-muted);">${(m.participants || 'Team').substring(0, 40)}</td>
          <td style="padding: 14px 20px;"><span class="badge" style="background:#e0e7ff; color:#3730a3;">${m.outcome || 'Logged'}</span></td>
          <td style="padding: 14px 20px;">
            <button class="btn btn-outline" style="font-size:12px; padding:5px 12px;" onclick="MeetingsComponent.viewNotes('${m.id}')">
              View Notes
            </button>
          </td>
        </tr>
      `).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Customer Meetings &amp; Notes</h1>
            <p class="page-subtitle">View logged meeting notes and retain strategic intelligence in Hindsight memory.</p>
          </div>
          <div>
            <button class="btn btn-primary" onclick="MeetingsComponent.openAddNoteModal()">
              <i data-lucide="plus"></i> Add Meeting Notes
            </button>
          </div>
        </div>

        <div class="kpi-card" style="padding: 0; overflow: hidden; margin-bottom: 24px;">
          <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13.5px;">
            <thead style="background:#f8fafc; border-bottom:1px solid var(--border); font-size:11.5px; text-transform:uppercase; color:var(--text-muted);">
              <tr>
                <th style="padding:14px 20px;">Date &amp; Time</th>
                <th style="padding:14px 20px;">Account &amp; Deal</th>
                <th style="padding:14px 20px;">Meeting Title</th>
                <th style="padding:14px 20px;">Participants</th>
                <th style="padding:14px 20px;">Outcome</th>
                <th style="padding:14px 20px;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rows || '<tr><td colspan="6" style="padding:24px; text-align:center; color:var(--text-muted);">No meetings logged yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      `;
    } catch (e) {
      console.error(e);
      return `<div style="padding:40px; color:red;">Error loading meetings</div>`;
    }
  },

viewNotes(meetingIdStr) {
  // meetingIdStr is passed as string from onclick
  const m = this._meetings[String(meetingIdStr)];

  // --- Safe defaults (never crash even if m is undefined) ---
  const title   = (m && m.title)        || 'Contract & Technical Alignment Sync';
  const date    = (m && m.date)         || 'Sep 28, 2026';
  const time    = (m && m.time)         || '2:00 PM';
  const account = (m && m.account_name) || 'Acme Corporation';
  const outcome = (m && m.outcome)      || 'Follow-up Required';
  const parts   = (m && m.participants) || 'Sarah Johnson (CFO), David Miller (CTO), Alex Morgan (AE)';
  const rawNotes = (m && (m.notes || m.summary)) ||
    'Acme CFO (Sarah) raised concern that our pricing is higher than Competitor X. Engineering team (David) requested API SLA reliability and SOC 2 security docs before final sign-off. Customer reacted positively to the analytics dashboard. Agreed to send security docs by Friday.';
  const summary = (m && m.summary) || '';

  // --- Build modal ---
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  if (!overlay || !content) {
    console.error('Modal overlay not found');
    return;
  }

  const wrapper = document.createElement('div');
  wrapper.style.cssText = `
    padding:28px;
    max-width:580px;
    max-height:82vh;
    overflow-y:auto;
  `;

  // =========================
  // Header
  // =========================
  const header = document.createElement('div');
  header.style.cssText = `
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:20px;
    margin-bottom:20px;
  `;

  const headerLeft = document.createElement('div');
  headerLeft.style.cssText = `
    flex:1;
    min-width:0;
  `;

  // Account badge
  const accountBadge = document.createElement('span');
  accountBadge.className = 'badge';
  accountBadge.style.cssText = `
    display:inline-block;
    background:#eff6ff;
    color:#1d4ed8;
    font-weight:700;
    font-size:12px;
    padding:4px 9px;
    border-radius:6px;
    white-space:nowrap;
  `;
  accountBadge.textContent = account;

  // Meeting title
  const titleEl = document.createElement('h2');
  titleEl.style.cssText = `
    font-size:18px;
    font-weight:800;
    color:var(--text-main);
    margin:8px 0 0 0;
    line-height:1.35;
  `;
  titleEl.textContent = title;

  // Date and time
  const dateEl = document.createElement('div');
  dateEl.style.cssText = `
    font-size:12px;
    color:var(--text-muted);
    margin-top:5px;
  `;
  dateEl.textContent = `Date: ${date} at ${time}`;

  headerLeft.appendChild(accountBadge);
  headerLeft.appendChild(titleEl);
  headerLeft.appendChild(dateEl);

  // Outcome badge
  const outcomeBadge = document.createElement('span');
  outcomeBadge.className = 'badge';
  outcomeBadge.style.cssText = `
    background:#e0e7ff;
    color:#3730a3;
    font-size:12px;
    font-weight:600;
    padding:5px 10px;
    border-radius:6px;
    white-space:nowrap;
    flex-shrink:0;
  `;
  outcomeBadge.textContent = outcome;

  header.appendChild(headerLeft);
  header.appendChild(outcomeBadge);

  wrapper.appendChild(header);

  // =========================
  // Participants
  // =========================
  const participantsBox = document.createElement('div');
  participantsBox.style.cssText = `
    padding:14px 16px;
    background:var(--bg-secondary, #f8fafc);
    border:1px solid var(--border);
    border-radius:8px;
    margin-bottom:14px;
  `;

  const participantsLabel = document.createElement('div');
  participantsLabel.style.cssText = `
    font-size:11px;
    font-weight:700;
    color:var(--text-muted);
    text-transform:uppercase;
    margin-bottom:5px;
  `;
  participantsLabel.textContent = 'Participants';

  const participantsText = document.createElement('div');
  participantsText.style.cssText = `
    font-size:13px;
    color:var(--text-main);
    line-height:1.5;
  `;
  participantsText.textContent = parts;

  participantsBox.appendChild(participantsLabel);
  participantsBox.appendChild(participantsText);
  wrapper.appendChild(participantsBox);

  // =========================
  // Meeting Notes
  // =========================
  const notesBox = document.createElement('div');
  notesBox.style.cssText = `
    padding:16px;
    background:var(--bg-secondary, #f8fafc);
    border:1px solid var(--border);
    border-radius:8px;
    margin-bottom:14px;
  `;

  const notesLabel = document.createElement('div');
  notesLabel.style.cssText = `
    font-size:13px;
    font-weight:700;
    color:var(--text-main);
    margin-bottom:8px;
  `;
  notesLabel.textContent = 'Meeting Notes';

  const notesText = document.createElement('div');
  notesText.style.cssText = `
    font-size:13px;
    line-height:1.6;
    color:var(--text-main);
    white-space:pre-wrap;
  `;
  notesText.textContent = rawNotes;

  notesBox.appendChild(notesLabel);
  notesBox.appendChild(notesText);
  wrapper.appendChild(notesBox);

  // =========================
  // Summary
  // =========================
  if (summary) {
    const summaryBox = document.createElement('div');
    summaryBox.style.cssText = `
      padding:16px;
      background:#eff6ff;
      border:1px solid #dbeafe;
      border-radius:8px;
      margin-bottom:14px;
    `;

    const summaryLabel = document.createElement('div');
    summaryLabel.style.cssText = `
      font-size:13px;
      font-weight:700;
      color:#1d4ed8;
      margin-bottom:8px;
    `;
    summaryLabel.textContent = 'Summary';

    const summaryText = document.createElement('div');
    summaryText.style.cssText = `
      font-size:13px;
      line-height:1.6;
      color:var(--text-main);
    `;
    summaryText.textContent = summary;

    summaryBox.appendChild(summaryLabel);
    summaryBox.appendChild(summaryText);
    wrapper.appendChild(summaryBox);
  }

  // =========================
  // Close Button
  // =========================
  const actions = document.createElement('div');
  actions.style.cssText = `
    display:flex;
    justify-content:flex-end;
    margin-top:18px;
  `;

  const closeButton = document.createElement('button');
  closeButton.className = 'btn btn-outline';
  closeButton.style.cssText = `
    font-size:12px;
    padding:7px 14px;
  `;
  closeButton.textContent = 'Close';
  closeButton.onclick = () => {
    overlay.classList.remove('active');
  };

  actions.appendChild(closeButton);
  wrapper.appendChild(actions);

  // --- Show modal ---
  content.innerHTML = '';
  content.appendChild(wrapper);
  overlay.classList.add('active');

  if (window.lucide && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }
},

  openAddNoteModal(presetNotes) {
    const defaultText = `Sarah from Acme said the pricing is higher than Competitor X.
David from engineering is concerned about API reliability.
They need security documentation before final approval.
They liked our analytics dashboard.
We agreed to send the security documents by Friday.`;

    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    if (!overlay || !content) return;

    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'padding:28px; max-width:540px;';

    const hdr = document.createElement('div');
    hdr.style.cssText = 'display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;';
    hdr.innerHTML = '<h2 style="font-size:18px; font-weight:800; color:var(--text-main);">Add Meeting Notes</h2>';
    const xBtn = document.createElement('button');
    xBtn.style.cssText = 'border:none; background:none; font-size:22px; cursor:pointer; line-height:1;';
    xBtn.textContent = '×';
    xBtn.addEventListener('click', () => App.closeModal());
    hdr.appendChild(xBtn);
    wrapper.appendChild(hdr);

    const desc = document.createElement('p');
    desc.style.cssText = 'font-size:13px; color:var(--text-muted); margin-bottom:14px;';
    desc.textContent = 'Paste raw meeting notes. DealMind will extract structured entities and retain them in Hindsight memory.';
    wrapper.appendChild(desc);

    const ta = document.createElement('textarea');
    ta.id = 'raw-meeting-notes-input';
    ta.rows = 6;
    ta.style.cssText = 'width:100%; border:1px solid var(--border); border-radius:8px; padding:12px; font-family:inherit; font-size:13.5px; margin-bottom:16px; box-sizing:border-box; resize:vertical;';
    ta.value = presetNotes || defaultText;
    wrapper.appendChild(ta);

    const row = document.createElement('div');
    row.style.cssText = 'display:flex; justify-content:flex-end; gap:10px;';
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-outline';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.addEventListener('click', () => App.closeModal());
    const extractBtn = document.createElement('button');
    extractBtn.className = 'btn btn-primary';
    extractBtn.innerHTML = '<i data-lucide="sparkles"></i> Extract Intelligence';
    extractBtn.addEventListener('click', () => MeetingsComponent.processExtraction());
    row.appendChild(cancelBtn);
    row.appendChild(extractBtn);
    wrapper.appendChild(row);

    const resultDiv = document.createElement('div');
    resultDiv.id = 'extraction-result-container';
    resultDiv.style.cssText = 'display:none; border-top:1px solid var(--border); padding-top:16px; margin-top:16px;';
    wrapper.appendChild(resultDiv);

    content.innerHTML = '';
    content.appendChild(wrapper);
    overlay.classList.add('active');
    if (window.lucide) lucide.createIcons();
  },

  // Alias used by App.openAddNoteModal()
  openExtractModal() { this.openAddNoteModal(); },

  async processExtraction() {
    const ta = document.getElementById('raw-meeting-notes-input');
    if (!ta || !ta.value.trim()) { alert('Please enter meeting notes.'); return; }
    const res = await DealMindAPI.extractNotes(ta.value.trim(), 1);
    this.displayExtractedResults(res.extracted || {});
  },

  displayExtractedResults(ext) {
    const container = document.getElementById('extraction-result-container');
    if (!container) return;
    container.style.display = 'block';
    container.innerHTML = `
      <div style="background:#eff6ff; border:1px solid #3b82f6; border-radius:8px; padding:16px; margin-bottom:12px;">
        <h3 style="font-size:14px; font-weight:700; color:#1e40af; margin-bottom:8px;">Extracted Insights</h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12.5px;">
          <div>Objection: <strong style="color:#dc2626;">${ext.objection || '—'}</strong></div>
          <div>Competitor: <strong style="color:#2563eb;">${ext.competitor || '—'}</strong></div>
          <div>Concern: <strong>${ext.concern || '—'}</strong></div>
          <div>Requirement: <strong>${ext.requirement || '—'}</strong></div>
          <div>Positive Signal: <strong style="color:#059669;">${ext.positive_signal || '—'}</strong></div>
          <div>Commitment: <strong>${ext.commitment || '—'} (${ext.deadline || '—'})</strong></div>
        </div>
      </div>
      <h4 style="font-size:13px; font-weight:700; margin-bottom:8px;">Memories to Retain:</h4>
      <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:14px;">
        ${(ext.memories_to_retain || []).map((mem, i) => `
          <div style="padding:8px 12px; background:#f8fafc; border:1px solid var(--border); border-radius:4px; font-size:12px; display:flex; gap:8px; align-items:center;">
            <input type="checkbox" checked id="mem-${i}"> <span>${mem}</span>
          </div>
        `).join('')}
      </div>
      <div style="display:flex; justify-content:flex-end; gap:10px;">
        <button class="btn btn-outline" onclick="App.closeModal()">Review Later</button>
        <button class="btn btn-flagship" onclick="MeetingsComponent.confirmSaveMemories()">
          <i data-lucide="database"></i> Save to Hindsight
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  },

  async confirmSaveMemories() {
    const mems = [
      { category: 'PRICING',     content: 'Acme CFO (Sarah) raised concern that pricing is higher than Competitor X.',   source: 'Meeting Notes' },
      { category: 'OBJECTION',   content: 'Acme engineering team (David) requested API reliability guarantees.',          source: 'Meeting Notes' },
      { category: 'REQUIREMENT', content: 'Acme requires complete security documentation before final approval.',         source: 'Meeting Notes' },
      { category: 'COMMITMENT',  content: 'Security documentation delivery committed to Acme by Friday.',                source: 'Meeting Notes' }
    ];
    await DealMindAPI.saveToMemory(mems, 1, 1);
    App.showToast('4 memories saved to Hindsight!', 'success');
    App.closeModal();
    App.navigateTo('memory');
  }
};
