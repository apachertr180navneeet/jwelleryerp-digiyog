<?php
$tActiveTab = 'new-tag';
$tPageTitle = 'Generate Tag — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="newTag"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.newTag = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const num = 1001 + d.tags.length;
  el.innerHTML = `
    <div class="row g-3">
      <div class="col-md-7">
        <form class="t-card p-3 row g-2" id="tNewTagForm">
          <h6 class="fw-bold border-bottom pb-2">Generate New Barcode Tag</h6>
          <div class="col-6"><label class="form-label small fw-bold">Tag No</label><input type="text" id="ttId" class="form-control form-control-sm fw-bold" value="TAG-${num}" required /></div>
          <div class="col-6"><label class="form-label small fw-bold">HUID</label><input type="text" id="ttHuid" class="form-control form-control-sm" placeholder="HM916..." /></div>
          <div class="col-12"><label class="form-label small fw-bold">Item</label><select id="ttItem" class="form-select form-select-sm">${d.items.map(it => `<option value="${it.id}">${it.name} (${it.purity})</option>`).join('')}</select></div>
          <div class="col-6"><label class="form-label small fw-bold">Gross Wt (g)</label><input type="number" step="0.001" id="ttGross" class="form-control form-control-sm" value="14.500" required /></div>
          <div class="col-6"><label class="form-label small fw-bold">Stone Wt (g)</label><input type="number" step="0.001" id="ttStone" class="form-control form-control-sm" value="0.500" /></div>
          <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Generate &amp; Save Tag</button></div>
        </form>
      </div>
      <div class="col-md-5">
        <div class="t-card p-3">
          <h6 class="fw-bold border-bottom pb-2">Live Tag Calculation</h6>
          <div id="ttPreview" class="small"></div>
        </div>
      </div>
    </div>
  `;
  function recalc() {
    const it = d.items.find(x => x.id === document.getElementById('ttItem').value);
    const gross = Number(document.getElementById('ttGross').value) || 0;
    const stone = Number(document.getElementById('ttStone').value) || 0;
    const net = C.calcNetWeight(gross, stone);
    const rate = C.getRateForPurity(d, it.metal, it.purity);
    const making = C.calcLabourAmount(it.labourType, it.labourRate, net, net * rate, 1);
    const mrp = Math.round((net * rate + making) * 1.03);
    document.getElementById('ttPreview').innerHTML = `
      <div class="d-flex justify-content-between py-1"><span>Item:</span><strong>${it.name}</strong></div>
      <div class="d-flex justify-content-between py-1"><span>Net Metal Wt:</span><strong class="text-primary">${net.toFixed(3)} g</strong></div>
      <div class="d-flex justify-content-between py-1"><span>Making Charges:</span><strong>${C.formatINR(making)}</strong></div>
      <div class="d-flex justify-content-between py-1 border-top mt-2 pt-2 fs-6"><span>Est. MRP:</span><strong class="text-success">${C.formatINR(mrp)}</strong></div>
    `;
    return { it, gross, stone, net, making, mrp };
  }
  ['ttItem', 'ttGross', 'ttStone'].forEach(id => document.getElementById(id).addEventListener('input', recalc));
  document.getElementById('tNewTagForm').addEventListener('submit', e => {
    e.preventDefault();
    const { it, gross, stone, net, making, mrp } = recalc();
    const id = document.getElementById('ttId').value.trim();
    d.tags.unshift({
      id, barcode: '890100' + num, itemId: it.id, itemName: it.name, metal: it.metal, purity: it.purity,
      grossWeight: gross, stoneWeight: stone, netWeight: net, stoneValue: 0, labourType: it.labourType,
      labourRate: it.labourRate, makingCharges: making, mrp,
      huid: document.getElementById('ttHuid').value.trim().toUpperCase(), hallmark: 'BIS-916',
      status: 'In Stock', branch: d.company.branches[0]?.name || 'Main Showroom', createdAt: today
    });
    window.ERP.Store.save(d);
    window.ERP.TabletUI.toast(`Tag ${id} saved!`);
    setTimeout(() => window.location.href = 'stock.php', 500);
  });
  recalc();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
