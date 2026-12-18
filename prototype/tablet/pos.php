<?php
$tActiveTab = 'pos';
$tPageTitle = 'Split POS Billing — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="pos"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.pos = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  let lines = [];

  function draw() {
    const customers = d.accounts.filter(a => a.group === 'Customer');
    const inStock = d.tags.filter(t => t.status === 'In Stock');
    const grand = lines.reduce((s, l) => s + l.lineTotal, 0);

    el.innerHTML = `
      <div class="row g-3 h-100">
        <!-- Left Pane: Tap-to-Add In-Stock Tags -->
        <div class="col-md-6">
          <div class="t-card h-100 d-flex flex-column">
            <div class="t-card-hdr"><span><i class="bi bi-upc-scan text-warning me-1"></i> Tap Jewellery Tag to Add</span><span class="badge bg-success">${inStock.length} In Stock</span></div>
            <div class="p-2 border-bottom"><input type="text" id="tpSearch" class="form-control form-control-sm" placeholder="Filter tag, item, purity..." /></div>
            <div class="p-2 overflow-auto" style="max-height:calc(100vh - 210px);" id="tpTagGrid">
              <div class="row g-2">
                ${inStock.map(t => `
                  <div class="col-6 tp-tag-col" data-q="${(t.id + ' ' + t.itemName + ' ' + t.purity).toLowerCase()}">
                    <button type="button" class="btn btn-light border w-100 text-start p-2 tp-add-btn" data-tid="${t.id}" style="border-radius:10px;">
                      <div class="fw-bold small text-primary">${t.id}</div>
                      <div class="small fw-semibold text-truncate">${t.itemName}</div>
                      <div class="d-flex justify-content-between text-muted" style="font-size:11px;">
                        <span>${t.purity} • ${t.netWeight}g</span>
                        <strong>${C.formatINR(t.mrp, 0)}</strong>
                      </div>
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Pane: Customer & Live Bill Cart -->
        <div class="col-md-6">
          <div class="t-card h-100 d-flex flex-column">
            <div class="t-card-hdr"><span><i class="bi bi-receipt text-warning me-1"></i> Current Bill</span><button class="btn btn-sm btn-outline-danger py-0" id="tpClear">Clear</button></div>
            <div class="p-3 flex-grow-1 overflow-auto">
              <label class="form-label small fw-bold">Customer</label>
              <select id="tpCust" class="form-select form-select-sm mb-3">
                ${customers.map(c => `<option value="${c.id}">${c.name} (${c.mobile || '-'})</option>`).join('')}
              </select>
              ${lines.length ? lines.map((l, i) => `
                <div class="d-flex justify-content-between align-items-center py-2 border-bottom small">
                  <div><div class="fw-bold">${l.itemName}</div><div class="text-muted">${l.tagId} • ${l.purity} • ${l.netWeight.toFixed(3)}g</div></div>
                  <div class="text-end"><div class="fw-bold">${C.formatINR(l.lineTotal)}</div><button class="btn btn-link btn-sm text-danger p-0 tp-rm" data-idx="${i}">Remove</button></div>
                </div>
              `).join('') : '<div class="text-center text-muted py-4 small">Tap any tag on the left to add to this invoice.</div>'}
            </div>
            <div class="p-3 border-top bg-light rounded-bottom">
              <div class="d-flex justify-content-between fw-bold fs-5 mb-2">
                <span>Grand Total (incl. 3% GST)</span>
                <span style="color:var(--t-navy);">${C.formatINR(grand)}</span>
              </div>
              <div class="d-flex gap-2">
                <select id="tpPay" class="form-select form-select-sm w-50"><option value="UPI">UPI</option><option value="Cash">Cash</option><option value="Card">Card</option><option value="Bank">Bank</option></select>
                <button id="tpPost" class="btn btn-gold w-50 py-2">Post Invoice</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('tpSearch').addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      el.querySelectorAll('.tp-tag-col').forEach(col => {
        col.style.display = col.dataset.q.includes(q) ? '' : 'none';
      });
    });
    el.querySelectorAll('.tp-add-btn').forEach(btn => btn.addEventListener('click', () => {
      const t = d.tags.find(x => x.id === btn.dataset.tid);
      if (!t || lines.some(l => l.tagId === t.id)) return;
      const rate = C.getRateForPurity(d, t.metal, t.purity);
      lines.push(C.calcSalesLine({
        tagId: t.id, itemName: t.itemName, metal: t.metal, purity: t.purity, huid: t.huid,
        pcs: 1, grossWeight: t.grossWeight, stoneWeight: t.stoneWeight, metalRate: rate,
        labourType: t.labourType, labourRate: t.labourRate, stoneValue: t.stoneValue, discount: 0, gstRate: 3
      }));
      draw();
    }));
    el.querySelectorAll('.tp-rm').forEach(b => b.addEventListener('click', () => { lines.splice(Number(b.dataset.idx), 1); draw(); }));
    document.getElementById('tpClear').addEventListener('click', () => { lines = []; draw(); });
    document.getElementById('tpPost').addEventListener('click', () => {
      if (!lines.length) { window.ERP.TabletUI.toast('Add at least 1 tag first.'); return; }
      const cust = d.accounts.find(a => a.id === document.getElementById('tpCust').value);
      const mode = document.getElementById('tpPay').value;
      const invNo = 'INV-2627-' + String(d.sales.length + 1).padStart(3, '0');
      d.sales.unshift({
        id: invNo, date: today, customerId: cust.id, customerName: cust.name, mobile: cust.mobile || '',
        address: cust.address || '', gstin: cust.gstin || '', paymentMode: mode, status: 'Posted',
        items: lines, payments: [{ mode, amount: grand }], advanceAdjusted: 0, roundOff: 0,
        grandTotal: grand, estimatedProfit: Math.round(grand * 0.06)
      });
      lines.forEach(l => { const t = d.tags.find(x => x.id === l.tagId); if (t) t.status = 'Sold'; });
      window.ERP.Store.save(d);
      lines = [];
      window.ERP.TabletUI.toast(`Invoice ${invNo} posted!`);
      draw();
    });
  }
  draw();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
