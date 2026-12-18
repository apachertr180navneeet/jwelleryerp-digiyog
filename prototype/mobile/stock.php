<?php
$mActiveTab = 'stock';
$mPageTitle = 'Tag Stock — SwarnaERP Mobile';
include __DIR__ . '/components/header.php';
?>
<main class="m-body" id="mBody" data-mobile-page="stock"></main>
<script>
window.ERP = window.ERP || {}; window.ERP.MobilePages = window.ERP.MobilePages || {};
window.ERP.MobilePages.stock = function (body) {
  const d = window.ERP.Data, C = window.ERP.Calc;
  body.innerHTML = `
    <div class="m-seg">
      <a href="stock.php" class="active">All Tags (${d.tags.length})</a>
      <a href="new-tag.php">+ Generate Tag</a>
    </div>
    <div class="m-card"><input type="text" id="mTagSearch" class="form-control form-control-sm" placeholder="Search tag, item, HUID..." /></div>
    <div id="mTagList"></div>
  `;
  const drawTags = () => {
    const q = (document.getElementById('mTagSearch').value || '').toLowerCase();
    const list = d.tags.filter(t => !q || [t.id, t.itemName, t.huid, t.barcode].some(v => (v || '').toLowerCase().includes(q)));
    document.getElementById('mTagList').innerHTML = list.map(t => `
      <div class="m-card">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <div class="fw-bold small" style="color:var(--m-navy);">${t.id} • ${t.itemName}</div>
            <div class="text-muted" style="font-size:11px;">${t.purity} • Gross: ${t.grossWeight}g • <strong>Net: ${t.netWeight}g</strong></div>
            <div class="text-muted" style="font-size:11px;">HUID: ${t.huid || 'N/A'} • MRP: ${C.formatINR(t.mrp, 0)}</div>
          </div>
          <span class="badge ${t.status === 'In Stock' ? 'bg-success' : 'bg-secondary'}" style="font-size:10px;">${t.status}</span>
        </div>
      </div>
    `).join('');
  };
  document.getElementById('mTagSearch').addEventListener('input', drawTags);
  drawTags();
};
</script>
<?php include __DIR__ . '/components/footer.php'; ?>
