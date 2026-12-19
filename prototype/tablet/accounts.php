<?php
$tActiveTab = 'accounts';
$tPageTitle = 'Accounts & Parties — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="accounts"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.accounts = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  el.innerHTML = `
    <div class="row g-3">
      <div class="col-md-5">
        <form class="t-card p-3 row g-2" id="tAddCustForm">
          <h6 class="fw-bold border-bottom pb-2">Add New Party / Customer</h6>
          <div class="col-12"><label class="form-label small fw-bold">Name</label><input type="text" id="tcName" class="form-control form-control-sm" required /></div>
          <div class="col-6"><label class="form-label small fw-bold">Group</label><select id="tcGroup" class="form-select form-select-sm">${(d.accountGroups || []).filter(g => g.active).map(g => `<option value="${g.name}">${g.name}</option>`).join('')}</select></div>
          <div class="col-6"><label class="form-label small fw-bold">Mobile</label><input type="text" id="tcMob" class="form-control form-control-sm" /></div>
          <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Party</button></div>
        </form>
      </div>
      <div class="col-md-7">
        <div class="t-card">
          <div class="t-card-hdr"><span>All Accounts (${d.accounts.length})</span></div>
          <div class="table-responsive">
            <table class="table table-sm mb-0">
              <thead class="table-light"><tr><th>Name</th><th>Group</th><th>Mobile</th><th class="text-end">Balance</th></tr></thead>
              <tbody>
                ${d.accounts.map(a => { const l = C.getAccountLedgerEntries(d, a.id); return `<tr><td class="fw-semibold">${a.name}</td><td><span class="badge bg-light text-dark border">${a.group}</span></td><td>${a.mobile || '-'}</td><td class="text-end fw-bold">${C.formatINR(l.closing, 0)} ${l.closingType}</td></tr>`; }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById('tAddCustForm').addEventListener('submit', e => {
    e.preventDefault();
    d.accounts.push({
      id: 'ACC-' + (100 + d.accounts.length + 1), name: document.getElementById('tcName').value.trim(),
      code: 'ACC-' + String(d.accounts.length + 1).padStart(3, '0'), group: document.getElementById('tcGroup').value,
      mobile: document.getElementById('tcMob').value.trim(), city: 'Mumbai', openingBalance: 0, balanceType: 'Dr'
    });
    window.ERP.Store.save(d);
    window.ERP.TabletUI.toast('Account added!');
    window.ERP.TabletPages.accounts(el);
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
