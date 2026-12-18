/**
 * SwarnaERP - Accounting & Financial Statements Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub) {
    if (sub === 'cashbook') renderCashBankBook(container);
    else if (sub === 'trialbalance') renderTrialBalance(container);
    else if (sub === 'pnl') renderPnlBalanceSheet(container);
    else if (sub === 'outstanding') renderOutstanding(container);
    else renderDayBook(container);
  }

  function renderDayBook(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const allTxns = [
      ...d.sales.map(s => ({ date: s.date, ref: s.id, type: 'Sales', party: s.customerName, dr: s.grandTotal, cr: 0 })),
      ...d.purchases.map(p => ({ date: p.date, ref: p.id, type: 'Purchase', party: p.supplierName, dr: 0, cr: p.grandTotal })),
      ...d.receipts.map(r => ({ date: r.date, ref: r.id, type: 'Receipt', party: r.accountName, dr: r.totalAmount, cr: 0 })),
      ...d.payments.map(p => ({ date: p.date, ref: p.id, type: 'Payment', party: p.accountName, dr: 0, cr: p.totalAmount })),
      ...d.otherVouchers.map(v => ({ date: v.date, ref: v.id, type: v.type, party: v.accountName, dr: v.amount, cr: 0 }))
    ].sort((a, b) => b.date.localeCompare(a.date));

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-journal-bookmark text-primary"></i> Day Book</h1><p class="page-subtitle">Chronological register of all accounting vouchers</p></div>
        <button class="btn btn-sm btn-outline-primary" id="btnPrintDaybook"><i class="bi bi-printer me-1"></i>Print Day Book</button>
      </div>
      <div class="erp-card" id="daybookCard">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Date</th><th>Voucher</th><th>Type</th><th>Party / Account</th><th class="text-end">Debit / Inflow</th><th class="text-end">Credit / Outflow</th></tr></thead>
            <tbody>
              ${allTxns.map(t => `
                <tr>
                  <td class="tabular-nums">${t.date}</td><td class="fw-bold">${t.ref}</td>
                  <td><span class="badge badge-soft-secondary">${t.type}</span></td><td>${t.party}</td>
                  <td class="text-end tabular-nums text-success">${t.dr ? C.formatINR(t.dr) : '-'}</td>
                  <td class="text-end tabular-nums text-danger">${t.cr ? C.formatINR(t.cr) : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('btnPrintDaybook').addEventListener('click', () => {
      window.ERP.UI.openPrintPreview('Day Book', `<div class="print-sheet-a4"><h5 class="fw-bold">${d.company.name} - Day Book</h5>${document.getElementById('daybookCard').innerHTML}</div>`);
    });
  }

  function renderCashBankBook(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const cashAccs = d.accounts.filter(a => a.group === 'Cash' || a.group === 'Bank');

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-bank text-primary"></i> Cash Book &amp; Bank Book</h1></div>
      </div>
      <div class="row g-3">
        ${cashAccs.map(acc => {
          const led = C.getAccountLedgerEntries(d, acc.id);
          return `
            <div class="col-lg-6">
              <div class="erp-card h-100">
                <div class="erp-card-header">
                  <h6 class="erp-card-title">${acc.name} <span class="badge badge-soft-primary">${acc.group}</span></h6>
                  <span class="fw-bold text-primary">${C.formatINR(led.closing)} ${led.closingType}</span>
                </div>
                <div class="table-responsive">
                  <table class="table table-sm erp-table">
                    <thead><tr><th>Date</th><th>Ref</th><th>Particulars</th><th class="text-end">Dr</th><th class="text-end">Cr</th><th class="text-end">Bal</th></tr></thead>
                    <tbody>
                      ${led.entries.map(e => `
                        <tr>
                          <td class="tabular-nums">${e.date}</td><td class="fw-semibold">${e.ref}</td><td>${e.particulars}</td>
                          <td class="text-end tabular-nums">${e.dr ? C.formatINR(e.dr, 0) : '-'}</td>
                          <td class="text-end tabular-nums">${e.cr ? C.formatINR(e.cr, 0) : '-'}</td>
                          <td class="text-end tabular-nums fw-semibold">${C.formatINR(e.balance, 0)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderTrialBalance(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    let totDr = 0, totCr = 0;

    const rows = d.accounts.map(a => {
      const led = C.getAccountLedgerEntries(d, a.id);
      const dr = led.closingType === 'Dr' ? led.closing : 0;
      const cr = led.closingType === 'Cr' ? led.closing : 0;
      totDr += dr;
      totCr += cr;
      return { a, dr, cr };
    });

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-calculator text-primary"></i> Trial Balance</h1><p class="page-subtitle">As of ${window.ERP.Store.getTodayISO()}</p></div>
      </div>
      <div class="erp-card">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Code</th><th>Account Name</th><th>Group</th><th class="text-end">Debit (₹)</th><th class="text-end">Credit (₹)</th></tr></thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td>${r.a.code}</td>
                  <td class="fw-semibold"><a href="#accounts/ledger/${r.a.id}" class="text-decoration-none">${r.a.name}</a></td>
                  <td><span class="badge badge-soft-secondary">${r.a.group}</span></td>
                  <td class="text-end tabular-nums">${r.dr ? C.formatINR(r.dr) : '-'}</td>
                  <td class="text-end tabular-nums">${r.cr ? C.formatINR(r.cr) : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr><td colspan="3" class="text-end">Totals:</td><td class="text-end tabular-nums text-primary">${C.formatINR(totDr)}</td><td class="text-end tabular-nums text-danger">${C.formatINR(totCr)}</td></tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;
  }

  function renderPnlBalanceSheet(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const totalSales = d.sales.reduce((s, x) => s + Number(x.grandTotal || 0), 0);
    const totalPurchases = d.purchases.reduce((s, x) => s + Number(x.grandTotal || 0), 0);
    const closingStockVal = d.tags.filter(t => t.status === 'In Stock').reduce((s, t) => s + Number(t.mrp || 0), 0);
    const expenses = d.accounts.filter(a => a.group === 'Expense').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closing, 0);
    const netProfit = C.round2((totalSales + closingStockVal * 0.15) - (totalPurchases * 0.25 + expenses));

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-pie-chart text-primary"></i> Profit &amp; Loss &amp; Balance Sheet</h1></div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Trading &amp; Profit &amp; Loss Statement</h6></div>
            <table class="table table-sm erp-table">
              <tbody>
                <tr><td>Total Retail Sales (Gross)</td><td class="text-end tabular-nums fw-bold text-success">${C.formatINR(totalSales)}</td></tr>
                <tr><td>Total Bullion &amp; Ornament Purchases</td><td class="text-end tabular-nums text-danger">${C.formatINR(totalPurchases)}</td></tr>
                <tr><td>Closing Stock Valuation (In-Stock Tags)</td><td class="text-end tabular-nums">${C.formatINR(closingStockVal)}</td></tr>
                <tr><td>Operating &amp; Labour Expenses</td><td class="text-end tabular-nums text-danger">${C.formatINR(expenses)}</td></tr>
                <tr class="table-primary fw-bold"><td>Estimated Net Profit</td><td class="text-end tabular-nums">${C.formatINR(Math.max(0, netProfit))}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Balance Sheet Summary</h6></div>
            <table class="table table-sm erp-table">
              <tbody>
                <tr><th colspan="2" class="bg-light">Assets</th></tr>
                <tr><td>Closing Jewellery Inventory</td><td class="text-end tabular-nums">${C.formatINR(closingStockVal)}</td></tr>
                <tr><td>Cash &amp; Bank Balances</td><td class="text-end tabular-nums">${C.formatINR(d.accounts.filter(a => a.group === 'Cash' || a.group === 'Bank').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closing, 0))}</td></tr>
                <tr><td>Customer Receivables</td><td class="text-end tabular-nums">${C.formatINR(d.accounts.filter(a => a.group === 'Customer').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closing, 0))}</td></tr>
                <tr><th colspan="2" class="bg-light">Liabilities</th></tr>
                <tr><td>Supplier &amp; Wholesaler Payables</td><td class="text-end tabular-nums">${C.formatINR(d.accounts.filter(a => a.group === 'Supplier' || a.group === 'Wholesaler').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closing, 0))}</td></tr>
                <tr><td>Karigar Payables</td><td class="text-end tabular-nums">${C.formatINR(d.accounts.filter(a => a.group === 'Karigar').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closing, 0))}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderOutstanding(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const groups = ['Customer', 'Supplier', 'Wholesaler', 'Karigar'];

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-exclamation-circle text-primary"></i> Outstanding Reports</h1></div>
      </div>
      <div class="row g-3">
        ${groups.map(g => {
          const accs = d.accounts.filter(a => a.group === g);
          return `
            <div class="col-lg-6">
              <div class="erp-card">
                <div class="erp-card-header"><h6 class="erp-card-title">${g} Outstanding</h6></div>
                <table class="table table-sm erp-table">
                  <thead><tr><th>Party</th><th>Mobile</th><th class="text-end">Balance</th><th></th></tr></thead>
                  <tbody>
                    ${accs.map(a => {
                      const led = C.getAccountLedgerEntries(d, a.id);
                      return `
                        <tr>
                          <td class="fw-semibold">${a.name}</td>
                          <td class="tabular-nums">${a.mobile || '-'}</td>
                          <td class="text-end tabular-nums fw-bold ${led.closingType === 'Dr' ? 'text-primary' : 'text-danger'}">${C.formatINR(led.closing)} ${led.closingType}</td>
                          <td class="text-end"><button class="btn btn-sm btn-light border py-0 px-2" onclick="ERP.Nav.navigate('accounts/ledger/${a.id}')">Ledger</button></td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.ERP.Modules.accounting = { render };
})();
