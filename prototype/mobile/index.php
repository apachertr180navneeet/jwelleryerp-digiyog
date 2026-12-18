<?php
$mActiveTab = 'home';
$mPageTitle = 'Home — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="home"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.home = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const todaySales = d.sales.filter(s => s.date === today).reduce((s, x) => s + Number(x.grandTotal || 0), 0);
  const goldStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Gold').reduce((s, t) => s + Number(t.netWeight || 0), 0);
  const silverStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Silver').reduce((s, t) => s + Number(t.netWeight || 0), 0);
  const cashBal = d.accounts.filter(a => a.group === 'Cash').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const bankBal = d.accounts.filter(a => a.group === 'Bank').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const pendingK = d.karigarIssues.filter(k => k.status === 'Pending').length;

  body.innerHTML = `
    <div class="m-kpi-grid">
      <div class="m-kpi"><div class="m-kpi-lbl">Today's Sales</div><div class="m-kpi-val">${C.formatINR(todaySales, 0)}</div></div>
      <div class="m-kpi green"><div class="m-kpi-lbl">Cash + Bank</div><div class="m-kpi-val">${C.formatINR(cashBal + bankBal, 0)}</div></div>
      <div class="m-kpi navy"><div class="m-kpi-lbl">Gold Stock</div><div class="m-kpi-val">${goldStock.toFixed(2)} g</div></div>
      <div class="m-kpi red"><div class="m-kpi-lbl">Silver / Karigar</div><div class="m-kpi-val">${silverStock.toFixed(0)}g • ${pendingK} Due</div></div>
    </div>
    <div class="m-card">
      <div class="fw-bold small mb-2">Quick Actions</div>
      <div class="m-action-grid">
        <a href="pos.php" class="m-action-btn"><i class="bi bi-receipt"></i>New Bill</a>
        <a href="new-tag.php" class="m-action-btn"><i class="bi bi-plus-square"></i>New Tag</a>
        <a href="karigar-issue.php" class="m-action-btn"><i class="bi bi-hammer"></i>Karigar</a>
        <a href="receipts.php" class="m-action-btn"><i class="bi bi-cash-coin"></i>Receipt</a>
        <a href="accounts.php" class="m-action-btn"><i class="bi bi-people"></i>Parties</a>
        <a href="purchase.php" class="m-action-btn"><i class="bi bi-bag-plus"></i>Purchase</a>
        <a href="reports.php" class="m-action-btn"><i class="bi bi-bar-chart"></i>Reports</a>
        <a href="more.php" class="m-action-btn"><i class="bi bi-grid"></i>All Apps</a>
      </div>
    </div>
    <div class="m-card">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="fw-bold small">Recent Transactions</span>
        <span class="badge badge-soft-secondary" style="font-size:10px;">Live</span>
      </div>
      ${d.sales.slice(0, 4).map(s => `
        <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
          <div>
            <div class="fw-semibold small">${s.customerName}</div>
            <div class="text-muted" style="font-size:11px;">${s.id} • ${s.date} • ${s.paymentMode}</div>
          </div>
          <div class="fw-bold small" style="color:var(--m-green);">${C.formatINR(s.grandTotal, 0)}</div>
        </div>
      `).join('')}
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
