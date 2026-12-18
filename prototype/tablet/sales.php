<?php
$tActiveTab = 'sales';
$tPageTitle = 'Sales List — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="sales"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.sales = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  let selectedId = d.sales[0]?.id;

  function draw() {
    const sel = d.sales.find(s => s.id === selectedId) || d.sales[0];
    el.innerHTML = `
      <div class="row g-3">
        <div class="col-md-5">
          <div class="t-card">
            <div class="t-card-hdr"><span>Sales Invoices (${d.sales.length})</span><a href="pos.php" class="btn btn-gold btn-sm py-1 px-2">+ New POS</a></div>
            <div class="list-group list-group-flush">
              ${d.sales.map(s => `
                <button type="button" class="list-group-item list-group-item-action ${sel && sel.id === s.id ? 'active' : ''} ts-item" data-sid="${s.id}">
                  <div class="d-flex justify-content-between fw-bold small"><span>${s.id}</span><span>${C.formatINR(s.grandTotal, 0)}</span></div>
                  <div class="small opacity-75">${s.customerName} • ${s.date}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="col-md-7">
          <div class="t-card p-3">
            ${sel ? `
              <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
                <div><h6 class="fw-bold mb-0">${sel.id}</h6><div class="small text-muted">${sel.customerName} • ${sel.date}</div></div>
                <span class="badge bg-success align-self-start">${sel.paymentMode}</span>
              </div>
              <table class="table table-sm">
                <thead><tr><th>Item</th><th>Purity</th><th class="text-end">Net Wt</th><th class="text-end">Total</th></tr></thead>
                <tbody>
                  ${sel.items.map(l => `<tr><td>${l.itemName}</td><td>${l.purity}</td><td class="text-end">${Number(l.netWeight).toFixed(3)}g</td><td class="text-end fw-bold">${C.formatINR(l.lineTotal)}</td></tr>`).join('')}
                </tbody>
                <tfoot><tr><th colspan="3" class="text-end">Grand Total</th><th class="text-end text-primary">${C.formatINR(sel.grandTotal)}</th></tr></tfoot>
              </table>
            ` : '<div class="text-muted">No invoice selected.</div>'}
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll('.ts-item').forEach(b => b.addEventListener('click', () => { selectedId = b.dataset.sid; draw(); }));
  }
  draw();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
