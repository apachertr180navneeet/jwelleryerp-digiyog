<?php
$mActiveTab = 'more';
$mPageTitle = 'Reports — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="reports"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.reports = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <a href="more.php" class="btn btn-sm btn-light border mb-2"><i class="bi bi-arrow-left me-1"></i>All Modules</a>
    <div class="m-card">
      <div class="fw-bold small mb-2">Business Summary Report</div>
      <div class="d-flex justify-content-between py-2 border-bottom small"><span>Total Sales</span><strong class="text-success">${C.formatINR(d.sales.reduce((s, x) => s + x.grandTotal, 0), 0)}</strong></div>
      <div class="d-flex justify-content-between py-2 border-bottom small"><span>Total Purchases</span><strong class="text-danger">${C.formatINR(d.purchases.reduce((s, x) => s + x.grandTotal, 0), 0)}</strong></div>
      <div class="d-flex justify-content-between py-2 border-bottom small"><span>In-Stock Tag Value</span><strong>${C.formatINR(d.tags.filter(t => t.status === 'In Stock').reduce((s, t) => s + t.mrp, 0), 0)}</strong></div>
      <div class="d-flex justify-content-between py-2 small"><span>Total Receipts</span><strong class="text-success">${C.formatINR(d.receipts.reduce((s, r) => s + r.totalAmount, 0), 0)}</strong></div>
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
