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
    const apiCfg = s.liveRateApi || { autoSync: true, premiumPercent: 0, apiKey: '' };

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-sliders text-primary"></i> Rates, Live Gold API, GST &amp; Series</h1></div>
        <button class="btn btn-sm btn-erp-primary" id="btnSettingsSyncLive"><i class="bi bi-cloud-download me-1"></i>Sync Live Gold &amp; Silver Now</button>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <form class="erp-card mb-3" id="ratesGstForm">
            <div class="erp-card-header">
              <h6 class="erp-card-title">Metal Rates &amp; GST Settings</h6>
              <span class="badge badge-soft-secondary">${r.source ? 'Source: ' + r.source : 'Manual'} • ${r.updatedAt || ''}</span>
            </div>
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
              <div class="col-12 mt-2 pt-2 border-top"><div class="fw-bold small text-muted">Live Gold Rate API Configuration</div></div>
              <div class="col-4">
                <label class="form-label">MCX / Duty Adj. (%)</label>
                <input type="number" step="0.1" class="form-control form-control-sm" id="srApiPrem" value="${apiCfg.premiumPercent || 0}" />
              </div>
              <div class="col-5">
                <label class="form-label">GoldAPI Key (Optional)</label>
                <input type="text" class="form-control form-control-sm" id="srApiKey" value="${apiCfg.apiKey || ''}" placeholder="Leave blank for free feed" />
              </div>
              <div class="col-3 d-flex align-items-end pb-1">
                <div class="form-check">
                  <input type="checkbox" class="form-check-input" id="srApiAuto" ${apiCfg.autoSync !== false ? 'checked' : ''} />
                  <label class="form-check-label small" for="srApiAuto">Auto-Sync</label>
                </div>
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

    document.getElementById('btnSettingsSyncLive').addEventListener('click', async () => {
      const btn = document.getElementById('btnSettingsSyncLive');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Fetching Live Rates...';
      const res = await window.ERP.LiveRates?.fetchAndApply({ force: true, silent: false });
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-cloud-download me-1"></i>Sync Live Gold &amp; Silver Now';
      if (res && res.ok) renderRatesGstSeries(container);
    });

    document.getElementById('ratesGstForm').addEventListener('submit', e => {
      e.preventDefault();
      r.gold24k = Number(document.getElementById('sr24').value);
      r.gold22k = Number(document.getElementById('sr22').value);
      r.gold18k = Number(document.getElementById('sr18').value);
      r.silver999 = Number(document.getElementById('srAg').value);
      s.gst.jewelleryGstPercent = Number(document.getElementById('srGst').value);
      s.invoiceTemplate = document.getElementById('srTpl').value;
      s.liveRateApi = {
        premiumPercent: Number(document.getElementById('srApiPrem').value) || 0,
        apiKey: document.getElementById('srApiKey').value.trim(),
        autoSync: document.getElementById('srApiAuto').checked
      };
      window.ERP.App.saveState();
      window.ERP.UI.toast('Rates, Live API & GST settings saved!', 'success');
    });
  }

  function renderUsersRoles(container) {
    const d = window.ERP.Data;
    const allMods = window.ERP.Auth ? window.ERP.Auth.ALL_MODULES : [];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-shield-lock text-primary"></i> User Management, Roles &amp; Permissions</h1>
          <p class="page-subtitle">Manage multi-user login accounts and module-level role permissions</p>
        </div>
        <button class="btn btn-sm btn-outline-primary" onclick="ERP.Auth.logout()"><i class="bi bi-arrow-left-right me-1"></i>Switch User</button>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-lg-5">
          <form class="erp-card" id="addUserForm">
            <div class="erp-card-header"><h6 class="erp-card-title"><i class="bi bi-person-plus text-warning me-1"></i> Add Staff User</h6></div>
            <div class="erp-card-body row g-2">
              <div class="col-md-6"><label class="form-label">Full Name</label><input type="text" class="form-control form-control-sm" id="nuName" required /></div>
              <div class="col-md-6"><label class="form-label">Email (Login ID)</label><input type="email" class="form-control form-control-sm" id="nuEmail" required /></div>
              <div class="col-md-4"><label class="form-label">Password</label><input type="text" class="form-control form-control-sm" id="nuPass" value="123" required /></div>
              <div class="col-md-4">
                <label class="form-label">Role</label>
                <select class="form-select form-select-sm" id="nuRole">
                  ${d.settings.roles.map(r => `<option value="${r.role}">${r.role}</option>`).join('')}
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Branch</label>
                <select class="form-select form-select-sm" id="nuBranch">
                  <option value="All Branches">All Branches</option>
                  ${d.company.branches.map(b => `<option value="${b.name}">${b.name}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end">
              <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-plus-lg me-1"></i>Create User</button>
            </div>
          </form>
        </div>

        <div class="col-lg-7">
          <div class="erp-card h-100">
            <div class="erp-card-header"><h6 class="erp-card-title">System Users (${d.settings.users.length})</h6></div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Branch</th><th>Status</th><th class="text-end">Action</th></tr></thead>
                <tbody>
                  ${d.settings.users.map((u, idx) => `
                    <tr>
                      <td class="fw-semibold">${u.name}</td>
                      <td class="small">${u.email}</td>
                      <td><span class="badge badge-soft-primary">${u.role}</span></td>
                      <td class="small">${u.branch}</td>
                      <td><span class="badge badge-soft-${u.active ? 'success' : 'danger'}">${u.active ? 'Active' : 'Inactive'}</span></td>
                      <td class="text-end text-nowrap">
                        <button class="btn btn-sm btn-light border py-0 px-2" data-login-as="${u.id}" title="Login as this user"><i class="bi bi-box-arrow-in-right"></i></button>
                        <button class="btn btn-sm btn-light border py-0 px-2" data-toggle-usr="${idx}" title="Toggle Active">${u.active ? 'Disable' : 'Enable'}</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive Role & Module Permission Matrix -->
      <div class="erp-card">
        <div class="erp-card-header">
          <h6 class="erp-card-title"><i class="bi bi-grid-3x3-gap text-warning me-1"></i> Role &amp; Module Permission Matrix</h6>
          <button class="btn btn-sm btn-erp-primary" id="btnSaveRolePerms"><i class="bi bi-check-lg me-1"></i>Save Permissions</button>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Module</th>
                ${d.settings.roles.map(r => `<th class="text-center">${r.role}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${allMods.map(m => `
                <tr>
                  <td class="fw-semibold">${m.label}</td>
                  ${d.settings.roles.map((r, rIdx) => {
                    const checked = (r.modules || []).includes(m.id);
                    const disabled = r.role === 'Admin' ? 'disabled' : '';
                    return `
                      <td class="text-center">
                        <input type="checkbox" class="form-check-input role-perm-chk" data-ridx="${rIdx}" data-mod="${m.id}" ${checked ? 'checked' : ''} ${disabled} />
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('addUserForm').addEventListener('submit', e => {
      e.preventDefault();
      d.settings.users.push({
        id: 'USR-' + String(d.settings.users.length + 1).padStart(2, '0'),
        name: document.getElementById('nuName').value.trim(),
        email: document.getElementById('nuEmail').value.trim(),
        password: document.getElementById('nuPass').value || '123',
        role: document.getElementById('nuRole').value,
        branch: document.getElementById('nuBranch').value,
        active: true
      });
      window.ERP.App.saveState();
      window.ERP.UI.toast('New staff user created!', 'success');
      renderUsersRoles(container);
    });

    container.querySelectorAll('[data-toggle-usr]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.toggleUsr);
        d.settings.users[idx].active = !d.settings.users[idx].active;
        window.ERP.App.saveState();
        renderUsersRoles(container);
      });
    });

    container.querySelectorAll('[data-login-as]').forEach(btn => {
      btn.addEventListener('click', () => {
        const res = window.ERP.Auth.quickLogin(btn.dataset.loginAs);
        if (res.ok) {
          window.ERP.UI.toast(`Switched to ${res.user.name} (${res.user.role})`, 'info');
          setTimeout(() => window.location.href = (window.ERP_BASE_PATH || './') + 'index.php', 300);
        }
      });
    });

    document.getElementById('btnSaveRolePerms').addEventListener('click', () => {
      d.settings.roles.forEach((r, rIdx) => {
        if (r.role === 'Admin') return;
        const mods = [];
        container.querySelectorAll(`.role-perm-chk[data-ridx="${rIdx}"]`).forEach(chk => {
          if (chk.checked) mods.push(chk.dataset.mod);
        });
        r.modules = mods;
        r.permissions = `${mods.length} Modules Enabled`;
      });
      window.ERP.App.saveState();
      window.ERP.UI.toast('Role permissions updated!', 'success');
    });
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
