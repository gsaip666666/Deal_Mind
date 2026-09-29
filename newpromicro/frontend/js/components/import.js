const ImportComponent = {
  async render() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Data Import</h1>
          <p class="page-subtitle">Upload CRM exports, meeting notes, deal history files. DealMind parses records and retains meaningful Hindsight memories.</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <!-- Upload Area -->
        <div class="kpi-card" style="padding: 30px; text-align: center; border: 2px dashed var(--border);">
          <div style="font-size: 48px; margin-bottom: 12px;">📁</div>
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 6px;">Drag & Drop Files Here</h3>
          <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 16px;">
            Supports: CSV, TXT, PDF, DOCX
          </p>
          <input type="file" id="file-upload-main" style="display:none;" onchange="ImportComponent.handleUpload(this)" accept=".csv,.txt,.pdf,.docx" />
          <button class="btn btn-primary" onclick="document.getElementById('file-upload-main').click()">
            <i data-lucide="upload"></i> Select File
          </button>
          
          <div id="import-result" style="margin-top: 20px; display: none;"></div>
        </div>

        <!-- Supported Formats Info -->
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="kpi-card">
            <h3 style="font-size: 14px; font-weight: 700; margin-bottom: 10px;">Supported Data Types</h3>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:13px;">
              <div style="padding:8px 12px; background:#f8fafc; border-radius:var(--radius-sm); border:1px solid var(--border);">
                <strong>deals.csv</strong> — CRM deal export (name, value, stage, account)
              </div>
              <div style="padding:8px 12px; background:#f8fafc; border-radius:var(--radius-sm); border:1px solid var(--border);">
                <strong>meetings.csv</strong> — Meeting history (date, participants, notes)
              </div>
              <div style="padding:8px 12px; background:#f8fafc; border-radius:var(--radius-sm); border:1px solid var(--border);">
                <strong>contacts.csv</strong> — Stakeholder directory
              </div>
              <div style="padding:8px 12px; background:#f8fafc; border-radius:var(--radius-sm); border:1px solid var(--border);">
                <strong>Meeting Notes (TXT/PDF)</strong> — Raw notes for AI extraction
              </div>
            </div>
          </div>

          <div class="kpi-card" style="background: #f0f9ff; border-color: #3b82f6;">
            <h3 style="font-size: 13px; font-weight: 700; color: #1e3a8a; margin-bottom: 6px;">Import Pipeline</h3>
            <ol style="font-size: 12px; color: #334155; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
              <li>Parse file content</li>
              <li>Preview & validate data</li>
              <li>Insert structured records into PostgreSQL</li>
              <li>Extract meaningful insights via AI</li>
              <li>Retain key memories in Hindsight</li>
              <li>Display import summary</li>
            </ol>
          </div>
        </div>
      </div>
    `;
  },

  async handleUpload(input) {
    if (!input.files[0]) return;
    const file = input.files[0];
    const resultDiv = document.getElementById('import-result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<div style="color: var(--primary); font-weight: 600;">Processing file...</div>';

    try {
      const res = await DealMindAPI.uploadFile(file);
      resultDiv.innerHTML = `
        <div style="background: #ecfdf5; border: 1px solid #10b981; border-radius: var(--radius-md); padding: 16px; text-align: left;">
          <div style="font-size: 16px; font-weight: 800; color: #065f46; margin-bottom: 8px;">✅ Import Successful!</div>
          <div style="font-size: 13px; color: #064e3b;">
            Imported <strong>${res.records_imported}</strong> records and learned <strong>${res.memories_learned}</strong> new Hindsight memories.
          </div>
          <div style="font-size: 12px; color: var(--text-muted); margin-top: 6px;">File: ${res.filename} (${res.file_type})</div>
        </div>
      `;
    } catch (e) {
      resultDiv.innerHTML = '<div style="color: var(--color-red);">Import failed. Please check the file format.</div>';
    }
  }
};
