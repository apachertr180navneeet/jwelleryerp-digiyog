<?php
$iosActiveTab = 'more';
$iosPageTitle = 'Purchases — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="purchase"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.purchase = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <a href="more.php" class="btn btn-sm btn-light border mb-2"><i class="bi bi-arrow-left me-1"></i>All Modules</a>
    <div class="ios-card">
      <div class="fw-bold small mb-2">Purchase Vouchers (${d.purchases.length})</div>
      ${d.purchases.map(p => `<div class="d-flex justify-content-between py-2 border-bottom small"><div><div class="fw-semibold">${p.supplierName}</div><div class="text-muted" style="font-size:11px;">${p.id} • ${p.date} • ${p.settlementMode}</div></div><span class="fw-bold text-danger">${C.formatINR(p.grandTotal, 0)}</span></div>`).join('')}
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
