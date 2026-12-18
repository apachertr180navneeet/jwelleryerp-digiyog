<?php
$tActiveTab = 'reports';
$tPageTitle = 'Reports — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="reports"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.reports = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  el.innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <div class="t-card p-3">
          <h6 class="fw-bold border-bottom pb-2">Business Summary</h6>
          <div class="d-flex justify-content-between py-2 border-bottom small"><span>Total Sales</span><strong class="text-success">${C.formatINR(d.sales.reduce((s, x) => s + x.grandTotal, 0))}</strong></div>
          <div class="d-flex justify-content-between py-2 border-bottom small"><span>Total Purchases</span><strong class="text-danger">${C.formatINR(d.purchases.reduce((s, x) => s + x.grandTotal, 0))}</strong></div>
          <div class="d-flex justify-content-between py-2 border-bottom small"><span>Total Receipts</span><strong class="text-success">${C.formatINR(d.receipts.reduce((s, r) => s + r.totalAmount, 0))}</strong></div>
          <div class="d-flex justify-content-between py-2 small"><span>In-Stock Valuation (MRP)</span><strong class="text-primary">${C.formatINR(d.tags.filter(t => t.status === 'In Stock').reduce((s, t) => s + t.mrp, 0))}</strong></div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="t-card p-3">
          <h6 class="fw-bold border-bottom pb-2">Quick Links to Full Desktop Reports</h6>
          <div class="d-grid gap-2">
            <a href="../pages/reports/center.php" class="btn btn-gold btn-sm py-2">Open All 16 Reports (Desktop View)</a>
            <a href="../pages/accounting/trialbalance.php" class="btn btn-outline-secondary btn-sm py-2">Trial Balance</a>
            <a href="../pages/accounting/daybook.php" class="btn btn-outline-secondary btn-sm py-2">Day Book</a>
          </div>
        </div>
      </div>
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
