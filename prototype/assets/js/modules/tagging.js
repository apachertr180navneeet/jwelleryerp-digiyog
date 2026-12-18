/**
 * SwarnaERP - Tagging & Barcode Management Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  const STATUSES = ['In Stock', 'Sold', 'Issued to Karigar', 'Under Repair', 'Returned', 'Cancelled'];

  function statusBadge(st) {
    const map = {
      'In Stock': 'success',
      'Sold': 'primary',
      'Issued to Karigar': 'warning',
      'Under Repair': 'info',
      'Returned': 'secondary',
      'Cancelled': 'danger'
    };
    return `<span class="badge badge-soft-${map[st] || 'secondary'}">${st}</span>`;
  }

  function render(container, sub, param) {
    if (sub === 'new') renderNewTag(container);
    else if (sub === 'bulk') renderBulkTag(container);
    else if (sub === 'transfer') renderTransfer(container);
    else renderTagList(container, param);
  }

  function renderTagList(container, highlightId) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-upc-scan text-primary"></i> Tagging &amp; Barcode Management</h1>
          <p class="page-subtitle">Manage unique jewellery tags, HUID numbers, weights &amp; barcode labels</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('tagging/bulk')"><i class="bi bi-layers me-1"></i>Bulk Generate</button>
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('tagging/transfer')"><i class="bi bi-arrow-left-right me-1"></i>Tag Transfer</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('tagging/new')"><i class="bi bi-plus-lg me-1"></i>Generate New Tag</button>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header flex-wrap gap-2">
          <div class="d-flex gap-2 flex-wrap align-items-center">
            <div class="input-group input-group-sm" style="width:260px;">
              <span class="input-group-text bg-light"><i class="bi bi-upc-scan"></i></span>
              <input type="text" id="tagSearchInput" class="form-control" placeholder="Scan Barcode / Tag / HUID..." value="${highlightId || ''}" />
            </div>
            <select id="tagStatusFilter" class="form-select form-select-sm" style="width:160px;">
              <option value="">All Statuses</option>
              ${STATUSES.map(s => `<option value="${s}">${s}</option>`).join('')}
            </select>
            <select id="tagMetalFilter" class="form-select form-select-sm" style="width:130px;">
              <option value="">All Metals</option>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>
          <span class="small text-muted" id="tagSummaryInfo"></span>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Tag No</th><th>Barcode</th><th>Item Name</th><th>Purity</th>
                <th class="text-end">Gross (g)</th><th class="text-end">Stone (g)</th><th class="text-end">Net Wt (g)</th>
                <th class="text-end">MRP</th><th>HUID</th><th>Status</th><th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody id="tagTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- Tag Details & Status Modal -->
      <div class="modal fade" id="tagDetailModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header py-2 bg-light">
              <h6 class="modal-title fw-bold" id="tdModalTitle">Tag Details</h6>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="tdModalBody"></div>
          </div>
        </div>
      </div>
    `;

    function draw() {
      const q = (document.getElementById('tagSearchInput').value || '').toLowerCase();
      const st = document.getElementById('tagStatusFilter').value;
      const met = document.getElementById('tagMetalFilter').value;

      const list = d.tags.filter(t =>
        (!st || t.status === st) &&
        (!met || t.metal === met) &&
        (!q || [t.id, t.barcode, t.itemName, t.huid].some(v => (v || '').toLowerCase().includes(q)))
      );

      const totNet = list.reduce((s, t) => s + Number(t.netWeight || 0), 0);
      document.getElementById('tagSummaryInfo').textContent = `${list.length} Tag(s) • Total Net Wt: ${totNet.toFixed(3)} g`;

      const tbody = document.getElementById('tagTableBody');
      tbody.innerHTML = list.map(t => `
        <tr class="${highlightId && t.id === highlightId ? 'table-primary' : ''}">
          <td class="fw-bold text-primary">${t.id}</td>
          <td class="tabular-nums small text-muted">${t.barcode}</td>
          <td class="fw-medium">${t.itemName}</td>
          <td>${t.purity}</td>
          <td class="text-end tabular-nums">${Number(t.grossWeight).toFixed(3)}</td>
          <td class="text-end tabular-nums">${Number(t.stoneWeight).toFixed(3)}</td>
          <td class="text-end tabular-nums fw-bold">${Number(t.netWeight).toFixed(3)}</td>
          <td class="text-end tabular-nums">${C.formatINR(t.mrp, 0)}</td>
          <td class="small">${t.huid || '-'}</td>
          <td>${statusBadge(t.status)}</td>
          <td class="text-end text-nowrap">
            <button class="btn btn-sm btn-light border py-0 px-1" title="View / Change Status" data-view-tag="${t.id}"><i class="bi bi-eye"></i></button>
            <button class="btn btn-sm btn-light border py-0 px-1" title="Print Barcode Label" data-print-tag="${t.id}"><i class="bi bi-printer"></i></button>
          </td>
        </tr>
      `).join('');

      tbody.querySelectorAll('[data-view-tag]').forEach(b => b.addEventListener('click', () => openTagDetail(b.dataset.viewTag)));
      tbody.querySelectorAll('[data-print-tag]').forEach(b => b.addEventListener('click', () => printTagLabel(b.dataset.printTag)));
    }

    function openTagDetail(id) {
      const t = d.tags.find(x => x.id === id);
      if (!t) return;
      document.getElementById('tdModalTitle').textContent = `Tag Details: ${t.id}`;
      document.getElementById('tdModalBody').innerHTML = `
        <div class="row g-3">
          <div class="col-md-7 small">
            <table class="table table-sm table-bordered mb-2">
              <tr><th>Item</th><td>${t.itemName}</td></tr>
              <tr><th>Metal / Purity</th><td>${t.metal} (${t.purity})</td></tr>
              <tr><th>Gross / Stone / Net</th><td>${t.grossWeight.toFixed(3)}g / ${t.stoneWeight.toFixed(3)}g / <strong>${t.netWeight.toFixed(3)}g</strong></td></tr>
              <tr><th>Stone Value</th><td>${C.formatINR(t.stoneValue)}</td></tr>
              <tr><th>Making Charges</th><td>${C.formatINR(t.makingCharges)} (${t.labourType} @ ₹${t.labourRate})</td></tr>
              <tr><th>HUID / Hallmark</th><td>${t.huid || '-'} / ${t.hallmark || '-'}</td></tr>
              <tr><th>Branch</th><td>${t.branch}</td></tr>
            </table>
            <div class="d-flex align-items-center gap-2">
              <label class="fw-semibold mb-0">Update Status:</label>
              <select id="tdStatusSelect" class="form-select form-select-sm w-auto">
                ${STATUSES.map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
              <button class="btn btn-sm btn-erp-primary" id="btnUpdateTagStatus">Update</button>
            </div>
          </div>
          <div class="col-md-5 d-flex flex-column align-items-center justify-content-center bg-light p-3 rounded">
            ${buildBarcodeHtml(t)}
            <button class="btn btn-sm btn-outline-primary mt-2" id="btnModalPrintTag"><i class="bi bi-printer me-1"></i>Print Label</button>
          </div>
        </div>
      `;
      const m = bootstrap.Modal.getOrCreateInstance(document.getElementById('tagDetailModal'));
      m.show();
      document.getElementById('btnUpdateTagStatus').addEventListener('click', () => {
        t.status = document.getElementById('tdStatusSelect').value;
        window.ERP.App.saveState();
        m.hide();
        window.ERP.UI.toast(`Tag ${t.id} status updated to ${t.status}`, 'success');
        draw();
      });
      document.getElementById('btnModalPrintTag').addEventListener('click', () => {
        m.hide();
        printTagLabel(t.id);
      });
    }

    document.getElementById('tagSearchInput').addEventListener('input', draw);
    document.getElementById('tagStatusFilter').addEventListener('change', draw);
    document.getElementById('tagMetalFilter').addEventListener('change', draw);
    draw();
  }

  function buildBarcodeHtml(t) {
    const C = window.ERP.Calc;
    return `
      <div class="barcode-label-box">
        <div class="d-flex justify-content-between fw-bold">
          <span>${window.ERP.Data.company.name.substring(0, 18)}</span>
          <span>${t.purity}</span>
        </div>
        <div class="text-truncate fw-semibold">${t.itemName}</div>
        <div class="barcode-bars"></div>
        <div class="d-flex justify-content-between">
          <span>${t.barcode}</span>
          <span>${t.id}</span>
        </div>
        <div class="d-flex justify-content-between border-top mt-1 pt-1">
          <span>GW:${Number(t.grossWeight).toFixed(3)}</span>
          <span>SW:${Number(t.stoneWeight).toFixed(3)}</span>
          <strong>NW:${Number(t.netWeight).toFixed(3)}g</strong>
        </div>
        <div class="d-flex justify-content-between">
          <span>HUID: ${t.huid || 'N/A'}</span>
          <span>MRP: ${C.formatINR(t.mrp, 0)}</span>
        </div>
      </div>
    `;
  }

  function printTagLabel(id) {
    const t = window.ERP.Data.tags.find(x => x.id === id);
    if (!t) return;
    window.ERP.UI.openPrintPreview(`Barcode Label - ${t.id}`, `<div class="d-flex justify-content-center p-4 bg-white">${buildBarcodeHtml(t)}</div>`);
  }

  function renderNewTag(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const nextNum = 1001 + d.tags.length;
    const defaultTagId = 'TAG-' + nextNum;
    const defaultBarcode = '890100' + nextNum;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-plus-circle text-primary"></i> Generate New Tag</h1>
          <p class="page-subtitle">Create tagged inventory with automatic net weight, making &amp; MRP calculation</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('tagging/list')">Back to Tag List</button>
      </div>

      <div class="row g-3">
        <div class="col-lg-8">
          <form class="erp-card" id="newTagForm">
            <div class="erp-card-body">
              <div class="row g-2">
                <div class="col-md-3">
                  <label class="form-label">Unique Tag Number</label>
                  <input type="text" class="form-control form-control-sm fw-bold" id="ntTagId" value="${defaultTagId}" required />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Barcode</label>
                  <input type="text" class="form-control form-control-sm" id="ntBarcode" value="${defaultBarcode}" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Select Item <span class="req-star">*</span></label>
                  <select class="form-select form-select-sm" id="ntItemSelect" required>
                    ${d.items.map(it => `<option value="${it.id}">${it.name} (${it.metal} - ${it.purity})</option>`).join('')}
                  </select>
                </div>

                <div class="col-md-3">
                  <label class="form-label">Metal</label>
                  <input type="text" class="form-control form-control-sm bg-light" id="ntMetal" readonly />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Purity</label>
                  <input type="text" class="form-control form-control-sm bg-light" id="ntPurity" readonly />
                </div>
                <div class="col-md-3">
                  <label class="form-label">HUID Number</label>
                  <input type="text" class="form-control form-control-sm text-uppercase" id="ntHuid" placeholder="e.g. HM916K120" />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Hallmark No</label>
                  <input type="text" class="form-control form-control-sm" id="ntHallmark" value="BIS-916-ZB" />
                </div>

                <div class="col-md-3">
                  <label class="form-label">Gross Weight (g) <span class="req-star">*</span></label>
                  <input type="number" step="0.001" class="form-control form-control-sm fw-bold" id="ntGross" value="15.000" required />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Stone Weight (g)</label>
                  <input type="number" step="0.001" class="form-control form-control-sm" id="ntStoneWt" value="0.500" />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Net Metal Wt (g)</label>
                  <input type="number" step="0.001" class="form-control form-control-sm bg-light fw-bold text-primary" id="ntNetWt" readonly />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Stone Value (₹)</label>
                  <input type="number" step="1" class="form-control form-control-sm" id="ntStoneVal" value="1500" />
                </div>

                <div class="col-md-3">
                  <label class="form-label">Labour Type</label>
                  <select class="form-select form-select-sm" id="ntLabType">
                    <option value="Per Gram">Per Gram</option>
                    <option value="Percentage">Percentage</option>
                    <option value="Fixed">Fixed</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label">Labour Rate</label>
                  <input type="number" step="0.01" class="form-control form-control-sm" id="ntLabRate" value="650" />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Making Charges (₹)</label>
                  <input type="number" step="0.01" class="form-control form-control-sm bg-light fw-semibold" id="ntMaking" readonly />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Est. MRP (incl 3% GST)</label>
                  <input type="number" step="1" class="form-control form-control-sm bg-light fw-bold text-success" id="ntMrp" readonly />
                </div>
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
              <button type="button" class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('tagging/list')">Cancel</button>
              <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Generate &amp; Save Tag</button>
            </div>
          </form>
        </div>

        <div class="col-lg-4">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title"><i class="bi bi-upc me-1"></i> Live Barcode Label Preview</h6></div>
            <div class="erp-card-body d-flex justify-content-center bg-light" id="liveBarcodePreview"></div>
          </div>
        </div>
      </div>
    `;

    function syncFromItem() {
      const it = d.items.find(x => x.id === document.getElementById('ntItemSelect').value);
      if (!it) return;
      document.getElementById('ntMetal').value = it.metal;
      document.getElementById('ntPurity').value = it.purity;
      document.getElementById('ntLabType').value = it.labourType;
      document.getElementById('ntLabRate').value = it.labourRate;
      recalcTag();
    }

    function recalcTag() {
      const metal = document.getElementById('ntMetal').value;
      const purity = document.getElementById('ntPurity').value;
      const gross = Number(document.getElementById('ntGross').value) || 0;
      const stone = Number(document.getElementById('ntStoneWt').value) || 0;
      const net = C.calcNetWeight(gross, stone);
      const rate = C.getRateForPurity(d, metal, purity);
      const metalAmt = C.calcMetalAmount(net, rate);
      const labType = document.getElementById('ntLabType').value;
      const labRate = Number(document.getElementById('ntLabRate').value) || 0;
      const making = C.calcLabourAmount(labType, labRate, net, metalAmt, 1);
      const stoneVal = Number(document.getElementById('ntStoneVal').value) || 0;
      const mrp = Math.round((metalAmt + making + stoneVal) * 1.03);

      document.getElementById('ntNetWt').value = net.toFixed(3);
      document.getElementById('ntMaking').value = making.toFixed(2);
      document.getElementById('ntMrp').value = mrp;

      const it = d.items.find(x => x.id === document.getElementById('ntItemSelect').value);
      document.getElementById('liveBarcodePreview').innerHTML = buildBarcodeHtml({
        id: document.getElementById('ntTagId').value,
        barcode: document.getElementById('ntBarcode').value,
        itemName: it ? it.name : '',
        purity,
        grossWeight: gross,
        stoneWeight: stone,
        netWeight: net,
        huid: document.getElementById('ntHuid').value,
        mrp
      });
    }

    document.getElementById('ntItemSelect').addEventListener('change', syncFromItem);
    ['ntGross', 'ntStoneWt', 'ntStoneVal', 'ntLabType', 'ntLabRate', 'ntHuid', 'ntTagId', 'ntBarcode'].forEach(id => {
      document.getElementById(id).addEventListener('input', recalcTag);
    });

    document.getElementById('newTagForm').addEventListener('submit', e => {
      e.preventDefault();
      const it = d.items.find(x => x.id === document.getElementById('ntItemSelect').value);
      const newTag = {
        id: document.getElementById('ntTagId').value.trim(),
        barcode: document.getElementById('ntBarcode').value.trim(),
        itemId: it.id,
        itemName: it.name,
        metal: it.metal,
        purity: it.purity,
        grossWeight: Number(document.getElementById('ntGross').value) || 0,
        stoneWeight: Number(document.getElementById('ntStoneWt').value) || 0,
        netWeight: Number(document.getElementById('ntNetWt').value) || 0,
        stoneValue: Number(document.getElementById('ntStoneVal').value) || 0,
        labourType: document.getElementById('ntLabType').value,
        labourRate: Number(document.getElementById('ntLabRate').value) || 0,
        makingCharges: Number(document.getElementById('ntMaking').value) || 0,
        mrp: Number(document.getElementById('ntMrp').value) || 0,
        huid: document.getElementById('ntHuid').value.trim().toUpperCase(),
        hallmark: document.getElementById('ntHallmark').value.trim(),
        status: 'In Stock',
        branch: d.company.branches[0]?.name || 'Main Showroom',
        createdAt: window.ERP.Store.getTodayISO()
      };
      d.tags.unshift(newTag);
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Tag ${newTag.id} generated and added to stock!`, 'success');
      window.ERP.Nav.navigate('tagging/list');
    });

    syncFromItem();
  }

  function renderBulkTag(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-layers text-primary"></i> Bulk Tag Generation</h1>
          <p class="page-subtitle">Generate multiple sequential barcode tags in one batch</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('tagging/list')">Back</button>
      </div>
      <form class="erp-card" id="bulkTagForm">
        <div class="erp-card-body">
          <div class="row g-3">
            <div class="col-md-5">
              <label class="form-label">Item</label>
              <select class="form-select form-select-sm" id="btItem">
                ${d.items.map(it => `<option value="${it.id}">${it.name} (${it.purity})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label">Quantity (Tags)</label>
              <input type="number" min="1" max="50" class="form-control form-control-sm" id="btQty" value="5" required />
            </div>
            <div class="col-md-2">
              <label class="form-label">Avg Gross Wt (g)</label>
              <input type="number" step="0.001" class="form-control form-control-sm" id="btGross" value="10.000" required />
            </div>
            <div class="col-md-3">
              <label class="form-label">Avg Stone Wt (g)</label>
              <input type="number" step="0.001" class="form-control form-control-sm" id="btStone" value="0.000" />
            </div>
          </div>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end">
          <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-lightning me-1"></i>Generate Batch Tags</button>
        </div>
      </form>
    `;
    document.getElementById('bulkTagForm').addEventListener('submit', e => {
      e.preventDefault();
      const it = d.items.find(x => x.id === document.getElementById('btItem').value);
      const qty = Math.min(50, Math.max(1, Number(document.getElementById('btQty').value) || 1));
      const gross = Number(document.getElementById('btGross').value) || 0;
      const stone = Number(document.getElementById('btStone').value) || 0;
      const net = C.calcNetWeight(gross, stone);
      const rate = C.getRateForPurity(d, it.metal, it.purity);
      const metalAmt = C.calcMetalAmount(net, rate);
      const making = C.calcLabourAmount(it.labourType, it.labourRate, net, metalAmt, 1);
      const mrp = Math.round((metalAmt + making) * 1.03);

      for (let i = 0; i < qty; i++) {
        const num = 1001 + d.tags.length;
        d.tags.unshift({
          id: 'TAG-' + num,
          barcode: '890100' + num,
          itemId: it.id,
          itemName: it.name,
          metal: it.metal,
          purity: it.purity,
          grossWeight: gross,
          stoneWeight: stone,
          netWeight: net,
          stoneValue: 0,
          labourType: it.labourType,
          labourRate: it.labourRate,
          makingCharges: making,
          mrp,
          huid: '',
          hallmark: 'BIS-916',
          status: 'In Stock',
          branch: d.company.branches[0]?.name || 'Main Showroom',
          createdAt: window.ERP.Store.getTodayISO()
        });
      }
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Generated ${qty} new tags for ${it.name}!`, 'success');
      window.ERP.Nav.navigate('tagging/list');
    });
  }

  function renderTransfer(container) {
    const d = window.ERP.Data;
    const inStock = d.tags.filter(t => t.status === 'In Stock');
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-arrow-left-right text-primary"></i> Tag Branch Transfer</h1>
          <p class="page-subtitle">Move tagged jewellery between showroom branches</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('tagging/list')">Back</button>
      </div>
      <form class="erp-card" id="tagTransferForm">
        <div class="erp-card-body row g-3">
          <div class="col-md-5">
            <label class="form-label">Select Tag (In Stock)</label>
            <select class="form-select form-select-sm" id="trTag">
              ${inStock.map(t => `<option value="${t.id}">${t.id} - ${t.itemName} (${t.netWeight}g) [${t.branch}]</option>`).join('')}
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label">Destination Branch</label>
            <select class="form-select form-select-sm" id="trBranch">
              ${d.company.branches.map(b => `<option value="${b.name}">${b.name}</option>`).join('')}
            </select>
          </div>
          <div class="col-md-3 d-flex align-items-end">
            <button type="submit" class="btn btn-sm btn-erp-primary w-100">Transfer Tag</button>
          </div>
        </div>
      </form>
    `;
    document.getElementById('tagTransferForm').addEventListener('submit', e => {
      e.preventDefault();
      const t = d.tags.find(x => x.id === document.getElementById('trTag').value);
      if (t) {
        t.branch = document.getElementById('trBranch').value;
        window.ERP.App.saveState();
        window.ERP.UI.toast(`Tag ${t.id} transferred to ${t.branch}`, 'success');
        window.ERP.Nav.navigate('tagging/list');
      }
    });
  }

  window.ERP.Modules.tagging = { render };
})();
