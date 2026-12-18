/**
 * SwarnaERP - Comprehensive Reports Center (16 Reports)
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  const REPORT_LIST = [
    { id: 'daily-sales', name: 'Daily Sales Report', cat: 'Sales' },
    { id: 'monthly-sales', name: 'Monthly Sales Report', cat: 'Sales' },
    { id: 'purchase', name: 'Purchase Report', cat: 'Purchase' },
    { id: 'sales-return', name: 'Sales Return Report', cat: 'Sales' },
    { id: 'stock', name: 'Stock Report', cat: 'Inventory' },
    { id: 'tag-stock', name: 'Tag-wise Stock Report', cat: 'Inventory' },
    { id: 'gold-purity', name: 'Gold Purity Report', cat: 'Inventory' },
    { id: 'metal-valuation', name: 'Metal-wise Stock Valuation', cat: 'Inventory' },
    { id: 'cust-out', name: 'Customer Outstanding', cat: 'Outstanding' },
    { id: 'supp-out', name: 'Supplier Outstanding', cat: 'Outstanding' },
    { id: 'kar-out', name: 'Karigar Outstanding', cat: 'Outstanding' },
    { id: 'fine-metal', name: 'Fine Metal Report', cat: 'Karigar' },
    { id: 'labour', name: 'Labour Charges Report', cat: 'Karigar' },
    { id: 'gst', name: 'GST Report (GSTR-1 Summary)', cat: 'Tax' },
    { id: 'pnl', name: 'Profit & Loss Report', cat: 'Finance' },
    { id: 'day-closing', name: 'Day Closing Report', cat: 'Finance' }
  ];

  function render(container) {
    let activeReport = 'daily-sales';

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-bar-chart-line text-primary"></i> Reports Center</h1>
          <p class="page-subtitle">Filterable business, stock, GST, karigar &amp; day-closing reports</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-success" id="btnExportCsv"><i class="bi bi-file-earmark-spreadsheet me-1"></i>Export CSV</button>
          <button class="btn btn-sm btn-erp-primary" id="btnPrintReport"><i class="bi bi-printer me-1"></i>Print Preview</button>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-lg-3">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Select Report</h6></div>
            <div class="list-group list-group-flush small" id="reportMenuList">
              ${REPORT_LIST.map(r => `
                <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center ${r.id === activeReport ? 'active' : ''}" data-rep="${r.id}">
                  <span>${r.name}</span>
                  <span class="badge ${r.id === activeReport ? 'bg-light text-primary' : 'badge-soft-secondary'}" style="font-size:10px;">${r.cat}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="col-lg-9">
          <div class="erp-card mb-3">
            <div class="erp-card-body py-2">
              <div class="row g-2 align-items-end">
                <div class="col-md-3">
                  <label class="form-label">From Date</label>
                  <input type="date" id="repFrom" class="form-control form-control-sm" value="${window.ERP.Store.daysAgoISO(30)}" />
                </div>
                <div class="col-md-3">
                  <label class="form-label">To Date</label>
                  <input type="date" id="repTo" class="form-control form-control-sm" value="${window.ERP.Store.getTodayISO()}" />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Metal Filter</label>
                  <select id="repMetal" class="form-select form-select-sm">
                    <option value="">All Metals</option>
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <button class="btn btn-sm btn-erp-secondary w-100" id="btnApplyRepFilter"><i class="bi bi-funnel me-1"></i>Apply Filters</button>
                </div>
              </div>
            </div>
          </div>

          <div class="erp-card" id="reportOutputCard"></div>
        </div>
      </div>
    `;

    function drawReport() {
      const d = window.ERP.Data;
      const C = window.ERP.Calc;
      const repMeta = REPORT_LIST.find(r => r.id === activeReport);
      const from = document.getElementById('repFrom').value;
      const to = document.getElementById('repTo').value;
      const metal = document.getElementById('repMetal').value;
      const out = document.getElementById('reportOutputCard');

      let html = '';

      if (activeReport === 'daily-sales' || activeReport === 'monthly-sales') {
        const list = d.sales.filter(s => (!from || s.date >= from) && (!to || s.date <= to));
        const tot = list.reduce((s, x) => s + Number(x.grandTotal || 0), 0);
        html = `
          <div class="table-responsive"><table class="table table-sm erp-table">
            <thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Payment</th><th class="text-end">Net Wt (g)</th><th class="text-end">Grand Total</th></tr></thead>
            <tbody>
              ${list.map(s => `<tr><td class="fw-bold">${s.id}</td><td>${s.date}</td><td>${s.customerName}</td><td>${s.paymentMode}</td><td class="text-end">${s.items.reduce((a, i) => a + i.netWeight, 0).toFixed(3)}</td><td class="text-end fw-bold">${C.formatINR(s.grandTotal)}</td></tr>`).join('')}
            </tbody>
            <tfoot><tr><td colspan="5" class="text-end">Total Sales:</td><td class="text-end text-primary">${C.formatINR(tot)}</td></tr></tfoot>
          </table></div>`;
      } else if (activeReport === 'purchase') {
        const list = d.purchases.filter(p => (!from || p.date >= from) && (!to || p.date <= to));
        const tot = list.reduce((s, x) => s + Number(x.grandTotal || 0), 0);
        html = `
          <div class="table-responsive"><table class="table table-sm erp-table">
            <thead><tr><th>Voucher</th><th>Date</th><th>Supplier</th><th>Settlement</th><th class="text-end">Total</th></tr></thead>
            <tbody>${list.map(p => `<tr><td class="fw-bold">${p.id}</td><td>${p.date}</td><td>${p.supplierName}</td><td>${p.settlementMode}</td><td class="text-end fw-bold">${C.formatINR(p.grandTotal)}</td></tr>`).join('')}</tbody>
            <tfoot><tr><td colspan="4" class="text-end">Total Purchase:</td><td class="text-end text-primary">${C.formatINR(tot)}</td></tr></tfoot>
          </table></div>`;
      } else if (activeReport === 'sales-return') {
        const list = d.otherVouchers.filter(v => v.type === 'Sales Return');
        html = `<table class="table table-sm erp-table"><thead><tr><th>No</th><th>Date</th><th>Customer</th><th>Item</th><th class="text-end">Wt (g)</th><th class="text-end">Amount</th></tr></thead><tbody>${list.map(v => `<tr><td>${v.id}</td><td>${v.date}</td><td>${v.accountName}</td><td>${v.item}</td><td class="text-end">${v.weightGrams.toFixed(3)}</td><td class="text-end fw-bold">${C.formatINR(v.amount)}</td></tr>`).join('')}</tbody></table>`;
      } else if (activeReport === 'stock' || activeReport === 'tag-stock') {
        const tags = d.tags.filter(t => t.status === 'In Stock' && (!metal || t.metal === metal));
        html = `<table class="table table-sm erp-table"><thead><tr><th>Tag</th><th>Item</th><th>Metal</th><th>Purity</th><th class="text-end">Gross (g)</th><th class="text-end">Net (g)</th><th class="text-end">MRP</th></tr></thead><tbody>${tags.map(t => `<tr><td class="fw-bold">${t.id}</td><td>${t.itemName}</td><td>${t.metal}</td><td>${t.purity}</td><td class="text-end">${t.grossWeight.toFixed(3)}</td><td class="text-end fw-bold">${t.netWeight.toFixed(3)}</td><td class="text-end">${C.formatINR(t.mrp, 0)}</td></tr>`).join('')}</tbody></table>`;
      } else if (activeReport === 'gold-purity' || activeReport === 'metal-valuation') {
        const tags = d.tags.filter(t => t.status === 'In Stock' && (!metal || t.metal === metal));
        const grp = {};
        tags.forEach(t => {
          const k = `${t.metal} - ${t.purity}`;
          if (!grp[k]) grp[k] = { pcs: 0, net: 0, val: 0 };
          grp[k].pcs += 1;
          grp[k].net += t.netWeight;
          grp[k].val += t.netWeight * C.getRateForPurity(d, t.metal, t.purity);
        });
        html = `<table class="table table-sm erp-table"><thead><tr><th>Metal &amp; Purity</th><th class="text-end">Tags</th><th class="text-end">Net Weight (g)</th><th class="text-end">Metal Valuation</th></tr></thead><tbody>${Object.entries(grp).map(([k, v]) => `<tr><td class="fw-semibold">${k}</td><td class="text-end">${v.pcs}</td><td class="text-end fw-bold">${v.net.toFixed(3)} g</td><td class="text-end fw-bold">${C.formatINR(v.val)}</td></tr>`).join('')}</tbody></table>`;
      } else if (activeReport === 'cust-out' || activeReport === 'supp-out' || activeReport === 'kar-out') {
        const g = activeReport === 'cust-out' ? 'Customer' : activeReport === 'supp-out' ? 'Supplier' : 'Karigar';
        const accs = d.accounts.filter(a => a.group === g);
        html = `<table class="table table-sm erp-table"><thead><tr><th>Account</th><th>Mobile</th><th class="text-end">Closing Balance</th></tr></thead><tbody>${accs.map(a => { const l = C.getAccountLedgerEntries(d, a.id); return `<tr><td class="fw-semibold">${a.name}</td><td>${a.mobile || '-'}</td><td class="text-end fw-bold">${C.formatINR(l.closing)} ${l.closingType}</td></tr>`; }).join('')}</tbody></table>`;
      } else if (activeReport === 'fine-metal' || activeReport === 'labour') {
        html = `<table class="table table-sm erp-table"><thead><tr><th>Voucher</th><th>Date</th><th>Karigar</th><th>Item</th><th class="text-end">Net (g)</th><th class="text-end">Fine Metal (g)</th><th class="text-end">Labour ₹</th></tr></thead><tbody>${d.karigarReceives.map(r => `<tr><td class="fw-bold">${r.id}</td><td>${r.date}</td><td>${r.karigarName}</td><td>${r.item}</td><td class="text-end">${r.netWeight.toFixed(3)}</td><td class="text-end fw-bold text-warning">${r.fineMetal.toFixed(3)}</td><td class="text-end fw-bold">${C.formatINR(r.labourAmount)}</td></tr>`).join('')}</tbody></table>`;
      } else if (activeReport === 'gst') {
        let totTaxable = 0, totGst = 0;
        const rows = d.sales.map(s => {
          const gst = s.items.reduce((sum, i) => sum + i.gstAmount, 0);
          const tax = s.grandTotal - gst;
          totTaxable += tax; totGst += gst;
          return `<tr><td class="fw-bold">${s.id}</td><td>${s.date}</td><td>${s.customerName}</td><td>${s.gstin || 'B2C Unregistered'}</td><td class="text-end">${C.formatINR(tax)}</td><td class="text-end">${C.formatINR(gst / 2)}</td><td class="text-end">${C.formatINR(gst / 2)}</td><td class="text-end fw-bold">${C.formatINR(s.grandTotal)}</td></tr>`;
        }).join('');
        html = `<table class="table table-sm erp-table"><thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>GSTIN</th><th class="text-end">Taxable</th><th class="text-end">CGST 1.5%</th><th class="text-end">SGST 1.5%</th><th class="text-end">Total</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="4" class="text-end">Totals:</td><td class="text-end">${C.formatINR(totTaxable)}</td><td class="text-end">${C.formatINR(totGst / 2)}</td><td class="text-end">${C.formatINR(totGst / 2)}</td><td class="text-end text-primary">${C.formatINR(totTaxable + totGst)}</td></tr></tfoot></table>`;
      } else {
        // P&L or Day Closing
        const today = window.ERP.Store.getTodayISO();
        const todaySales = d.sales.filter(s => s.date === today).reduce((sum, s) => sum + s.grandTotal, 0);
        const todayRcpts = d.receipts.filter(r => r.date === today).reduce((sum, r) => sum + r.totalAmount, 0);
        const todayPays = d.payments.filter(p => p.date === today).reduce((sum, p) => sum + p.totalAmount, 0);
        html = `<table class="table table-sm erp-table"><tbody>
          <tr><td>Report Date</td><td class="text-end fw-bold">${today}</td></tr>
          <tr><td>Total Sales</td><td class="text-end fw-bold text-success">${C.formatINR(todaySales)}</td></tr>
          <tr><td>Total Receipts</td><td class="text-end fw-bold text-primary">${C.formatINR(todayRcpts)}</td></tr>
          <tr><td>Total Payments</td><td class="text-end fw-bold text-danger">${C.formatINR(todayPays)}</td></tr>
        </tbody></table>`;
      }

      out.innerHTML = `<div class="erp-card-header"><h6 class="erp-card-title">${repMeta.name}</h6><span class="small text-muted">${from} to ${to}</span></div>${html}`;
    }

    document.getElementById('reportMenuList').querySelectorAll('[data-rep]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeReport = btn.dataset.rep;
        document.getElementById('reportMenuList').querySelectorAll('[data-rep]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        drawReport();
      });
    });

    document.getElementById('btnApplyRepFilter').addEventListener('click', drawReport);
    document.getElementById('btnExportCsv').addEventListener('click', () => {
      window.ERP.UI.toast(`Exported ${activeReport}.csv (simulation)`, 'success');
    });
    document.getElementById('btnPrintReport').addEventListener('click', () => {
      window.ERP.UI.openPrintPreview('Report Print Preview', `<div class="print-sheet-a4">${document.getElementById('reportOutputCard').innerHTML}</div>`);
    });

    drawReport();
  }

  window.ERP.Modules.reports = { render };
})();
