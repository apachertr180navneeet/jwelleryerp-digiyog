<?php
$iosActiveTab = 'stock';
$iosPageTitle = 'Tags — SwarnaERP iOS';
include __DIR__ . '/components/header.php';
?>
<main class="ios-body" id="iosBody" data-ios-page="stock"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.IosPages = window.ERP.IosPages || {};
window.ERP.IosPages.stock = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <div class="ios-seg">
      <a href="stock.php" class="active">All Tags (${d.tags.length})</a>
      <a href="new-tag.php">+ Generate Tag</a>
    </div>
    <div class="ios-card"><input type="text" id="iTagSearch" class="form-control form-control-sm" placeholder="Search tag, item, HUID..." /></div>
    <div id="iTagList"></div>
  `;
  const drawTags = () => {
    const q = (document.getElementById('iTagSearch').value || '').toLowerCase();
    const list = d.tags.filter(t => !q || [t.id, t.itemName, t.huid, t.barcode].some(v => (v || '').toLowerCase().includes(q)));
    document.getElementById('iTagList').innerHTML = list.map(t => `
      <div class="ios-card">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <div class="fw-bold small" style="color:var(--ios-navy);">${t.id} • ${t.itemName}</div>
            <div class="text-muted" style="font-size:11.5px;">${t.purity} • Gross: ${t.grossWeight}g • <strong>Net: ${t.netWeight}g</strong></div>
            <div class="text-muted" style="font-size:11.5px;">HUID: ${t.huid || 'N/A'} • MRP: ${C.formatINR(t.mrp, 0)}</div>
          </div>
          <span class="badge ${t.status === 'In Stock' ? 'bg-success' : 'bg-secondary'}" style="font-size:10.5px;">${t.status}</span>
        </div>
      </div>
    `).join('');
  };
  document.getElementById('iTagSearch').addEventListener('input', drawTags);
  drawTags();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
