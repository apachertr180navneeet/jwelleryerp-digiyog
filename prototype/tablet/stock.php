<?php
$tActiveTab = 'stock';
$tPageTitle = 'Tag Stock — SwarnaERP Tablet';
include __DIR__ . '/components/header.php';
?>
<main class="t-content" id="tContent" data-tablet-page="stock"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.TabletPages = window.ERP.TabletPages || {};
window.ERP.TabletPages.stock = function (el) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  el.innerHTML = `
    <div class="t-card">
      <div class="t-card-hdr flex-wrap gap-2">
        <span>All Jewellery Tags (${d.tags.length})</span>
        <div class="d-flex gap-2">
          <input type="text" id="tStockQ" class="form-control form-control-sm" style="width:200px;" placeholder="Search tag, HUID..." />
          <a href="new-tag.php" class="btn btn-gold btn-sm">+ New Tag</a>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table table-sm mb-0 align-middle">
          <thead class="table-light"><tr><th>Tag</th><th>Item</th><th>Purity</th><th class="text-end">Gross</th><th class="text-end">Net</th><th class="text-end">MRP</th><th>HUID</th><th>Status</th></tr></thead>
          <tbody id="tStockBody"></tbody>
        </table>
      </div>
    </div>
  `;
  function draw() {
    const q = (document.getElementById('tStockQ').value || '').toLowerCase();
    const list = d.tags.filter(t => !q || [t.id, t.itemName, t.huid].some(v => (v || '').toLowerCase().includes(q)));
    document.getElementById('tStockBody').innerHTML = list.map(t => `
      <tr>
        <td class="fw-bold">${t.id}</td><td>${t.itemName}</td><td>${t.purity}</td>
        <td class="text-end">${t.grossWeight.toFixed(3)}g</td><td class="text-end fw-bold">${t.netWeight.toFixed(3)}g</td>
        <td class="text-end">${C.formatINR(t.mrp, 0)}</td><td>${t.huid || '-'}</td>
        <td><span class="badge ${t.status === 'In Stock' ? 'bg-success' : 'bg-secondary'}">${t.status}</span></td>
      </tr>
    `).join('');
  }
  document.getElementById('tStockQ').addEventListener('input', draw);
  draw();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
