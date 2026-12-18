<?php
$mActiveTab = 'more';
$mPageTitle = 'Accounts & Parties — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="accounts"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.accounts = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <a href="more.php" class="btn btn-sm btn-light border mb-2"><i class="bi bi-arrow-left me-1"></i>All Modules</a>
    <div class="m-card">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="fw-bold small">Parties &amp; Accounts (${d.accounts.length})</span>
        <button class="btn btn-gold btn-sm py-1 px-2" id="mBtnAddAcc" style="font-size:11px;">+ Add Customer</button>
      </div>
      ${d.accounts.map(a => {
        const l = C.getAccountLedgerEntries(d, a.id);
        return `<div class="d-flex justify-content-between py-2 border-bottom small"><div><div class="fw-semibold">${a.name}</div><div class="text-muted" style="font-size:10.5px;">${a.group} • ${a.mobile || '-'}</div></div><span class="fw-bold">${C.formatINR(l.closing, 0)} ${l.closingType}</span></div>`;
      }).join('')}
    </div>
  `;
  document.getElementById('mBtnAddAcc').addEventListener('click', () => {
    window.ERP.MobileUI.openSheet(`
      <h6 class="fw-bold mb-3">Add New Customer</h6>
      <form id="mAddCustForm" class="row g-2">
        <div class="col-12"><label class="form-label small fw-semibold">Customer Name</label><input type="text" id="mcName" class="form-control form-control-sm" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Mobile</label><input type="text" id="mcMob" class="form-control form-control-sm" /></div>
        <div class="col-6"><label class="form-label small fw-semibold">City</label><input type="text" id="mcCity" class="form-control form-control-sm" value="Mumbai" /></div>
        <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Customer</button></div>
      </form>
    `);
    document.getElementById('mAddCustForm').addEventListener('submit', e => {
      e.preventDefault();
      d.accounts.push({
        id: 'ACC-' + (100 + d.accounts.length + 1), name: document.getElementById('mcName').value.trim(),
        code: 'CUST-' + String(d.accounts.length + 1).padStart(3, '0'), group: 'Customer',
        mobile: document.getElementById('mcMob').value.trim(), city: document.getElementById('mcCity').value.trim(),
        openingBalance: 0, balanceType: 'Dr'
      });
      window.ERP.Store.save(d);
      window.ERP.MobileUI.closeSheet();
      window.ERP.MobileUI.showToast('Customer added!');
      setTimeout(() => window.location.reload(), 400);
    });
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
