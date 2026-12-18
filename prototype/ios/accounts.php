<?php
$iosActiveTab = 'more';
$iosPageTitle = 'Accounts — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="accounts"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.accounts = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <a href="more.php" class="btn btn-sm btn-light border mb-2"><i class="bi bi-arrow-left me-1"></i>All Modules</a>
    <div class="ios-card">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="fw-bold small">Parties &amp; Accounts (${d.accounts.length})</span>
        <button class="btn btn-gold btn-sm py-1 px-2" id="iBtnAddAcc" style="font-size:11.5px;">+ Add Customer</button>
      </div>
      ${d.accounts.map(a => {
        const l = C.getAccountLedgerEntries(d, a.id);
        return `<div class="d-flex justify-content-between py-2 border-bottom small"><div><div class="fw-semibold">${a.name}</div><div class="text-muted" style="font-size:11px;">${a.group} • ${a.mobile || '-'}</div></div><span class="fw-bold">${C.formatINR(l.closing, 0)} ${l.closingType}</span></div>`;
      }).join('')}
    </div>
  `;
  document.getElementById('iBtnAddAcc').addEventListener('click', () => {
    window.ERP.IosUI.openSheet(`
      <h6 class="fw-bold mb-3">Add New Customer</h6>
      <form id="iAddCustForm" class="row g-2">
        <div class="col-12"><label class="form-label small fw-semibold">Customer Name</label><input type="text" id="icName" class="form-control form-control-sm" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Mobile</label><input type="text" id="icMob" class="form-control form-control-sm" /></div>
        <div class="col-6"><label class="form-label small fw-semibold">City</label><input type="text" id="icCity" class="form-control form-control-sm" value="Mumbai" /></div>
        <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Customer</button></div>
      </form>
    `);
    document.getElementById('iAddCustForm').addEventListener('submit', e => {
      e.preventDefault();
      d.accounts.push({
        id: 'ACC-' + (100 + d.accounts.length + 1), name: document.getElementById('icName').value.trim(),
        code: 'CUST-' + String(d.accounts.length + 1).padStart(3, '0'), group: 'Customer',
        mobile: document.getElementById('icMob').value.trim(), city: document.getElementById('icCity').value.trim(),
        openingBalance: 0, balanceType: 'Dr'
      });
      window.ERP.Store.save(d);
      window.ERP.IosUI.closeSheet();
      window.ERP.IosUI.showToast('Customer added!');
      setTimeout(() => window.location.reload(), 400);
    });
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
