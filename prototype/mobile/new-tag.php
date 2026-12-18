<?php
$mActiveTab = 'stock';
$mPageTitle = 'Generate Tag — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="newTag"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.newTag = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc, today = window.ERP.Store.getTodayISO();
  const num = 1001 + d.tags.length;
  body.innerHTML = `
    <div class="m-seg">
      <a href="stock.php">All Tags (${d.tags.length})</a>
      <a href="new-tag.php" class="active">+ Generate Tag</a>
    </div>
    <form class="m-card row g-2" id="mNewTagForm">
      <div class="col-6"><label class="form-label small fw-semibold">Tag No</label><input type="text" id="mtId" class="form-control form-control-sm fw-bold" value="TAG-${num}" required /></div>
      <div class="col-6"><label class="form-label small fw-semibold">HUID</label><input type="text" id="mtHuid" class="form-control form-control-sm" placeholder="HM916..." /></div>
      <div class="col-12">
        <label class="form-label small fw-semibold">Item</label>
        <select id="mtItem" class="form-select form-select-sm">${d.items.map(it => `<option value="${it.id}">${it.name} (${it.purity})</option>`).join('')}</select>
      </div>
      <div class="col-6"><label class="form-label small fw-semibold">Gross Wt (g)</label><input type="number" step="0.001" id="mtGross" class="form-control form-control-sm" value="12.500" required /></div>
      <div class="col-6"><label class="form-label small fw-semibold">Stone Wt (g)</label><input type="number" step="0.001" id="mtStone" class="form-control form-control-sm" value="0.500" /></div>
      <div class="col-12 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Tag to Stock</button></div>
    </form>
  `;
  document.getElementById('mNewTagForm').addEventListener('submit', e => {
    e.preventDefault();
    const it = d.items.find(x => x.id === document.getElementById('mtItem').value);
    const gross = Number(document.getElementById('mtGross').value) || 0;
    const stone = Number(document.getElementById('mtStone').value) || 0;
    const net = C.calcNetWeight(gross, stone);
    const rate = C.getRateForPurity(d, it.metal, it.purity);
    const making = C.calcLabourAmount(it.labourType, it.labourRate, net, net * rate, 1);
    const id = document.getElementById('mtId').value.trim();
    d.tags.unshift({
      id, barcode: '890100' + num, itemId: it.id, itemName: it.name, metal: it.metal, purity: it.purity,
      grossWeight: gross, stoneWeight: stone, netWeight: net, stoneValue: 0, labourType: it.labourType,
      labourRate: it.labourRate, makingCharges: making, mrp: Math.round((net * rate + making) * 1.03),
      huid: document.getElementById('mtHuid').value.trim().toUpperCase(), hallmark: 'BIS-916',
      status: 'In Stock', branch: d.company.branches[0]?.name || 'Main Showroom', createdAt: today
    });
    window.ERP.Store.save(d);
    window.ERP.MobileUI.showToast(`Tag ${id} added (${net.toFixed(3)}g)!`);
    setTimeout(() => window.location.href = 'stock.php', 500);
  });
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
