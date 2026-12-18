<?php
$iosActiveTab = 'home';
$iosPageTitle = 'Home — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="home"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.home = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const todaySales = d.sales.filter(s => s.date === today).reduce((s, x) => s + Number(x.grandTotal || 0), 0);
  const goldStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Gold').reduce((s, t) => s + Number(t.netWeight || 0), 0);
  const silverStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Silver').reduce((s, t) => s + Number(t.netWeight || 0), 0);
  const cashBal = d.accounts.filter(a => a.group === 'Cash').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const bankBal = d.accounts.filter(a => a.group === 'Bank').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
  const pendingK = d.karigarIssues.filter(k => k.status === 'Pending').length;

  body.innerHTML = `
    <div class="ios-kpi-grid">
      <div class="ios-kpi"><div class="ios-kpi-lbl">Today's Sales</div><div class="ios-kpi-val">${C.formatINR(todaySales, 0)}</div></div>
      <div class="ios-kpi green"><div class="ios-kpi-lbl">Cash + Bank</div><div class="ios-kpi-val">${C.formatINR(cashBal + bankBal, 0)}</div></div>
      <div class="ios-kpi navy"><div class="ios-kpi-lbl">Gold Stock</div><div class="ios-kpi-val">${goldStock.toFixed(2)} g</div></div>
      <div class="ios-kpi red"><div class="ios-kpi-lbl">Silver / Karigar</div><div class="ios-kpi-val">${silverStock.toFixed(0)}g • ${pendingK} Due</div></div>
    </div>
    <div class="ios-card">
      <div class="fw-bold small mb-2">Quick Actions</div>
      <div class="ios-action-grid">
        <a href="pos.php" class="ios-action-btn"><i class="bi bi-receipt"></i>New Bill</a>
        <a href="new-tag.php" class="ios-action-btn"><i class="bi bi-plus-square"></i>New Tag</a>
        <a href="karigar-issue.php" class="ios-action-btn"><i class="bi bi-hammer"></i>Karigar</a>
        <a href="receipts.php" class="ios-action-btn"><i class="bi bi-cash-coin"></i>Receipt</a>
        <a href="accounts.php" class="ios-action-btn"><i class="bi bi-people"></i>Parties</a>
        <a href="purchase.php" class="ios-action-btn"><i class="bi bi-bag-plus"></i>Purchase</a>
        <a href="reports.php" class="ios-action-btn"><i class="bi bi-bar-chart"></i>Reports</a>
        <a href="more.php" class="ios-action-btn"><i class="bi bi-grid"></i>All Apps</a>
      </div>
    </div>
    <div class="ios-card">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="fw-bold small">Recent Transactions</span>
        <span class="badge bg-light text-dark border" style="font-size:10px;">Live</span>
      </div>
      ${d.sales.slice(0, 4).map(s => `
        <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
          <div>
            <div class="fw-semibold small">${s.customerName}</div>
            <div class="text-muted" style="font-size:11.5px;">${s.id} • ${s.date} • ${s.paymentMode}</div>
          </div>
          <div class="fw-bold small" style="color:var(--ios-green);">${C.formatINR(s.grandTotal, 0)}</div>
        </div>
      `).join('')}
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
