<?php
$tActiveTab = 'karigar';
$tPageTitle = 'Karigar — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="karigar"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.karigar = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const karigars = d.accounts.filter(a => a.group === 'Karigar');
  const pending = d.karigarIssues.filter(k => k.status === 'Pending');

  el.innerHTML = `
    <div class="row g-3">
      <div class="col-md-5">
        <form class="t-card p-3 row g-2" id="tKarigarIssueForm">
          <h6 class="fw-bold border-bottom pb-2">Issue Metal to Karigar</h6>
          <div class="col-12"><label class="form-label small fw-bold">Karigar</label><select id="tkKar" class="form-select form-select-sm">${karigars.map(k => `<option value="${k.id}">${k.name}</option>`).join('')}</select></div>
          <div class="col-12"><label class="form-label small fw-bold">Item / Order</label><input type="text" id="tkItem" class="form-control form-control-sm" value="22K Gold Ring" required /></div>
          <div class="col-6"><label class="form-label small fw-bold">Gross Wt (g)</label><input type="number" step="0.001" id="tkGross" class="form-control form-control-sm" value="25.000" required /></div>
          <div class="col-6"><label class="form-label small fw-bold">Touch (%)</label><input type="number" step="0.01" id="tkTouch" class="form-control form-control-sm" value="99.90" /></div>
          <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Post Issue</button></div>
        </form>
      </div>
      <div class="col-md-7">
        <div class="t-card mb-3">
          <div class="t-card-hdr"><span>Pending Job Work (${pending.length})</span></div>
          <table class="table table-sm mb-0">
            <thead class="table-light"><tr><th>Voucher</th><th>Karigar</th><th>Item</th><th class="text-end">Fine Wt</th></tr></thead>
            <tbody>
              ${pending.length ? pending.map(k => `<tr><td class="fw-bold">${k.id}</td><td>${k.karigarName}</td><td>${k.item}</td><td class="text-end fw-bold text-warning">${k.fineWeight}g</td></tr>`).join('') : '<tr><td colspan="4" class="text-center text-muted py-2">No pending issues</td></tr>'}
            </tbody>
          </table>
        </div>
        <div class="t-card">
          <div class="t-card-hdr"><span>Karigar Balances</span></div>
          <table class="table table-sm mb-0">
            <tbody>
              ${karigars.map(k => { const l = C.getAccountLedgerEntries(d, k.id); return `<tr><td class="fw-semibold">${k.name}</td><td class="text-end fw-bold text-danger">${C.formatINR(l.closing)} ${l.closingType}</td></tr>`; }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  document.getElementById('tKarigarIssueForm').addEventListener('submit', e => {
    e.preventDefault();
    const k = d.accounts.find(a => a.id === document.getElementById('tkKar').value);
    const gross = Number(document.getElementById('tkGross').value) || 0;
    const touch = Number(document.getElementById('tkTouch').value) || 99.9;
    const fine = C.calcFineMetal(gross, touch);
    const id = 'KIS-' + String(d.karigarIssues.length + 1).padStart(3, '0');
    d.karigarIssues.unshift({
      id, date: today, karigarId: k.id, karigarName: k.name, item: document.getElementById('tkItem').value.trim(),
      pieces: 1, metal: 'Gold', purity: '24K / 999', touch, grossWeight: gross, stoneWeight: 0, fineWeight: fine,
      expectedReturnDate: window.ERP.Store.daysAgoISO(-5), status: 'Pending', remarks: 'Tablet Issue'
    });
    window.ERP.Store.save(d);
    window.ERP.TabletUI.toast(`Issued ${fine.toFixed(3)}g Fine to ${k.name}`);
    window.ERP.TabletPages.karigar(el);
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
