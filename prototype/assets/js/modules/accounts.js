/**
 * SwarnaERP - Account & Party Master Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function getGroupNames(includeInactive = false) {
    const groups = window.ERP.Data.accountGroups || [];
    return groups.filter(g => includeInactive || g.active).map(g => g.name);
  }

  function render(container, sub, param) {
    if (sub === 'new' || sub === 'edit') {
      renderForm(container, sub === 'edit' ? param : null);
    } else if (sub === 'view') {
      renderDetails(container, param);
    } else if (sub === 'ledger') {
      renderLedger(container, param);
    } else if (sub === 'opening') {
      renderOpeningBalances(container);
    } else if (sub === 'groups') {
      renderAccountGroups(container);
    } else {
      renderList(container);
    }
  }

  function renderList(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-people text-primary"></i> Account &amp; Party Master</h1>
          <p class="page-subtitle">Manage Customers, Suppliers, Wholesalers, Karigars, Banks, Cash &amp; Expenses</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('accounts/opening')"><i class="bi bi-sliders me-1"></i>Opening Balances</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('accounts/new')"><i class="bi bi-plus-lg me-1"></i>Add New Account</button>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header flex-wrap">
          <div class="d-flex gap-2 flex-wrap align-items-center">
            <input type="text" id="accSearchInput" class="form-control form-control-sm" style="width:240px;" placeholder="Search name, code, mobile, city..." />
            <select id="accGroupFilter" class="form-select form-select-sm" style="width:160px;">
              <option value="">All Account Groups</option>
              ${getGroupNames(true).map(g => `<option value="${g}">${g}</option>`).join('')}
            </select>
          </div>
          <span class="small text-muted" id="accCountLabel">${d.accounts.length} Accounts</span>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Account Name</th>
                <th>Group</th>
                <th>Mobile</th>
                <th>City</th>
                <th>GST / PAN</th>
                <th class="text-end">Ledger Balance</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody id="accTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const searchEl = document.getElementById('accSearchInput');
    const groupEl = document.getElementById('accGroupFilter');

    function drawRows() {
      const q = (searchEl.value || '').toLowerCase();
      const grp = groupEl.value;
      const filtered = d.accounts.filter(a => {
        const matchGrp = !grp || a.group === grp;
        const matchQ = !q || [a.name, a.code, a.mobile, a.city, a.gstin].some(v => (v || '').toLowerCase().includes(q));
        return matchGrp && matchQ;
      });
      document.getElementById('accCountLabel').textContent = `${filtered.length} Account(s)`;
      const tbody = document.getElementById('accTableBody');
      tbody.innerHTML = filtered.length ? filtered.map(a => {
        const led = C.getAccountLedgerEntries(d, a.id);
        const balBadge = led.closingType === 'Dr' ? 'text-primary' : 'text-danger';
        return `
          <tr>
            <td class="fw-semibold text-muted">${a.code}</td>
            <td>
              <a href="#accounts/view/${a.id}" class="fw-semibold text-decoration-none">${a.name}</a>
            </td>
            <td><span class="badge badge-soft-secondary">${a.group}</span></td>
            <td class="tabular-nums">${a.mobile || '-'}</td>
            <td>${a.city || '-'}</td>
            <td class="small text-muted">${a.gstin || a.pan || '-'}</td>
            <td class="text-end tabular-nums fw-bold ${balBadge}">${C.formatINR(led.closing)} ${led.closingType}</td>
            <td class="text-end text-nowrap">
              <button class="btn btn-sm btn-light border py-0 px-1" title="Ledger" onclick="ERP.Nav.navigate('accounts/ledger/${a.id}')"><i class="bi bi-journal-text"></i></button>
              <button class="btn btn-sm btn-light border py-0 px-1" title="View" onclick="ERP.Nav.navigate('accounts/view/${a.id}')"><i class="bi bi-eye"></i></button>
              <button class="btn btn-sm btn-light border py-0 px-1" title="Edit" onclick="ERP.Nav.navigate('accounts/edit/${a.id}')"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-light border text-danger py-0 px-1" title="Delete" data-del-acc="${a.id}"><i class="bi bi-trash"></i></button>
            </td>
          </tr>
        `;
      }).join('') : `<tr><td colspan="8" class="text-center text-muted py-3">No matching accounts found.</td></tr>`;

      tbody.querySelectorAll('[data-del-acc]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-del-acc');
          const acc = d.accounts.find(x => x.id === id);
          window.ERP.UI.confirm('Delete Account', `Delete <b>${acc?.name}</b>?`, () => {
            d.accounts = d.accounts.filter(x => x.id !== id);
            window.ERP.App.saveState();
            window.ERP.UI.toast('Account deleted.', 'success');
            drawRows();
          });
        });
      });
    }

    searchEl.addEventListener('input', drawRows);
    groupEl.addEventListener('change', drawRows);
    drawRows();
  }

  function renderForm(container, editId) {
    const d = window.ERP.Data;
    const existing = editId ? d.accounts.find(a => a.id === editId) : null;
    const acc = existing || {
      id: 'ACC-' + (100 + d.accounts.length + 1),
      name: '', code: 'ACC-' + String(d.accounts.length + 1).padStart(3, '0'),
      group: 'Customer', mobile: '', altMobile: '', email: '',
      address: '', city: 'Mumbai', state: 'Maharashtra', pincode: '',
      gstin: '', pan: '', bankDetails: '', openingBalance: 0, balanceType: 'Dr', remarks: ''
    };

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-person-plus text-primary"></i> ${existing ? 'Edit Account' : 'Add New Account'}</h1>
          <p class="page-subtitle">Enter party, contact, tax &amp; opening balance details</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('accounts/list')"><i class="bi bi-arrow-left me-1"></i>Back to List</button>
      </div>

      <form id="accountForm" class="erp-card">
        <div class="erp-card-body">
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Account Name <span class="req-star">*</span></label>
              <input type="text" class="form-control form-control-sm" id="accName" value="${acc.name}" required />
            </div>
            <div class="col-md-2">
              <label class="form-label">Account Code <span class="req-star">*</span></label>
              <input type="text" class="form-control form-control-sm" id="accCode" value="${acc.code}" required />
            </div>
            <div class="col-md-3">
              <label class="form-label">Account Group <span class="req-star">*</span></label>
              <div class="input-group input-group-sm">
                <select class="form-select form-select-sm" id="accGroup" required>
                  ${getGroupNames().map(g => `<option value="${g}" ${acc.group === g ? 'selected' : ''}>${g}</option>`).join('')}
                </select>
                <button type="button" class="btn btn-outline-secondary" title="Manage Account Groups" onclick="ERP.Nav.navigate('accounts/groups')"><i class="bi bi-gear"></i></button>
              </div>
            </div>
            <div class="col-md-3">
              <label class="form-label">Mobile Number</label>
              <input type="text" class="form-control form-control-sm" id="accMobile" value="${acc.mobile || ''}" />
            </div>

            <div class="col-md-3">
              <label class="form-label">Alternate Number</label>
              <input type="text" class="form-control form-control-sm" id="accAltMobile" value="${acc.altMobile || ''}" />
            </div>
            <div class="col-md-3">
              <label class="form-label">Email</label>
              <input type="email" class="form-control form-control-sm" id="accEmail" value="${acc.email || ''}" />
            </div>
            <div class="col-md-6">
              <label class="form-label">Address</label>
              <input type="text" class="form-control form-control-sm" id="accAddress" value="${acc.address || ''}" />
            </div>

            <div class="col-md-3">
              <label class="form-label">City</label>
              <input type="text" class="form-control form-control-sm" id="accCity" value="${acc.city || ''}" />
            </div>
            <div class="col-md-3">
              <label class="form-label">State</label>
              <input type="text" class="form-control form-control-sm" id="accState" value="${acc.state || ''}" />
            </div>
            <div class="col-md-2">
              <label class="form-label">PIN Code</label>
              <input type="text" class="form-control form-control-sm" id="accPincode" value="${acc.pincode || ''}" />
            </div>
            <div class="col-md-2">
              <label class="form-label">GST Number</label>
              <input type="text" class="form-control form-control-sm text-uppercase" id="accGstin" value="${acc.gstin || ''}" />
            </div>
            <div class="col-md-2">
              <label class="form-label">PAN Number</label>
              <input type="text" class="form-control form-control-sm text-uppercase" id="accPan" value="${acc.pan || ''}" />
            </div>

            <div class="col-md-5">
              <label class="form-label">Bank Details (A/C No, IFSC, Bank)</label>
              <input type="text" class="form-control form-control-sm" id="accBank" value="${acc.bankDetails || ''}" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Opening Balance (₹)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="accOpenBal" value="${acc.openingBalance || 0}" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Dr / Cr</label>
              <select class="form-select form-select-sm" id="accBalType">
                <option value="Dr" ${acc.balanceType === 'Dr' ? 'selected' : ''}>Debit (Dr)</option>
                <option value="Cr" ${acc.balanceType === 'Cr' ? 'selected' : ''}>Credit (Cr)</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">Remarks</label>
              <input type="text" class="form-control form-control-sm" id="accRemarks" value="${acc.remarks || ''}" />
            </div>
          </div>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
          <button type="button" class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('accounts/list')">Cancel</button>
          <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>${existing ? 'Update Account' : 'Save Account'}</button>
        </div>
      </form>
    `;

    document.getElementById('accountForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('accName').value.trim();
      const duplicate = d.accounts.find(a => a.name.toLowerCase() === name.toLowerCase() && a.id !== acc.id);
      if (duplicate) {
        window.ERP.UI.toast(`Duplicate Account Name: "${name}" already exists!`, 'danger');
        return;
      }

      const updated = {
        ...acc,
        name,
        code: document.getElementById('accCode').value.trim(),
        group: document.getElementById('accGroup').value,
        mobile: document.getElementById('accMobile').value.trim(),
        altMobile: document.getElementById('accAltMobile').value.trim(),
        email: document.getElementById('accEmail').value.trim(),
        address: document.getElementById('accAddress').value.trim(),
        city: document.getElementById('accCity').value.trim(),
        state: document.getElementById('accState').value.trim(),
        pincode: document.getElementById('accPincode').value.trim(),
        gstin: document.getElementById('accGstin').value.trim().toUpperCase(),
        pan: document.getElementById('accPan').value.trim().toUpperCase(),
        bankDetails: document.getElementById('accBank').value.trim(),
        openingBalance: Number(document.getElementById('accOpenBal').value) || 0,
        balanceType: document.getElementById('accBalType').value,
        remarks: document.getElementById('accRemarks').value.trim()
      };

      if (existing) {
        const idx = d.accounts.findIndex(a => a.id === acc.id);
        d.accounts[idx] = updated;
        window.ERP.UI.toast('Account updated successfully.', 'success');
      } else {
        d.accounts.push(updated);
        window.ERP.UI.toast('New account created successfully.', 'success');
      }
      window.ERP.App.saveState();
      window.ERP.Nav.navigate('accounts/list');
    });
  }

  function renderDetails(container, id) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const acc = d.accounts.find(a => a.id === id) || d.accounts[0];
    if (!acc) return;
    const led = C.getAccountLedgerEntries(d, acc.id);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-person-badge text-primary"></i> ${acc.name}</h1>
          <p class="page-subtitle">${acc.code} &bull; <span class="badge badge-soft-primary">${acc.group}</span></p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-primary" onclick="ERP.Nav.navigate('accounts/ledger/${acc.id}')"><i class="bi bi-journal-text me-1"></i>Full Ledger</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('accounts/edit/${acc.id}')"><i class="bi bi-pencil me-1"></i>Edit</button>
          <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('accounts/list')">Back</button>
        </div>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-md-6">
          <div class="erp-card h-100">
            <div class="erp-card-header"><h6 class="erp-card-title">Contact &amp; Tax Information</h6></div>
            <div class="erp-card-body small">
              <div class="row g-2">
                <div class="col-6"><span class="text-muted">Mobile:</span> <span class="fw-semibold">${acc.mobile || '-'}</span></div>
                <div class="col-6"><span class="text-muted">Email:</span> <span class="fw-semibold">${acc.email || '-'}</span></div>
                <div class="col-12"><span class="text-muted">Address:</span> <span class="fw-semibold">${[acc.address, acc.city, acc.state, acc.pincode].filter(Boolean).join(', ') || '-'}</span></div>
                <div class="col-6"><span class="text-muted">GSTIN:</span> <span class="fw-semibold">${acc.gstin || '-'}</span></div>
                <div class="col-6"><span class="text-muted">PAN:</span> <span class="fw-semibold">${acc.pan || '-'}</span></div>
                <div class="col-12"><span class="text-muted">Bank:</span> <span class="fw-semibold">${acc.bankDetails || '-'}</span></div>
                <div class="col-12"><span class="text-muted">Remarks:</span> <span>${acc.remarks || '-'}</span></div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="erp-card h-100">
            <div class="erp-card-header"><h6 class="erp-card-title">Balance Summary</h6></div>
            <div class="erp-card-body">
              <div class="row g-2">
                <div class="col-6">
                  <div class="kpi-card">
                    <div class="kpi-label">Opening Balance</div>
                    <div class="kpi-value">${C.formatINR(led.opening)} ${led.openingType}</div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="kpi-card ${led.closingType === 'Dr' ? 'navy' : 'danger'}">
                    <div class="kpi-label">Closing Balance</div>
                    <div class="kpi-value">${C.formatINR(led.closing)} ${led.closingType}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header"><h6 class="erp-card-title">Transaction History</h6></div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr><th>Date</th><th>Voucher</th><th>Type</th><th>Particulars</th><th class="text-end">Debit (₹)</th><th class="text-end">Credit (₹)</th><th class="text-end">Balance</th></tr>
            </thead>
            <tbody>
              ${led.entries.length ? led.entries.map(e => `
                <tr>
                  <td class="tabular-nums">${e.date}</td>
                  <td class="fw-semibold">${e.ref}</td>
                  <td><span class="badge badge-soft-secondary">${e.type}</span></td>
                  <td>${e.particulars}</td>
                  <td class="text-end tabular-nums">${e.dr ? C.formatINR(e.dr) : '-'}</td>
                  <td class="text-end tabular-nums">${e.cr ? C.formatINR(e.cr) : '-'}</td>
                  <td class="text-end tabular-nums fw-semibold">${C.formatINR(e.balance)} ${e.balanceType}</td>
                </tr>
              `).join('') : `<tr><td colspan="7" class="text-center text-muted py-3">No transactions recorded yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderLedger(container, selectedId) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const accId = selectedId || d.accounts[0]?.id;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-journal-text text-primary"></i> Account Ledger</h1>
          <p class="page-subtitle">Party-wise debit, credit &amp; running balance statement</p>
        </div>
        <div class="d-flex gap-2">
          <select id="ledgerAccountSelect" class="form-select form-select-sm" style="width:260px;">
            ${d.accounts.map(a => `<option value="${a.id}" ${a.id === accId ? 'selected' : ''}>${a.name} (${a.group})</option>`).join('')}
          </select>
          <button class="btn btn-sm btn-outline-primary" id="btnPrintLedger"><i class="bi bi-printer me-1"></i>Print Ledger</button>
        </div>
      </div>

      <div id="ledgerContentArea"></div>
    `;

    function drawLedger(id) {
      const acc = d.accounts.find(a => a.id === id);
      const led = C.getAccountLedgerEntries(d, id);
      const totalDr = led.entries.reduce((s, e) => s + e.dr, 0);
      const totalCr = led.entries.reduce((s, e) => s + e.cr, 0);

      document.getElementById('ledgerContentArea').innerHTML = `
        <div class="erp-card">
          <div class="erp-card-header">
            <span class="fw-bold">${acc.name} <span class="badge badge-soft-secondary ms-1">${acc.group}</span></span>
            <span class="small">Opening: <strong>${C.formatINR(led.opening)} ${led.openingType}</strong> &nbsp;|&nbsp; Closing: <strong class="text-primary">${C.formatINR(led.closing)} ${led.closingType}</strong></span>
          </div>
          <div class="table-responsive">
            <table class="table table-sm erp-table">
              <thead>
                <tr><th>Date</th><th>Voucher Ref</th><th>Voucher Type</th><th>Particulars</th><th class="text-end">Debit (₹)</th><th class="text-end">Credit (₹)</th><th class="text-end">Running Balance</th></tr>
              </thead>
              <tbody>
                <tr class="table-light">
                  <td>-</td><td>OPENING</td><td>Opening</td><td>Opening Balance B/F</td>
                  <td class="text-end tabular-nums">${led.openingType === 'Dr' ? C.formatINR(led.opening) : '-'}</td>
                  <td class="text-end tabular-nums">${led.openingType === 'Cr' ? C.formatINR(led.opening) : '-'}</td>
                  <td class="text-end tabular-nums fw-bold">${C.formatINR(led.opening)} ${led.openingType}</td>
                </tr>
                ${led.entries.map(e => `
                  <tr>
                    <td class="tabular-nums">${e.date}</td>
                    <td class="fw-semibold">${e.ref}</td>
                    <td>${e.type}</td>
                    <td>${e.particulars}</td>
                    <td class="text-end tabular-nums">${e.dr ? C.formatINR(e.dr) : '-'}</td>
                    <td class="text-end tabular-nums">${e.cr ? C.formatINR(e.cr) : '-'}</td>
                    <td class="text-end tabular-nums fw-semibold">${C.formatINR(e.balance)} ${e.balanceType}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" class="text-end">Period Totals:</td>
                  <td class="text-end tabular-nums">${C.formatINR(totalDr)}</td>
                  <td class="text-end tabular-nums">${C.formatINR(totalCr)}</td>
                  <td class="text-end tabular-nums text-primary">${C.formatINR(led.closing)} ${led.closingType}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      `;
    }

    const sel = document.getElementById('ledgerAccountSelect');
    sel.addEventListener('change', () => drawLedger(sel.value));
    document.getElementById('btnPrintLedger').addEventListener('click', () => {
      const html = `<div class="print-sheet-a4"><h5 class="fw-bold mb-1">${d.company.name}</h5><div class="small text-muted mb-3">Account Ledger Statement</div>${document.getElementById('ledgerContentArea').innerHTML}</div>`;
      window.ERP.UI.openPrintPreview('Account Ledger Print', html);
    });
    drawLedger(accId);
  }

  function renderOpeningBalances(container) {
    const d = window.ERP.Data;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-sliders text-primary"></i> Opening Balances</h1>
          <p class="page-subtitle">Quickly adjust opening financial balances for FY ${d.meta.financialYear}</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('accounts/list')">Back to Accounts</button>
      </div>
      <div class="erp-card">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Code</th><th>Account Name</th><th>Group</th><th style="width:180px;">Opening Balance (₹)</th><th style="width:120px;">Dr / Cr</th></tr></thead>
            <tbody>
              ${d.accounts.map((a, idx) => `
                <tr>
                  <td>${a.code}</td>
                  <td class="fw-semibold">${a.name}</td>
                  <td><span class="badge badge-soft-secondary">${a.group}</span></td>
                  <td><input type="number" step="0.01" class="form-control form-control-sm op-bal-input" data-idx="${idx}" value="${a.openingBalance || 0}" /></td>
                  <td>
                    <select class="form-select form-select-sm op-type-input" data-idx="${idx}">
                      <option value="Dr" ${a.balanceType === 'Dr' ? 'selected' : ''}>Dr</option>
                      <option value="Cr" ${a.balanceType === 'Cr' ? 'selected' : ''}>Cr</option>
                    </select>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end">
          <button class="btn btn-sm btn-erp-primary" id="btnSaveOpeningBals"><i class="bi bi-check-lg me-1"></i>Save Opening Balances</button>
        </div>
      </div>
    `;

    document.getElementById('btnSaveOpeningBals').addEventListener('click', () => {
      document.querySelectorAll('.op-bal-input').forEach(inp => {
        const i = Number(inp.dataset.idx);
        d.accounts[i].openingBalance = Number(inp.value) || 0;
      });
      document.querySelectorAll('.op-type-input').forEach(sel => {
        const i = Number(sel.dataset.idx);
        d.accounts[i].balanceType = sel.value;
      });
      window.ERP.App.saveState();
      window.ERP.UI.toast('Opening balances updated!', 'success');
    });
  }

  function renderAccountGroups(container) {
    const d = window.ERP.Data;
    const groups = d.accountGroups || [];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-diagram-3 text-primary"></i> Account Group Master</h1>
          <p class="page-subtitle">Create &amp; manage Account Groups used across Party Master, Ledgers &amp; Financial Reports</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('accounts/list')"><i class="bi bi-arrow-left me-1"></i>Back to Accounts</button>
      </div>

      <div class="row g-3">
        <div class="col-lg-4">
          <form class="erp-card" id="agForm">
            <div class="erp-card-header"><h6 class="erp-card-title" id="agFormTitle">Add Account Group</h6></div>
            <div class="erp-card-body row g-2">
              <input type="hidden" id="agEditId" />
              <div class="col-8">
                <label class="form-label">Group Name <span class="req-star">*</span></label>
                <input type="text" class="form-control form-control-sm" id="agName" placeholder="e.g. Gold Scheme Member" required />
              </div>
              <div class="col-4">
                <label class="form-label">Code <span class="req-star">*</span></label>
                <input type="text" class="form-control form-control-sm text-uppercase" id="agCode" placeholder="GSM" required />
              </div>
              <div class="col-6">
                <label class="form-label">Accounting Nature</label>
                <select class="form-select form-select-sm" id="agNature">
                  <option value="Assets">Assets</option>
                  <option value="Liabilities">Liabilities</option>
                  <option value="Income">Income</option>
                  <option value="Expenses">Expenses</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label">Default Dr / Cr</label>
                <select class="form-select form-select-sm" id="agDrCr">
                  <option value="Dr">Debit (Dr)</option>
                  <option value="Cr">Credit (Cr)</option>
                </select>
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
              <button type="button" class="btn btn-sm btn-light border d-none" id="agCancelEdit">Cancel</button>
              <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Save Group</button>
            </div>
          </form>
        </div>

        <div class="col-lg-8">
          <div class="erp-card">
            <div class="erp-card-header">
              <h6 class="erp-card-title">All Account Groups (${groups.length})</h6>
            </div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead>
                  <tr><th>Code</th><th>Group Name</th><th>Nature</th><th>Default</th><th class="text-end">Accounts</th><th>Status</th><th class="text-end">Actions</th></tr>
                </thead>
                <tbody>
                  ${groups.map(g => {
                    const count = d.accounts.filter(a => a.group === g.name).length;
                    return `
                      <tr>
                        <td class="fw-semibold text-muted">${g.code}</td>
                        <td class="fw-semibold">${g.name}</td>
                        <td><span class="badge badge-soft-secondary">${g.nature}</span></td>
                        <td>${g.defaultDrCr}</td>
                        <td class="text-end tabular-nums">${count}</td>
                        <td><span class="badge badge-soft-${g.active ? 'success' : 'danger'}">${g.active ? 'Active' : 'Inactive'}</span></td>
                        <td class="text-end text-nowrap">
                          <button class="btn btn-sm btn-light border py-0 px-1" data-edit-ag="${g.id}" title="Edit"><i class="bi bi-pencil"></i></button>
                          <button class="btn btn-sm btn-light border py-0 px-1" data-tog-ag="${g.id}" title="Toggle Active"><i class="bi bi-toggle-${g.active ? 'on text-success' : 'off text-muted'}"></i></button>
                          ${!g.system ? `<button class="btn btn-sm btn-light border text-danger py-0 px-1" data-del-ag="${g.id}" title="Delete"><i class="bi bi-trash"></i></button>` : ''}
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('agForm').addEventListener('submit', e => {
      e.preventDefault();
      const editId = document.getElementById('agEditId').value;
      const name = document.getElementById('agName').value.trim();
      const code = document.getElementById('agCode').value.trim().toUpperCase();
      const dup = groups.find(g => g.name.toLowerCase() === name.toLowerCase() && g.id !== editId);
      if (dup) {
        window.ERP.UI.toast(`Account Group "${name}" already exists!`, 'danger');
        return;
      }
      const obj = {
        id: editId || ('AG-' + String(groups.length + 1).padStart(2, '0')),
        name,
        code,
        nature: document.getElementById('agNature').value,
        defaultDrCr: document.getElementById('agDrCr').value,
        system: false,
        active: true
      };
      if (editId) {
        const idx = groups.findIndex(g => g.id === editId);
        const oldName = groups[idx].name;
        obj.system = groups[idx].system;
        obj.active = groups[idx].active;
        groups[idx] = obj;
        d.accounts.forEach(a => { if (a.group === oldName) a.group = name; });
        window.ERP.UI.toast('Account Group updated!', 'success');
      } else {
        groups.push(obj);
        window.ERP.UI.toast('New Account Group created!', 'success');
      }
      window.ERP.App.saveState();
      renderAccountGroups(container);
    });

    container.querySelectorAll('[data-edit-ag]').forEach(b => b.addEventListener('click', () => {
      const g = groups.find(x => x.id === b.dataset.editAg);
      if (!g) return;
      document.getElementById('agFormTitle').textContent = 'Edit Account Group';
      document.getElementById('agEditId').value = g.id;
      document.getElementById('agName').value = g.name;
      document.getElementById('agCode').value = g.code;
      document.getElementById('agNature').value = g.nature;
      document.getElementById('agDrCr').value = g.defaultDrCr;
      document.getElementById('agCancelEdit').classList.remove('d-none');
    }));

    document.getElementById('agCancelEdit').addEventListener('click', () => renderAccountGroups(container));

    container.querySelectorAll('[data-tog-ag]').forEach(b => b.addEventListener('click', () => {
      const g = groups.find(x => x.id === b.dataset.togAg);
      if (g) {
        g.active = !g.active;
        window.ERP.App.saveState();
        renderAccountGroups(container);
      }
    }));

    container.querySelectorAll('[data-del-ag]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.delAg;
      window.ERP.UI.confirm('Delete Group', 'Delete this custom Account Group?', () => {
        d.accountGroups = groups.filter(x => x.id !== id);
        window.ERP.App.saveState();
        window.ERP.UI.toast('Account Group deleted.', 'success');
        renderAccountGroups(container);
      });
    }));
  }

  window.ERP.Modules.accounts = { render };
})();
