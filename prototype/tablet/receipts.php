<?php
$tActiveTab = 'receipts';
$tPageTitle = 'Receipts — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="receipts"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.receipts = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  el.innerHTML = `
    <div class="row g-3">
      <div class="col-md-5">
        <form class="t-card p-3 row g-2" id="tRcptForm">
          <h6 class="fw-bold border-bottom pb-2">Quick Receipt Entry</h6>
          <div class="col-12"><label class="form-label small fw-bold">Customer</label><select id="trAcc" class="form-select form-select-sm">${d.accounts.filter(a => a.group === 'Customer').map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
          <div class="col-6"><label class="form-label small fw-bold">Mode</label><select id="trMode" class="form-select form-select-sm"><option>UPI</option><option>Cash</option><option>Bank</option></select></div>
          <div class="col-6"><label class="form-label small fw-bold">Amount (₹)</label><input type="number" id="trAmt" class="form-control form-control-sm" value="10000" required /></div>
          <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Post Receipt</button></div>
        </form>
      </div>
      <div class="col-md-7">
        <div class="t-card">
          <div class="t-card-hdr"><span>Recent Receipts (${d.receipts.length})</span></div>
          <table class="table table-sm mb-0">
            <thead class="table-light"><tr><th>Voucher</th><th>Date</th><th>Party</th><th>Type</th><th class="text-end">Amount</th></tr></thead>
            <tbody>
              ${d.receipts.map(r => `<tr><td class="fw-bold">${r.id}</td><td>${r.date}</td><td class="fw-semibold">${r.accountName}</td><td>${r.voucherType}</td><td class="text-end fw-bold text-success">${C.formatINR(r.totalAmount)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  document.getElementById('tRcptForm').addEventListener('submit', e => {
    e.preventDefault();
    const acc = d.accounts.find(a => a.id === document.getElementById('trAcc').value);
    const amt = Number(document.getElementById('trAmt').value) || 0;
    const mode = document.getElementById('trMode').value;
    const id = 'RCP-' + String(d.receipts.length + 1).padStart(3, '0');
    d.receipts.unshift({ id, date: today, accountId: acc.id, accountName: acc.name, voucherType: 'Receipt', entries: [{ mode, amount: amt, ref: 'TAB' }], totalAmount: amt, remarks: 'Tablet Receipt' });
    window.ERP.Store.save(d);
    window.ERP.TabletUI.toast(`Receipt ${id} posted!`);
    window.ERP.TabletPages.receipts(el);
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
