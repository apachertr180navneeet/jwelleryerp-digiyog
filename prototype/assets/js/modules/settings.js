/**
 * SwarnaERP - Settings & Utilities Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub) {
    if (sub === 'rates') renderRatesGstSeries(container);
    else if (sub === 'users') renderUsersRoles(container);
    else if (sub === 'backup') renderBackupRestore(container);
    else renderCompanyBranches(container);
  }

  function renderCompanyBranches(container) {
    const d = window.ERP.Data;
    const c = d.company;
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-building text-primary"></i> Company Profile &amp; Branches</h1><p class="page-subtitle">Showroom identity, GSTIN, BIS license &amp; Financial Year</p></div>
      </div>
      <div class="row g-3">
        <div class="col-lg-7">
          <form class="erp-card" id="compForm">
            <div class="erp-card-header"><h6 class="erp-card-title">Company Profile</h6></div>
            <div class="erp-card-body row g-2">
              <div class="col-md-8"><label class="form-label">Company Name</label><input type="text" class="form-control form-control-sm" id="compName" value="${c.name}" required /></div>
              <div class="col-md-4"><label class="form-label">Financial Year</label><input type="text" class="form-control form-control-sm" id="compFy" value="${d.meta.financialYear}" /></div>
              <div class="col-md-4"><label class="form-label">GSTIN</label><input type="text" class="form-control form-control-sm" id="compGst" value="${c.gstin}" /></div>
              <div class="col-md-4"><label class="form-label">PAN</label><input type="text" class="form-control form-control-sm" id="compPan" value="${c.pan}" /></div>
              <div class="col-md-4"><label class="form-label">BIS Hallmark License</label><input type="text" class="form-control form-control-sm" id="compBis" value="${c.bisLicense}" /></div>
              <div class="col-md-6"><label class="form-label">Phone</label><input type="text" class="form-control form-control-sm" id="compPhone" value="${c.phone}" /></div>
              <div class="col-md-6"><label class="form-label">Email</label><input type="email" class="form-control form-control-sm" id="compEmail" value="${c.email}" /></div>
              <div class="col-md-6"><label class="form-label">Address</label><input type="text" class="form-control form-control-sm" id="compAddr" value="${c.address}" /></div>
              <div class="col-md-3"><label class="form-label">City</label><input type="text" class="form-control form-control-sm" id="compCity" value="${c.city}" /></div>
              <div class="col-md-3"><label class="form-label">State</label><input type="text" class="form-control form-control-sm" id="compState" value="${c.state}" /></div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end">
              <button type="submit" class="btn btn-sm btn-erp-primary">Save Company Profile</button>
            </div>
          </form>
        </div>
        <div class="col-lg-5">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Branch Management</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Code</th><th>Branch Name</th><th>Manager</th><th>Status</th></tr></thead>
              <tbody>
                ${c.branches.map(b => `<tr><td>${b.code}</td><td class="fw-semibold">${b.name}</td><td>${b.manager}</td><td><span class="badge badge-soft-success">Active</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.getElementById('compForm').addEventListener('submit', e => {
      e.preventDefault();
      c.name = document.getElementById('compName').value.trim();
      d.meta.financialYear = document.getElementById('compFy').value.trim();
      c.gstin = document.getElementById('compGst').value.trim();
      c.pan = document.getElementById('compPan').value.trim();
      c.bisLicense = document.getElementById('compBis').value.trim();
      c.phone = document.getElementById('compPhone').value.trim();
      c.email = document.getElementById('compEmail').value.trim();
      c.address = document.getElementById('compAddr').value.trim();
      c.city = document.getElementById('compCity').value.trim();
      c.state = document.getElementById('compState').value.trim();
      window.ERP.App.saveState();
      window.ERP.UI.toast('Company profile updated!', 'success');
    });
  }

  function renderRatesGstSeries(container) {
    const d = window.ERP.Data;
    const r = d.rates;
    const s = d.settings;
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-sliders text-primary"></i> Rates, GST, Barcode &amp; Voucher Series</h1></div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <form class="erp-card mb-3" id="ratesGstForm">
            <div class="erp-card-header"><h6 class="erp-card-title">Metal Rates &amp; GST Settings</h6></div>
            <div class="erp-card-body row g-2">
              <div class="col-4"><label class="form-label">Gold 24K (₹/g)</label><input type="number" step="0.01" class="form-control form-control-sm" id="sr24" value="${r.gold24k}" /></div>
              <div class="col-4"><label class="form-label">Gold 22K (₹/g)</label><input type="number" step="0.01" class="form-control form-control-sm" id="sr22" value="${r.gold22k}" /></div>
              <div class="col-4"><label class="form-label">Gold 18K (₹/g)</label><input type="number" step="0.01" class="form-control form-control-sm" id="sr18" value="${r.gold18k}" /></div>
              <div class="col-4"><label class="form-label">Silver 999 (₹/g)</label><input type="number" step="0.01" class="form-control form-control-sm" id="srAg" value="${r.silver999}" /></div>
              <div class="col-4"><label class="form-label">Jewellery GST (%)</label><input type="number" step="0.1" class="form-control form-control-sm" id="srGst" value="${s.gst.jewelleryGstPercent}" /></div>
              <div class="col-4"><label class="form-label">Invoice Template</label>
                <select class="form-select form-select-sm" id="srTpl">
                  <option value="A4 Classic" ${s.invoiceTemplate === 'A4 Classic' ? 'selected' : ''}>A4 Classic</option>
                  <option value="Thermal 80mm" ${s.invoiceTemplate === 'Thermal 80mm' ? 'selected' : ''}>Thermal 80mm</option>
                </select>
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end">
              <button type="submit" class="btn btn-sm btn-erp-primary">Save Settings</button>
            </div>
          </form>
        </div>
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Voucher Number Series</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Module</th><th>Prefix</th><th class="text-end">Next No</th></tr></thead>
              <tbody>
                ${s.voucherSeries.map(v => `<tr><td class="fw-semibold">${v.module}</td><td><code>${v.prefix}</code></td><td class="text-end tabular-nums">${v.nextNumber}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.getElementById('ratesGstForm').addEventListener('submit', e => {
      e.preventDefault();
      r.gold24k = Number(document.getElementById('sr24').value);
      r.gold22k = Number(document.getElementById('sr22').value);
      r.gold18k = Number(document.getElementById('sr18').value);
      r.silver999 = Number(document.getElementById('srAg').value);
      s.gst.jewelleryGstPercent = Number(document.getElementById('srGst').value);
      s.invoiceTemplate = document.getElementById('srTpl').value;
      window.ERP.App.saveState();
      window.ERP.UI.toast('Rates & GST settings saved!', 'success');
    });
  }

  function renderUsersRoles(container) {
    const d = window.ERP.Data;
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-shield-lock text-primary"></i> User Management &amp; Roles</h1></div>
      </div>
      <div class="row g-3">
        <div class="col-lg-7">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">System Users</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Branch</th><th>Status</th></tr></thead>
              <tbody>
                ${d.settings.users.map(u => `<tr><td class="fw-semibold">${u.name}</td><td>${u.email}</td><td><span class="badge badge-soft-primary">${u.role}</span></td><td>${u.branch}</td><td><span class="badge badge-soft-success">Active</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Roles &amp; Permissions</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Role</th><th>Permissions</th></tr></thead>
              <tbody>
                ${d.settings.roles.map(r => `<tr><td class="fw-semibold">${r.role}</td><td class="small">${r.permissions}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderBackupRestore(container) {
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-database text-primary"></i> Backup &amp; Restore</h1><p class="page-subtitle">Export LocalStorage ERP snapshot or restore demo data</p></div>
      </div>
      <div class="erp-card">
        <div class="erp-card-body d-flex gap-3 flex-wrap">
          <button class="btn btn-sm btn-erp-primary" id="btnDownloadBackup"><i class="bi bi-download me-1"></i>Download JSON Backup</button>
          <button class="btn btn-sm btn-outline-danger" id="btnRestoreDefault"><i class="bi bi-arrow-counterclockwise me-1"></i>Reset to Default Demo Data</button>
        </div>
      </div>
    `;
    document.getElementById('btnDownloadBackup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(window.ERP.Data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `swarna-erp-backup-${window.ERP.Store.getTodayISO()}.json`;
      a.click();
      window.ERP.UI.toast('JSON Backup downloaded!', 'success');
    });
    document.getElementById('btnRestoreDefault').addEventListener('click', () => {
      window.ERP.UI.confirm('Reset Demo Data', 'Restore all ERP data to initial demo records?', () => {
        window.ERP.Data = window.ERP.Store.reset();
        window.ERP.App.updateTopbarMeta();
        window.ERP.UI.toast('Demo data restored.', 'info');
      });
    });
  }

  window.ERP.Modules.settings = { render };
})();
