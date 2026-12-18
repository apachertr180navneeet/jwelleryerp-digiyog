<?php
$mActiveTab = 'karigar';
$mPageTitle = 'Issue to Karigar — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="karigarIssue"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.karigarIssue = function (body, sess) {
  if (!window.ERP.Auth.hasAccess('karigar')) {
    body.innerHTML = `<div class="m-card text-center py-4"><i class="bi bi-shield-lock text-danger fs-1"></i><div class="fw-bold mt-2">Access Restricted (${sess.role})</div></div>`;
    return;
  }
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const karigars = d.accounts.filter(a => a.group === 'Karigar');
  body.innerHTML = `
    <div class="m-seg">
      <a href="karigar.php">Pending &amp; Ledger</a>
      <a href="karigar-issue.php" class="active">+ Issue Metal</a>
    </div>
    <form class="m-card row g-2" id="mKarigarIssueForm">
      <div class="col-12">
        <label class="form-label small fw-semibold">Karigar</label>
        <select id="mkKar" class="form-select form-select-sm">${karigars.map(k => `<option value="${k.id}">${k.name}</option>`).join('')}</select>
      </div>
      <div class="col-12"><label class="form-label small fw-semibold">Item / Order</label><input type="text" id="mkItem" class="form-control form-control-sm" value="22K Gold Ring" required /></div>
      <div class="col-6"><label class="form-label small fw-semibold">Gross Wt (g)</label><input type="number" step="0.001" id="mkGross" class="form-control form-control-sm" value="20.000" required /></div>
      <div class="col-6"><label class="form-label small fw-semibold">Touch (%)</label><input type="number" step="0.01" id="mkTouch" class="form-control form-control-sm" value="99.90" /></div>
      <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Issue to Karigar</button></div>
    </form>
  `;
  document.getElementById('mKarigarIssueForm').addEventListener('submit', e => {
    e.preventDefault();
    const k = d.accounts.find(a => a.id === document.getElementById('mkKar').value);
    const gross = Number(document.getElementById('mkGross').value) || 0;
    const touch = Number(document.getElementById('mkTouch').value) || 99.9;
    const fine = C.calcFineMetal(gross, touch);
    const id = 'KIS-' + String(d.karigarIssues.length + 1).padStart(3, '0');
    d.karigarIssues.unshift({
      id, date: today, karigarId: k.id, karigarName: k.name,
      item: document.getElementById('mkItem').value.trim(), pieces: 1, metal: 'Gold',
      purity: '24K / 999', touch, grossWeight: gross, stoneWeight: 0, fineWeight: fine,
      expectedReturnDate: window.ERP.Store.daysAgoISO(-5), status: 'Pending', remarks: 'Mobile Issue'
    });
    window.ERP.Store.save(d);
    window.ERP.MobileUI.showToast(`Issued ${fine.toFixed(3)}g Fine to ${k.name}`);
    setTimeout(() => window.location.href = 'karigar.php', 500);
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
