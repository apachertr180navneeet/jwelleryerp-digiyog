<?php
$iosActiveTab = 'sales';
$iosPageTitle = 'Sales — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="sales"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.sales = function (body, sess) {
  if (!window.ERP.Auth.hasAccess('sales')) {
    body.innerHTML = `<div class="ios-card text-center py-4"><i class="bi bi-shield-lock text-danger fs-1"></i><div class="fw-bold mt-2">Access Restricted (${sess.role})</div></div>`;
    return;
  }
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <div class="ios-seg">
      <a href="sales.php" class="active">Sales List (${d.sales.length})</a>
      <a href="pos.php">+ New POS Bill</a>
    </div>
    ${d.sales.map(s => `
      <div class="ios-card ios-sale-card" data-sid="${s.id}" style="cursor:pointer;">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <div class="fw-bold small" style="color:var(--ios-navy);">${s.id} • ${s.customerName}</div>
            <div class="text-muted" style="font-size:11.5px;">${s.date} • ${s.items.length} item(s) • ${s.paymentMode}</div>
          </div>
          <div class="text-end">
            <div class="fw-bold small" style="color:var(--ios-green);">${C.formatINR(s.grandTotal, 0)}</div>
            <span class="badge bg-light text-primary border" style="font-size:10px;">Tap Receipt</span>
          </div>
        </div>
      </div>
    `).join('')}
  `;
  body.querySelectorAll('.ios-sale-card').forEach(c => c.addEventListener('click', () => {
    const s = d.sales.find(x => x.id === c.dataset.sid);
    if (!s) return;
    window.ERP.IosUI.openSheet(`
      <div class="text-center border-bottom pb-2 mb-2">
        <div class="fw-bold">${d.company.name}</div>
        <div class="small text-muted">Invoice: ${s.id} • ${s.date}</div>
      </div>
      <div class="small mb-2"><strong>Customer:</strong> ${s.customerName} (${s.mobile || '-'})</div>
      ${s.items.map(l => `<div class="d-flex justify-content-between small py-1 border-bottom"><span>${l.itemName} (${Number(l.netWeight).toFixed(3)}g)</span><strong>${C.formatINR(l.lineTotal)}</strong></div>`).join('')}
      <div class="d-flex justify-content-between fw-bold fs-6 mt-2"><span>Grand Total</span><span style="color:var(--ios-navy);">${C.formatINR(s.grandTotal)}</span></div>
    `);
  }));
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
