/**
 * SwarnaERP - Other Vouchers Module (Returns, Journal, Contra, Repairs, Orders, Transfers)
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  const VOUCHER_TYPES = [
    'Sales Return', 'Purchase Return', 'Journal Voucher', 'Contra Voucher',
    'Repair Issue', 'Repair Receive', 'Customer Order', 'Order Delivery',
    'Stock Transfer', 'Opening Stock'
  ];

  function render(container, sub, preFilterType) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;

    let defaultType = preFilterType || 'Journal Voucher';
    if (sub === 'repair') defaultType = 'Repair Issue';
    if (sub === 'orders') defaultType = 'Customer Order';
    if (sub === 'transfer') defaultType = 'Stock Transfer';

    const nextVNo = 'VCH-' + String(d.otherVouchers.length + 101);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-journal-text text-primary"></i> Vouchers &amp; Operations</h1>
          <p class="page-subtitle">Sales/Purchase Returns, Journal, Contra, Repairs, Customer Orders, Stock Transfer &amp; Opening Stock</p>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-lg-4">
          <form class="erp-card" id="otherVoucherForm">
            <div class="erp-card-header"><h6 class="erp-card-title">Create / Post Voucher</h6></div>
            <div class="erp-card-body">
              <div class="mb-2">
                <label class="form-label">Voucher Type</label>
                <select class="form-select form-select-sm" id="ovType">
                  ${VOUCHER_TYPES.map(t => `<option value="${t}" ${t === defaultType ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6"><label class="form-label">Voucher No</label><input type="text" class="form-control form-control-sm fw-bold" id="ovNo" value="${nextVNo}" required /></div>
                <div class="col-6"><label class="form-label">Date</label><input type="date" class="form-control form-control-sm" id="ovDate" value="${window.ERP.Store.getTodayISO()}" required /></div>
              </div>
              <div class="mb-2">
                <label class="form-label">Account / Party</label>
                <select class="form-select form-select-sm" id="ovAccount">
                  ${d.accounts.map(a => `<option value="${a.id}">${a.name} (${a.group})</option>`).join('')}
                </select>
              </div>
              <div class="mb-2">
                <label class="form-label">Item / Particulars</label>
                <input type="text" class="form-control form-control-sm" id="ovItem" placeholder="e.g. 22K Gold Ring Repair / Order" required />
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6"><label class="form-label">Weight (g)</label><input type="number" step="0.001" class="form-control form-control-sm" id="ovWeight" value="0.000" /></div>
                <div class="col-6"><label class="form-label">Amount (₹)</label><input type="number" step="0.01" class="form-control form-control-sm" id="ovAmount" value="0" /></div>
              </div>
              <div class="mb-0">
                <label class="form-label">Remarks</label>
                <input type="text" class="form-control form-control-sm" id="ovRemarks" />
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
              <button type="button" class="btn btn-sm btn-outline-secondary" id="btnOvDraft">Save Draft</button>
              <button type="submit" class="btn btn-sm btn-erp-primary">Post Voucher</button>
            </div>
          </form>
        </div>

        <div class="col-lg-8">
          <div class="erp-card">
            <div class="erp-card-header flex-wrap gap-2">
              <h6 class="erp-card-title">Voucher Register</h6>
              <select id="ovFilterType" class="form-select form-select-sm" style="width:200px;">
                <option value="">All Voucher Types</option>
                ${VOUCHER_TYPES.map(t => `<option value="${t}" ${preFilterType === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>No</th><th>Date</th><th>Type</th><th>Party / Account</th><th>Item / Details</th><th class="text-end">Wt (g)</th><th class="text-end">Amount</th><th>Status</th><th></th></tr></thead>
                <tbody id="ovTableBody"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    function draw() {
      const f = document.getElementById('ovFilterType').value;
      const list = d.otherVouchers.filter(v => !f || v.type === f);
      document.getElementById('ovTableBody').innerHTML = list.map(v => `
        <tr>
          <td class="fw-bold text-primary">${v.id}</td>
          <td class="tabular-nums">${v.date}</td>
          <td><span class="badge badge-soft-secondary">${v.type}</span></td>
          <td class="fw-semibold">${v.accountName}</td>
          <td class="small">${v.item}</td>
          <td class="text-end tabular-nums">${Number(v.weightGrams || 0).toFixed(3)}</td>
          <td class="text-end tabular-nums fw-bold">${C.formatINR(v.amount || 0)}</td>
          <td><span class="badge badge-soft-${v.status === 'Posted' ? 'success' : 'warning'}">${v.status}</span></td>
          <td class="text-end"><button class="btn btn-sm btn-light border py-0 px-1" data-print-ov="${v.id}"><i class="bi bi-printer"></i></button></td>
        </tr>
      `).join('');

      document.querySelectorAll('[data-print-ov]').forEach(b => b.addEventListener('click', () => {
        const v = d.otherVouchers.find(x => x.id === b.dataset.printOv);
        if (!v) return;
        window.ERP.UI.openPrintPreview(`${v.type} - ${v.id}`, `
          <div class="print-sheet-a4">
            <h5 class="fw-bold text-primary">${d.company.name}</h5>
            <div class="border-bottom pb-2 mb-3 d-flex justify-content-between">
              <strong>${v.type.toUpperCase()} : ${v.id}</strong><span>Date: ${v.date}</span>
            </div>
            <table class="table table-sm table-bordered">
              <tr><th>Account / Party</th><td>${v.accountName}</td></tr>
              <tr><th>Item / Particulars</th><td>${v.item}</td></tr>
              <tr><th>Weight (g)</th><td>${Number(v.weightGrams || 0).toFixed(3)} g</td></tr>
              <tr><th>Amount</th><td class="fw-bold">${C.formatINR(v.amount || 0)}</td></tr>
              <tr><th>Remarks</th><td>${v.remarks || '-'}</td></tr>
            </table>
          </div>
        `);
      }));
    }

    function saveVoucher(status) {
      const acc = d.accounts.find(a => a.id === document.getElementById('ovAccount').value);
      const id = document.getElementById('ovNo').value.trim();
      d.otherVouchers.unshift({
        id,
        type: document.getElementById('ovType').value,
        date: document.getElementById('ovDate').value,
        accountId: acc.id,
        accountName: acc.name,
        item: document.getElementById('ovItem').value.trim() || 'Voucher Entry',
        weightGrams: Number(document.getElementById('ovWeight').value) || 0,
        amount: Number(document.getElementById('ovAmount').value) || 0,
        status,
        remarks: document.getElementById('ovRemarks').value.trim()
      });
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Voucher ${id} (${status}) saved!`, 'success');
      render(container, sub, preFilterType);
    }

    document.getElementById('ovFilterType').addEventListener('change', draw);
    document.getElementById('btnOvDraft').addEventListener('click', () => saveVoucher('Draft'));
    document.getElementById('otherVoucherForm').addEventListener('submit', e => { e.preventDefault(); saveVoucher('Posted'); });
    draw();
  }

  window.ERP.Modules.vouchers = { render };
})();
