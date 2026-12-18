<?php
$iosActiveTab = 'sales';
$iosShowFab = false;
$iosPageTitle = 'POS Billing — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="pos"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.pos = function (body, sess) {
  if (!window.ERP.Auth.hasAccess('sales')) {
    body.innerHTML = `<div class="ios-card text-center py-4"><i class="bi bi-shield-lock text-danger fs-1"></i><div class="fw-bold mt-2">Access Restricted (${sess.role})</div></div>`;
    return;
  }
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  let posLines = [];

  function draw() {
    const customers = d.accounts.filter(a => a.group === 'Customer');
    const inStock = d.tags.filter(t => t.status === 'In Stock');
    const grand = posLines.reduce((s, l) => s + l.lineTotal, 0);

    body.innerHTML = `
      <div class="ios-seg">
        <a href="sales.php">Sales List (${d.sales.length})</a>
        <a href="pos.php" class="active">+ New POS Bill</a>
      </div>
      <div class="ios-card">
        <label class="form-label small fw-semibold mb-1">Customer</label>
        <select id="iPosCust" class="form-select form-select-sm mb-2">
          ${customers.map(c => `<option value="${c.id}">${c.name} (${c.mobile || '-'})</option>`).join('')}
        </select>
        <label class="form-label small fw-semibold mb-1">Tap In-Stock Tag to Add</label>
        <div class="d-flex gap-1 flex-wrap">
          ${inStock.slice(0, 6).map(t => `<button type="button" class="btn btn-sm btn-light border py-1 px-2 i-add-tag" data-tid="${t.id}" style="font-size:11.5px;">+ ${t.id} (${t.netWeight}g)</button>`).join('')}
        </div>
      </div>
      <div class="ios-card">
        <div class="fw-bold small mb-2">Bill Items (${posLines.length})</div>
        ${posLines.length ? posLines.map((l, i) => `
          <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div><div class="fw-semibold small">${l.itemName}</div><div class="text-muted" style="font-size:11.5px;">${l.tagId} • ${l.purity} • ${l.netWeight.toFixed(3)}g</div></div>
            <div class="text-end"><div class="fw-bold small">${C.formatINR(l.lineTotal, 0)}</div><button class="btn btn-link btn-sm text-danger p-0 i-rm-pos" data-idx="${i}" style="font-size:11.5px;">Remove</button></div>
          </div>
        `).join('') : '<div class="text-muted small text-center py-2">Tap a tag above to add to bill</div>'}
        <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
          <span class="fw-bold">Grand Total (incl. 3% GST)</span>
          <span class="fs-5 fw-bold" style="color:var(--ios-navy);">${C.formatINR(grand)}</span>
        </div>
        <div class="mt-2 d-flex gap-2">
          <select id="iPosPay" class="form-select form-select-sm w-50"><option value="UPI">UPI</option><option value="Cash">Cash</option><option value="Card">Card</option></select>
          <button id="iPosSave" class="btn btn-gold btn-sm w-50 py-2">Post Bill</button>
        </div>
      </div>
    `;
    body.querySelectorAll('.i-add-tag').forEach(btn => btn.addEventListener('click', () => {
      const t = d.tags.find(x => x.id === btn.dataset.tid);
      if (!t || posLines.some(l => l.tagId === t.id)) return;
      const rate = C.getRateForPurity(d, t.metal, t.purity);
      posLines.push(C.calcSalesLine({
        tagId: t.id, itemName: t.itemName, metal: t.metal, purity: t.purity, huid: t.huid,
        pcs: 1, grossWeight: t.grossWeight, stoneWeight: t.stoneWeight, metalRate: rate,
        labourType: t.labourType, labourRate: t.labourRate, stoneValue: t.stoneValue, discount: 0, gstRate: 3
      }));
      draw();
    }));
    body.querySelectorAll('.i-rm-pos').forEach(btn => btn.addEventListener('click', () => { posLines.splice(Number(btn.dataset.idx), 1); draw(); }));
    document.getElementById('iPosSave')?.addEventListener('click', () => {
      if (!posLines.length) { window.ERP.IosUI.showToast('Add at least 1 tag first.'); return; }
      const cust = d.accounts.find(a => a.id === document.getElementById('iPosCust').value);
      const mode = document.getElementById('iPosPay').value;
      const invNo = 'INV-2627-' + String(d.sales.length + 1).padStart(3, '0');
      d.sales.unshift({
        id: invNo, date: today, customerId: cust.id, customerName: cust.name, mobile: cust.mobile || '',
        address: cust.address || '', gstin: cust.gstin || '', paymentMode: mode, status: 'Posted',
        items: posLines, payments: [{ mode, amount: grand }], advanceAdjusted: 0, roundOff: 0,
        grandTotal: grand, estimatedProfit: Math.round(grand * 0.06)
      });
      posLines.forEach(l => { const t = d.tags.find(x => x.id === l.tagId); if (t) t.status = 'Sold'; });
      window.ERP.Store.save(d);
      window.ERP.IosUI.showToast(`Invoice ${invNo} posted!`);
      setTimeout(() => window.location.href = 'sales.php', 500);
    });
  }
  draw();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
