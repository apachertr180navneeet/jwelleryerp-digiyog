<?php
$tActiveTab = 'home';
$tPageTitle = 'Dashboard — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="home"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.home = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const todaySales = d.sales.filter(s => s.date === today).reduce((s, x) => s + Number(x.grandTotal || 0), 0);
  const goldStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Gold').reduce((s, t) => s + Number(t.netWeight || 0), 0);
  const cashBal = d.accounts.filter(a => a.group === 'Cash').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const bankBal = d.accounts.filter(a => a.group === 'Bank').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const pendingK = d.karigarIssues.filter(k => k.status === 'Pending').length;

  el.innerHTML = `
    <div class="row g-3 mb-3">
      <div class="col-6 col-lg-3"><div class="t-kpi"><div class="small text-muted fw-bold">TODAY'S SALES</div><div class="fs-5 fw-bold">${C.formatINR(todaySales, 0)}</div></div></div>
      <div class="col-6 col-lg-3"><div class="t-kpi green"><div class="small text-muted fw-bold">CASH + BANK</div><div class="fs-5 fw-bold">${C.formatINR(cashBal + bankBal, 0)}</div></div></div>
      <div class="col-6 col-lg-3"><div class="t-kpi navy"><div class="small text-muted fw-bold">GOLD STOCK</div><div class="fs-5 fw-bold">${goldStock.toFixed(3)} g</div></div></div>
      <div class="col-6 col-lg-3"><div class="t-kpi red"><div class="small text-muted fw-bold">KARIGAR PENDING</div><div class="fs-5 fw-bold">${pendingK} Issue(s)</div></div></div>
    </div>

    <div class="row g-3">
      <div class="col-md-7">
        <div class="t-card h-100">
          <div class="t-card-hdr"><span>Recent Sales Invoices</span><a href="pos.php" class="btn btn-gold btn-sm py-1 px-2">+ New POS Bill</a></div>
          <div class="table-responsive">
            <table class="table table-sm mb-0 align-middle">
              <thead class="table-light"><tr><th>Invoice</th><th>Customer</th><th>Mode</th><th class="text-end">Total</th></tr></thead>
              <tbody>
                ${d.sales.slice(0, 6).map(s => `<tr><td class="fw-bold">${s.id}</td><td>${s.customerName}</td><td><span class="badge bg-light text-dark border">${s.paymentMode}</span></td><td class="text-end fw-bold text-success">${C.formatINR(s.grandTotal, 0)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="col-md-5">
        <div class="t-card h-100">
          <div class="t-card-hdr"><span>In-Stock Gold &amp; Silver</span><a href="stock.php" class="small text-decoration-none">All Tags</a></div>
          <div class="p-3 small">
            ${d.tags.filter(t => t.status === 'In Stock').slice(0, 5).map(t => `
              <div class="d-flex justify-content-between align-items-center gap-2 py-2 border-bottom">
                <div style="min-width:0;"><div class="fw-semibold text-truncate">${t.id} • ${t.itemName}</div><div class="text-muted">${t.purity} • ${t.netWeight}g</div></div>
                <div class="fw-bold flex-shrink-0">${C.formatINR(t.mrp, 0)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
