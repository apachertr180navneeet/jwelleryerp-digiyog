<?php
$iosActiveTab = 'more';
$iosPageTitle = 'More — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="more"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.more = function (body, sess) {
  body.innerHTML = `
    <div class="ios-card" style="background:var(--ios-navy);color:#fff;">
      <div class="d-flex align-items-center gap-3">
        <div class="rounded-circle d-flex align-items-center justify-content-center" style="width:44px;height:44px;background:var(--ios-gold);color:var(--ios-navy);font-size:20px;"><i class="bi bi-person-fill"></i></div>
        <div>
          <div class="fw-bold">${sess.name}</div>
          <div style="font-size:11.5px;color:#E5C86B;">${sess.role} • ${sess.branch}</div>
        </div>
      </div>
    </div>
    <div class="ios-card">
      <div class="fw-bold small mb-2">All iOS Modules</div>
      <div class="ios-action-grid">
        <a href="accounts.php" class="ios-action-btn"><i class="bi bi-people"></i>Accounts</a>
        <a href="purchase.php" class="ios-action-btn"><i class="bi bi-bag-plus"></i>Purchase</a>
        <a href="receipts.php" class="ios-action-btn"><i class="bi bi-cash-coin"></i>Receipts</a>
        <a href="reports.php" class="ios-action-btn"><i class="bi bi-bar-chart"></i>Reports</a>
      </div>
    </div>
    <div class="d-grid gap-2 mt-2">
      <a href="../index.php" class="btn btn-gold py-2"><i class="bi bi-laptop me-1"></i>Open Full Desktop ERP</a>
      <button class="btn btn-outline-danger btn-sm py-2" id="iosBtnLogout"><i class="bi bi-box-arrow-right me-1"></i>Switch User / Logout</button>
    </div>
  `;
  document.getElementById('iosBtnLogout')?.addEventListener('click', () => {
    localStorage.removeItem(window.ERP.Auth.AUTH_KEY);
    window.location.href = '../login.php';
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
