<?php
$iosActiveTab = 'karigar';
$iosPageTitle = 'Karigar — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="karigar"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.karigar = function (body, sess) {
  if (!window.ERP.Auth.hasAccess('karigar')) {
    body.innerHTML = `<div class="ios-card text-center py-4"><i class="bi bi-shield-lock text-danger fs-1"></i><div class="fw-bold mt-2">Access Restricted (${sess.role})</div></div>`;
    return;
  }
  const d = window.ERP.Data, C = window.ERP.Calc;
  const pending = d.karigarIssues.filter(k => k.status === 'Pending');
  body.innerHTML = `
    <div class="ios-seg">
      <a href="karigar.php" class="active">Pending &amp; Ledger</a>
      <a href="karigar-issue.php">+ Issue Metal</a>
    </div>
    <div class="ios-card">
      <div class="fw-bold small mb-2">Pending Karigar Job Work (${pending.length})</div>
      ${pending.length ? pending.map(k => `
        <div class="py-2 border-bottom">
          <div class="d-flex justify-content-between fw-semibold small"><span>${k.karigarName}</span><span class="text-warning">${k.fineWeight}g Fine</span></div>
          <div class="text-muted" style="font-size:11.5px;">${k.id} • ${k.item} • Due: ${k.expectedReturnDate}</div>
        </div>
      `).join('') : '<div class="text-muted small">No pending issues.</div>'}
    </div>
    <div class="ios-card">
      <div class="fw-bold small mb-2">Karigar Balances</div>
      ${d.accounts.filter(a => a.group === 'Karigar').map(k => {
        const l = C.getAccountLedgerEntries(d, k.id);
        return `<div class="d-flex justify-content-between py-2 border-bottom small"><span class="fw-semibold">${k.name}</span><span class="fw-bold text-danger">${C.formatINR(l.closing)} ${l.closingType}</span></div>`;
      }).join('')}
    </div>
  `;
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
