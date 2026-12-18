/**
 * SwarnaERP - Inventory & Stock Management Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub) {
    if (sub === 'tagstock') renderTagAndKarigarStock(container);
    else if (sub === 'movement') renderMovement(container);
    else if (sub === 'valuation') renderValuation(container);
    else renderMetalItemStock(container);
  }

  function renderMetalItemStock(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;

    const itemRows = d.items.map(it => {
      const inStockTags = d.tags.filter(t => t.itemId === it.id && t.status === 'In Stock');
      const soldTags = d.tags.filter(t => t.itemId === it.id && t.status === 'Sold');
      const closing = inStockTags.reduce((s, t) => s + Number(t.netWeight || 0), 0);
      const salesWt = soldTags.reduce((s, t) => s + Number(t.netWeight || 0), 0);
      const opening = C.round3(closing + salesWt);
      return { it, pcs: inStockTags.length, opening, purchase: 0, sales: salesWt, issue: 0, receive: 0, ret: 0, closing };
    });

    const goldClosing = itemRows.filter(r => r.it.metal === 'Gold').reduce((s, r) => s + r.closing, 0);
    const silverClosing = itemRows.filter(r => r.it.metal === 'Silver').reduce((s, r) => s + r.closing, 0);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-boxes text-primary"></i> Gold, Silver &amp; Item-wise Stock</h1>
          <p class="page-subtitle">Opening, Purchase, Sales, Issue/Receive &amp; Closing Stock summary</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('inventory/tagstock')">Tag &amp; Karigar Stock</button>
          <button class="btn btn-sm btn-outline-primary" onclick="ERP.Nav.navigate('inventory/valuation')">Stock Valuation</button>
        </div>
      </div>

      <div class="row g-2 mb-3">
        <div class="col-md-4"><div class="kpi-card gold"><div class="kpi-label">Total Gold Stock</div><div class="kpi-value">${C.formatWeight(goldClosing)}</div></div></div>
        <div class="col-md-4"><div class="kpi-card silver"><div class="kpi-label">Total Silver Stock</div><div class="kpi-value">${C.formatWeight(silverClosing)}</div></div></div>
        <div class="col-md-4"><div class="kpi-card navy"><div class="kpi-label">In-Stock Tagged Pieces</div><div class="kpi-value">${d.tags.filter(t => t.status === 'In Stock').length} Pcs</div></div></div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header"><h6 class="erp-card-title">Item-wise Stock Ledger (Grams)</h6></div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Item Name</th><th>Metal</th><th>Purity</th><th class="text-end">In-Stock Pcs</th>
                <th class="text-end">Opening (g)</th><th class="text-end">Purchase (g)</th><th class="text-end">Sales (g)</th>
                <th class="text-end">Closing Stock (g)</th>
              </tr>
            </thead>
            <tbody>
              ${itemRows.map(r => `
                <tr>
                  <td class="fw-semibold">${r.it.name}</td>
                  <td><span class="badge badge-soft-${r.it.metal === 'Gold' ? 'warning' : 'secondary'}">${r.it.metal}</span></td>
                  <td>${r.it.purity}</td>
                  <td class="text-end tabular-nums">${r.pcs}</td>
                  <td class="text-end tabular-nums">${r.opening.toFixed(3)}</td>
                  <td class="text-end tabular-nums">${r.purchase.toFixed(3)}</td>
                  <td class="text-end tabular-nums text-danger">${r.sales.toFixed(3)}</td>
                  <td class="text-end tabular-nums fw-bold text-primary">${r.closing.toFixed(3)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderTagAndKarigarStock(container) {
    const d = window.ERP.Data;
    const inStock = d.tags.filter(t => t.status === 'In Stock');
    const pendingKarigar = d.karigarIssues.filter(k => k.status === 'Pending');

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-tags text-primary"></i> Tag-wise, Karigar &amp; Stone Stock</h1></div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('inventory/stock')">Back</button>
      </div>
      <div class="row g-3">
        <div class="col-lg-7">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Tag-wise Available Stock (${inStock.length})</h6></div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>Tag</th><th>Item</th><th>Purity</th><th class="text-end">Gross (g)</th><th class="text-end">Stone (g)</th><th class="text-end">Net (g)</th></tr></thead>
                <tbody>
                  ${inStock.map(t => `<tr><td class="fw-bold">${t.id}</td><td>${t.itemName}</td><td>${t.purity}</td><td class="text-end">${t.grossWeight.toFixed(3)}</td><td class="text-end">${t.stoneWeight.toFixed(3)}</td><td class="text-end fw-bold">${t.netWeight.toFixed(3)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="erp-card mb-3">
            <div class="erp-card-header"><h6 class="erp-card-title">Stock with Karigars</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Karigar</th><th>Item</th><th class="text-end">Fine (g)</th></tr></thead>
              <tbody>
                ${pendingKarigar.length ? pendingKarigar.map(k => `<tr><td>${k.karigarName}</td><td>${k.item}</td><td class="text-end fw-bold">${k.fineWeight.toFixed(3)}</td></tr>`).join('') : `<tr><td colspan="3" class="text-center text-muted py-2">No pending karigar stock</td></tr>`}
              </tbody>
            </table>
          </div>
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Stone Stock Summary</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Stone</th><th class="text-end">Tagged Wt (g)</th></tr></thead>
              <tbody>
                <tr><td>Kundan / Polki &amp; Beads</td><td class="text-end fw-bold">${inStock.reduce((s, t) => s + Number(t.stoneWeight || 0), 0).toFixed(3)} g</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderMovement(container) {
    const d = window.ERP.Data;
    const moves = [
      ...d.purchases.map(p => ({ date: p.date, ref: p.id, type: 'Purchase In', party: p.supplierName, wt: p.items.reduce((s, i) => s + i.netWeight, 0), dir: '+' })),
      ...d.sales.map(s => ({ date: s.date, ref: s.id, type: 'Sales Out', party: s.customerName, wt: s.items.reduce((sum, i) => sum + i.netWeight, 0), dir: '-' })),
      ...d.karigarIssues.map(k => ({ date: k.date, ref: k.id, type: 'Karigar Issue', party: k.karigarName, wt: k.fineWeight, dir: '-' })),
      ...d.karigarReceives.map(k => ({ date: k.date, ref: k.id, type: 'Karigar Receive', party: k.karigarName, wt: k.netWeight, dir: '+' }))
    ].sort((a, b) => b.date.localeCompare(a.date));

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-arrow-repeat text-primary"></i> Stock Movement Register</h1></div>
      </div>
      <div class="erp-card">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Date</th><th>Voucher</th><th>Movement Type</th><th>Party</th><th class="text-end">Weight (g)</th></tr></thead>
            <tbody>
              ${moves.map(m => `
                <tr>
                  <td class="tabular-nums">${m.date}</td><td class="fw-semibold">${m.ref}</td>
                  <td><span class="badge badge-soft-${m.dir === '+' ? 'success' : 'warning'}">${m.type}</span></td>
                  <td>${m.party}</td>
                  <td class="text-end tabular-nums fw-bold ${m.dir === '+' ? 'text-success' : 'text-danger'}">${m.dir}${Number(m.wt).toFixed(3)} g</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderValuation(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const inStock = d.tags.filter(t => t.status === 'In Stock');
    let totalVal = 0;

    const rows = inStock.map(t => {
      const rate = C.getRateForPurity(d, t.metal, t.purity);
      const metalVal = C.calcMetalAmount(t.netWeight, rate);
      const val = C.round2(metalVal + Number(t.stoneValue || 0) + Number(t.makingCharges || 0));
      totalVal += val;
      return { t, rate, metalVal, val };
    });

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-currency-rupee text-primary"></i> Stock Valuation (Live Market Rates)</h1></div>
      </div>
      <div class="erp-card">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Tag</th><th>Item</th><th>Purity</th><th class="text-end">Net Wt (g)</th><th class="text-end">Live Rate</th><th class="text-end">Metal Value</th><th class="text-end">Making+Stone</th><th class="text-end">Total Valuation</th></tr></thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td class="fw-bold">${r.t.id}</td><td>${r.t.itemName}</td><td>${r.t.purity}</td>
                  <td class="text-end tabular-nums">${r.t.netWeight.toFixed(3)}</td>
                  <td class="text-end tabular-nums">${C.formatINR(r.rate)}</td>
                  <td class="text-end tabular-nums">${C.formatINR(r.metalVal)}</td>
                  <td class="text-end tabular-nums">${C.formatINR(Number(r.t.makingCharges || 0) + Number(r.t.stoneValue || 0))}</td>
                  <td class="text-end tabular-nums fw-bold">${C.formatINR(r.val)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr><td colspan="7" class="text-end">Total Closing Stock Valuation:</td><td class="text-end tabular-nums text-primary fs-6">${C.formatINR(totalVal)}</td></tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;
  }

  window.ERP.Modules.inventory = { render };
})();
