/**
 * SwarnaERP - Receipt & Payment Management Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  const MODES = ['Cash', 'Bank', 'UPI', 'Cheque', 'Card', 'Fine Metal', 'Adjustment'];

  function render(container, sub) {
    const isPayment = sub === 'payments';
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const list = isPayment ? d.payments : d.receipts;
    const title = isPayment ? 'Payment Vouchers (Supplier / Karigar / Expense)' : 'Receipt Vouchers (Customer / Advance)';
    const types = isPayment ? ['Supplier Payment', 'Karigar Payment', 'Expense Payment'] : ['Receipt', 'Customer Advance', 'Other Income'];
    const seriesMod = isPayment ? 'Payment Voucher' : 'Receipt Voucher';
    const series = d.settings.voucherSeries.find(v => v.module === seriesMod) || { prefix: isPayment ? 'PAY-' : 'RCP-', nextNumber: list.length + 1, padding: 3 };
    const nextNo = series.prefix + String(series.nextNumber).padStart(series.padding, '0');

    let entries = [{ mode: 'Cash', amount: 0, ref: '' }];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-cash-coin text-primary"></i> ${title}</h1>
          <p class="page-subtitle">Multi-mode receipt and payment entry with Cash, Bank, UPI, Cheque &amp; Fine Metal</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm ${!isPayment ? 'btn-erp-primary' : 'btn-outline-secondary'}" onclick="ERP.Nav.navigate('receipts/receipts')">Receipts</button>
          <button class="btn btn-sm ${isPayment ? 'btn-erp-primary' : 'btn-outline-secondary'}" onclick="ERP.Nav.navigate('receipts/payments')">Payments</button>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-lg-5">
          <form class="erp-card" id="rpForm">
            <div class="erp-card-header"><h6 class="erp-card-title">New ${isPayment ? 'Payment' : 'Receipt'} Voucher</h6></div>
            <div class="erp-card-body">
              <div class="row g-2 mb-2">
                <div class="col-6"><label class="form-label">Voucher No</label><input type="text" class="form-control form-control-sm fw-bold" id="rpNo" value="${nextNo}" required /></div>
                <div class="col-6"><label class="form-label">Date</label><input type="date" class="form-control form-control-sm" id="rpDate" value="${window.ERP.Store.getTodayISO()}" required /></div>
                <div class="col-6">
                  <label class="form-label">Voucher Type</label>
                  <select class="form-select form-select-sm" id="rpType">${types.map(t => `<option value="${t}">${t}</option>`).join('')}</select>
                </div>
                <div class="col-6">
                  <label class="form-label">Party / Account</label>
                  <select class="form-select form-select-sm" id="rpAccount">
                    ${d.accounts.map(a => `<option value="${a.id}">${a.name} (${a.group})</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="small fw-bold">Payment Entries</span>
                <button type="button" class="btn btn-sm btn-outline-primary py-0" id="btnAddRpEntry">+ Add Mode</button>
              </div>
              <div id="rpEntriesBox"></div>

              <div class="mt-2">
                <label class="form-label">Remarks</label>
                <input type="text" class="form-control form-control-sm" id="rpRemarks" placeholder="Reference / narration..." />
              </div>
              <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                <span class="fw-bold">Total Amount:</span>
                <span class="fs-5 fw-bold text-primary" id="rpTotal">₹0.00</span>
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end">
              <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Post Voucher</button>
            </div>
          </form>
        </div>

        <div class="col-lg-7">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">${isPayment ? 'Payment' : 'Receipt'} List</h6></div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>Voucher</th><th>Date</th><th>Party</th><th>Type</th><th>Modes</th><th class="text-end">Amount</th><th></th></tr></thead>
                <tbody>
                  ${list.map(item => `
                    <tr>
                      <td class="fw-bold text-primary">${item.id}</td>
                      <td class="tabular-nums">${item.date}</td>
                      <td class="fw-semibold">${item.accountName}</td>
                      <td><span class="badge badge-soft-secondary">${item.voucherType}</span></td>
                      <td class="small">${(item.entries || []).map(e => e.mode).join(', ')}</td>
                      <td class="text-end tabular-nums fw-bold">${C.formatINR(item.totalAmount)}</td>
                      <td class="text-end">
                        <button class="btn btn-sm btn-light border py-0 px-1" data-print-rp="${item.id}"><i class="bi bi-printer"></i></button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    function renderEntries() {
      const box = document.getElementById('rpEntriesBox');
      box.innerHTML = entries.map((e, i) => `
        <div class="row g-1 mb-1 align-items-center">
          <div class="col-4">
            <select class="form-select form-select-sm rp-mode" data-idx="${i}">
              ${MODES.map(m => `<option value="${m}" ${e.mode === m ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div class="col-4">
            <input type="number" step="0.01" class="form-control form-control-sm text-end rp-amt" data-idx="${i}" value="${e.amount}" placeholder="Amount" />
          </div>
          <div class="col-3">
            <input type="text" class="form-control form-control-sm rp-ref" data-idx="${i}" value="${e.ref}" placeholder="Ref No" />
          </div>
          <div class="col-1 text-end">
            ${entries.length > 1 ? `<button type="button" class="btn btn-sm btn-link text-danger p-0" data-rm="${i}"><i class="bi bi-x"></i></button>` : ''}
          </div>
        </div>
      `).join('');

      const sum = entries.reduce((s, e) => s + Number(e.amount || 0), 0);
      document.getElementById('rpTotal').textContent = C.formatINR(sum);

      box.querySelectorAll('.rp-mode').forEach(el => el.addEventListener('change', () => { entries[el.dataset.idx].mode = el.value; }));
      box.querySelectorAll('.rp-amt').forEach(el => el.addEventListener('input', () => {
        entries[el.dataset.idx].amount = Number(el.value) || 0;
        document.getElementById('rpTotal').textContent = C.formatINR(entries.reduce((s, e) => s + Number(e.amount || 0), 0));
      }));
      box.querySelectorAll('.rp-ref').forEach(el => el.addEventListener('input', () => { entries[el.dataset.idx].ref = el.value; }));
      box.querySelectorAll('[data-rm]').forEach(el => el.addEventListener('click', () => { entries.splice(Number(el.dataset.rm), 1); renderEntries(); }));
    }

    document.getElementById('btnAddRpEntry').addEventListener('click', () => { entries.push({ mode: 'UPI', amount: 0, ref: '' }); renderEntries(); });

    document.getElementById('rpForm').addEventListener('submit', e => {
      e.preventDefault();
      const totalAmount = entries.reduce((s, en) => s + Number(en.amount || 0), 0);
      if (totalAmount <= 0) {
        window.ERP.UI.toast('Enter a valid amount greater than 0.', 'warning');
        return;
      }
      const acc = d.accounts.find(a => a.id === document.getElementById('rpAccount').value);
      const id = document.getElementById('rpNo').value.trim();
      list.unshift({
        id,
        date: document.getElementById('rpDate').value,
        accountId: acc.id,
        accountName: acc.name,
        voucherType: document.getElementById('rpType').value,
        entries: JSON.parse(JSON.stringify(entries)),
        totalAmount,
        remarks: document.getElementById('rpRemarks').value.trim()
      });
      series.nextNumber += 1;
      window.ERP.App.saveState();
      window.ERP.UI.toast(`${isPayment ? 'Payment' : 'Receipt'} ${id} posted!`, 'success');
      render(container, sub);
    });

    container.querySelectorAll('[data-print-rp]').forEach(b => b.addEventListener('click', () => {
      const item = list.find(x => x.id === b.dataset.printRp);
      if (!item) return;
      const html = `
        <div class="print-sheet-a4">
          <h5 class="fw-bold text-primary">${d.company.name}</h5>
          <div class="border-bottom pb-2 mb-3 d-flex justify-content-between">
            <strong>${item.voucherType.toUpperCase()} VOUCHER: ${item.id}</strong>
            <span>Date: ${item.date}</span>
          </div>
          <p><strong>Party:</strong> ${item.accountName}</p>
          <table class="table table-sm table-bordered">
            <thead><tr><th>Mode</th><th>Reference</th><th class="text-end">Amount</th></tr></thead>
            <tbody>${item.entries.map(e => `<tr><td>${e.mode}</td><td>${e.ref || '-'}</td><td class="text-end">${C.formatINR(e.amount)}</td></tr>`).join('')}</tbody>
            <tfoot><tr><th colspan="2" class="text-end">Total</th><th class="text-end">${C.formatINR(item.totalAmount)}</th></tr></tfoot>
          </table>
          <p class="small"><strong>Remarks:</strong> ${item.remarks || '-'}</p>
        </div>
      `;
      window.ERP.UI.openPrintPreview(`Voucher - ${item.id}`, html);
    }));

    renderEntries();
  }

  window.ERP.Modules.receipts = { render };
})();
