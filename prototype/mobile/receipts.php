<?php
$mActiveTab = 'more';
$mPageTitle = 'Receipts — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="receipts"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.receipts = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <a href="more.php" class="btn btn-sm btn-light border mb-2"><i class="bi bi-arrow-left me-1"></i>All Modules</a>
    <div class="m-card">
      <div class="fw-bold small mb-2">Receipt Vouchers (${d.receipts.length})</div>
      ${d.receipts.map(r => `<div class="d-flex justify-content-between py-2 border-bottom small"><div><div class="fw-semibold">${r.accountName}</div><div class="text-muted" style="font-size:10.5px;">${r.id} • ${r.date} • ${r.voucherType}</div></div><span class="fw-bold text-success">${C.formatINR(r.totalAmount, 0)}</span></div>`).join('')}
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
