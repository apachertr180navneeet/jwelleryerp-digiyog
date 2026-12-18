<?php
$tActiveTab = 'purchase';
$tPageTitle = 'Purchases — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="purchase"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.purchase = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  el.innerHTML = `
    <div class="t-card">
      <div class="t-card-hdr"><span>Purchase Vouchers (${d.purchases.length})</span><a href="../pages/purchase/new.php" class="btn btn-gold btn-sm">+ New Purchase</a></div>
      <div class="table-responsive">
        <table class="table table-sm mb-0">
          <thead class="table-light"><tr><th>Voucher</th><th>Date</th><th>Supplier</th><th>Settlement</th><th class="text-end">Total</th></tr></thead>
          <tbody>
            ${d.purchases.map(p => `<tr><td class="fw-bold">${p.id}</td><td>${p.date}</td><td class="fw-semibold">${p.supplierName}</td><td>${p.settlementMode}</td><td class="text-end fw-bold text-danger">${C.formatINR(p.grandTotal)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
