/**
 * SwarnaERP - Item & Product Master Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub) {
    if (sub === 'categories') renderCategoriesMetals(container);
    else if (sub === 'purity') renderPurityStone(container);
    else if (sub === 'labour') renderLabourHuid(container);
    else renderItemMaster(container);
  }

  function renderItemMaster(container) {
    const d = window.ERP.Data;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-gem text-primary"></i> Item Master</h1>
          <p class="page-subtitle">Jewellery product catalogue with default purity, labour &amp; HUID rules</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('items/categories')">Categories &amp; Metals</button>
          <button class="btn btn-sm btn-erp-primary" id="btnAddItem"><i class="bi bi-plus-lg me-1"></i>Add Item</button>
        </div>
      </div>

      <div class="erp-card mb-3">
        <div class="erp-card-header">
          <input type="text" id="itemSearch" class="form-control form-control-sm" style="width:260px;" placeholder="Search item name, code, category..." />
          <select id="itemMetalFilter" class="form-select form-select-sm" style="width:150px;">
            <option value="">All Metals</option>
            ${d.metals.map(m => `<option value="${m.name}">${m.name}</option>`).join('')}
          </select>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Code</th><th>Item Name</th><th>Category</th><th>Metal</th><th>Default Purity</th>
                <th>HUID / HM</th><th>Labour</th><th>Default Stone</th><th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody id="itemTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- Item Add/Edit Modal -->
      <div class="modal fade" id="itemModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <form class="modal-content" id="itemForm">
            <div class="modal-header py-2 bg-light">
              <h6 class="modal-title fw-bold" id="itemModalTitle">Add Item</h6>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <input type="hidden" id="itmId" />
              <div class="row g-2">
                <div class="col-md-6">
                  <label class="form-label">Item Name <span class="req-star">*</span></label>
                  <input type="text" class="form-control form-control-sm" id="itmName" required />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Item Code <span class="req-star">*</span></label>
                  <input type="text" class="form-control form-control-sm" id="itmCode" required />
                </div>
                <div class="col-md-3">
                  <label class="form-label">Category</label>
                  <select class="form-select form-select-sm" id="itmCat">
                    ${d.categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label">Metal Type</label>
                  <select class="form-select form-select-sm" id="itmMetal">
                    ${d.metals.map(m => `<option value="${m.name}">${m.name}</option>`).join('')}
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label">Default Purity</label>
                  <select class="form-select form-select-sm" id="itmPurity">
                    ${d.purities.map(p => `<option value="${p.name}">${p.metal} - ${p.name}</option>`).join('')}
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label">Labour Type</label>
                  <select class="form-select form-select-sm" id="itmLabourType">
                    <option value="Per Gram">Per Gram</option>
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label">Default Labour Rate</label>
                  <input type="number" step="0.01" class="form-control form-control-sm" id="itmLabourRate" value="650" />
                </div>
                <div class="col-md-4">
                  <label class="form-label">Default Stone</label>
                  <select class="form-select form-select-sm" id="itmStone">
                    <option value="None">None</option>
                    ${d.stones.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
                  </select>
                </div>
                <div class="col-md-4">
                  <label class="form-label">Min Stock Alert (g)</label>
                  <input type="number" step="1" class="form-control form-control-sm" id="itmMinStock" value="25" />
                </div>
                <div class="col-md-4 d-flex align-items-end gap-3 pb-1">
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="itmHuid" checked />
                    <label class="form-check-label small" for="itmHuid">HUID Req.</label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="itmHallmark" checked />
                    <label class="form-check-label small" for="itmHallmark">Hallmark Req.</label>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer py-2">
              <button type="button" class="btn btn-sm btn-light border" data-bs-dismiss="modal">Cancel</button>
              <button type="submit" class="btn btn-sm btn-erp-primary">Save Item</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const modalEl = document.getElementById('itemModal');
    const modal = new bootstrap.Modal(modalEl);

    function draw() {
      const q = (document.getElementById('itemSearch').value || '').toLowerCase();
      const met = document.getElementById('itemMetalFilter').value;
      const list = d.items.filter(it => (!met || it.metal === met) && (!q || [it.name, it.code, it.category].some(x => x.toLowerCase().includes(q))));
      const tbody = document.getElementById('itemTableBody');
      tbody.innerHTML = list.map(it => `
        <tr>
          <td class="fw-semibold text-muted">${it.code}</td>
          <td class="fw-semibold">${it.name}</td>
          <td>${it.category}</td>
          <td><span class="badge badge-soft-${it.metal === 'Gold' ? 'warning' : 'secondary'}">${it.metal}</span></td>
          <td>${it.purity}</td>
          <td>
            ${it.huidRequired ? '<span class="badge badge-soft-success">HUID</span>' : ''}
            ${it.hallmarkRequired ? '<span class="badge badge-soft-primary">BIS</span>' : ''}
          </td>
          <td class="tabular-nums">${it.labourType === 'Percentage' ? it.labourRate + '%' : '₹' + it.labourRate + ' (' + it.labourType + ')'}</td>
          <td class="small">${it.defaultStone || 'None'}</td>
          <td class="text-end text-nowrap">
            <button class="btn btn-sm btn-light border py-0 px-1" data-edit-itm="${it.id}"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm btn-light border text-danger py-0 px-1" data-del-itm="${it.id}"><i class="bi bi-trash"></i></button>
          </td>
        </tr>
      `).join('');

      tbody.querySelectorAll('[data-edit-itm]').forEach(b => b.addEventListener('click', () => {
        const it = d.items.find(x => x.id === b.dataset.editItm);
        if (!it) return;
        document.getElementById('itemModalTitle').textContent = 'Edit Item';
        document.getElementById('itmId').value = it.id;
        document.getElementById('itmName').value = it.name;
        document.getElementById('itmCode').value = it.code;
        document.getElementById('itmCat').value = it.category;
        document.getElementById('itmMetal').value = it.metal;
        document.getElementById('itmPurity').value = it.purity;
        document.getElementById('itmLabourType').value = it.labourType;
        document.getElementById('itmLabourRate').value = it.labourRate;
        document.getElementById('itmStone').value = it.defaultStone || 'None';
        document.getElementById('itmMinStock').value = it.minStockGrams || 20;
        document.getElementById('itmHuid').checked = !!it.huidRequired;
        document.getElementById('itmHallmark').checked = !!it.hallmarkRequired;
        modal.show();
      }));

      tbody.querySelectorAll('[data-del-itm]').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.delItm;
        window.ERP.UI.confirm('Delete Item', 'Remove this item from master?', () => {
          d.items = d.items.filter(x => x.id !== id);
          window.ERP.App.saveState();
          window.ERP.UI.toast('Item removed.', 'success');
          draw();
        });
      }));
    }

    document.getElementById('btnAddItem').addEventListener('click', () => {
      document.getElementById('itemForm').reset();
      document.getElementById('itmId').value = '';
      document.getElementById('itemModalTitle').textContent = 'Add New Item';
      document.getElementById('itmCode').value = 'ITM-' + String(d.items.length + 1).padStart(3, '0');
      modal.show();
    });

    document.getElementById('itemForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('itmId').value;
      const obj = {
        id: id || ('ITM-' + String(d.items.length + 10)),
        name: document.getElementById('itmName').value.trim(),
        code: document.getElementById('itmCode').value.trim(),
        category: document.getElementById('itmCat').value,
        metal: document.getElementById('itmMetal').value,
        purity: document.getElementById('itmPurity').value,
        labourType: document.getElementById('itmLabourType').value,
        labourRate: Number(document.getElementById('itmLabourRate').value) || 0,
        defaultStone: document.getElementById('itmStone').value,
        minStockGrams: Number(document.getElementById('itmMinStock').value) || 0,
        huidRequired: document.getElementById('itmHuid').checked,
        hallmarkRequired: document.getElementById('itmHallmark').checked
      };
      if (id) {
        const idx = d.items.findIndex(x => x.id === id);
        d.items[idx] = obj;
      } else {
        d.items.push(obj);
      }
      window.ERP.App.saveState();
      modal.hide();
      window.ERP.UI.toast('Item saved successfully.', 'success');
      draw();
    });

    document.getElementById('itemSearch').addEventListener('input', draw);
    document.getElementById('itemMetalFilter').addEventListener('change', draw);
    draw();
  }

  function renderCategoriesMetals(container) {
    const d = window.ERP.Data;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-tags text-primary"></i> Item Category &amp; Metal Master</h1>
          <p class="page-subtitle">HSN codes, jewellery categories and metal definitions</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('items/master')">Back to Item Master</button>
      </div>
      <div class="row g-3">
        <div class="col-lg-7">
          <div class="erp-card">
            <div class="erp-card-header">
              <h6 class="erp-card-title">Item Categories</h6>
              <form id="addCatForm" class="d-flex gap-1">
                <input type="text" id="newCatName" class="form-control form-control-sm" placeholder="Category Name" required style="width:150px;" />
                <input type="text" id="newCatHsn" class="form-control form-control-sm" placeholder="HSN" value="7113" style="width:70px;" />
                <button type="submit" class="btn btn-sm btn-erp-primary">Add</button>
              </form>
            </div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Code</th><th>Category Name</th><th>HSN Code</th><th>Status</th></tr></thead>
              <tbody>
                ${d.categories.map(c => `<tr><td>${c.code}</td><td class="fw-semibold">${c.name}</td><td>${c.hsn}</td><td><span class="badge badge-soft-success">Active</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Metal Master</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Code</th><th>Metal</th><th>Unit</th><th>Status</th></tr></thead>
              <tbody>
                ${d.metals.map(m => `<tr><td>${m.code}</td><td class="fw-semibold">${m.name}</td><td>${m.unit}</td><td><span class="badge badge-soft-success">Active</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.getElementById('addCatForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('newCatName').value.trim();
      const hsn = document.getElementById('newCatHsn').value.trim();
      d.categories.push({ id: 'CAT-' + (d.categories.length + 1), name, code: name.substring(0, 3).toUpperCase(), hsn, active: true });
      window.ERP.App.saveState();
      window.ERP.UI.toast('Category added.', 'success');
      renderCategoriesMetals(container);
    });
  }

  function renderPurityStone(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-award text-primary"></i> Purity &amp; Stone Master</h1>
          <p class="page-subtitle">Carat / Touch percentages and gemstone rate configurations</p>
        </div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Purity Master</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Metal</th><th>Purity</th><th class="text-end">Karat</th><th class="text-end">Touch %</th><th class="text-end">Current Rate</th></tr></thead>
              <tbody>
                ${d.purities.map(p => `
                  <tr>
                    <td>${p.metal}</td>
                    <td class="fw-semibold">${p.name}</td>
                    <td class="text-end">${p.karat || '-'}</td>
                    <td class="text-end tabular-nums">${p.touch.toFixed(2)}%</td>
                    <td class="text-end tabular-nums fw-semibold">${C.formatINR(d.rates[p.rateKey] || 0)}/g</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Stone / Diamond Master</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Stone Name</th><th>Unit</th><th class="text-end">Rate / Unit</th><th class="text-end">Grams / Unit</th></tr></thead>
              <tbody>
                ${d.stones.map(s => `
                  <tr>
                    <td class="fw-semibold">${s.name}</td>
                    <td>${s.unit}</td>
                    <td class="text-end tabular-nums">${C.formatINR(s.ratePerUnit)}</td>
                    <td class="text-end tabular-nums">${s.weightGramsPerUnit.toFixed(2)} g</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderLabourHuid(container) {
    const d = window.ERP.Data;
    const h = d.huidConfig;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-patch-check text-primary"></i> Labour Charge &amp; HUID / Hallmark Configuration</h1>
          <p class="page-subtitle">Standard making charge rules and BIS HUID compliance settings</p>
        </div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Labour Charge Master</h6></div>
            <table class="table table-sm erp-table">
              <thead><tr><th>Rule Name</th><th>Calculation Type</th><th class="text-end">Rate</th></tr></thead>
              <tbody>
                ${d.labourMasters.map(l => `
                  <tr>
                    <td class="fw-semibold">${l.name}</td>
                    <td><span class="badge badge-soft-primary">${l.type}</span></td>
                    <td class="text-end tabular-nums fw-semibold">${l.type === 'Percentage' ? l.rate + '%' : '₹' + l.rate}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-lg-6">
          <form class="erp-card" id="huidConfigForm">
            <div class="erp-card-header"><h6 class="erp-card-title">HUID / BIS Hallmark Configuration</h6></div>
            <div class="erp-card-body">
              <div class="mb-2 form-check">
                <input type="checkbox" class="form-check-input" id="cfgHmReq" ${h.hallmarkMandatory ? 'checked' : ''} />
                <label class="form-check-label small fw-semibold" for="cfgHmReq">Hallmark Mandatory on Gold Jewellery</label>
              </div>
              <div class="mb-2">
                <label class="form-label">HUID Mandatory Above Weight (Grams)</label>
                <input type="number" step="0.1" class="form-control form-control-sm" id="cfgHuidGrams" value="${h.huidMandatoryAboveGrams}" />
              </div>
              <div class="mb-2">
                <label class="form-label">Assaying &amp; Hallmarking Center</label>
                <input type="text" class="form-control form-control-sm" id="cfgHmCenter" value="${h.hallmarkCenterName}" />
              </div>
              <div class="mb-2">
                <label class="form-label">Default Hallmark Charge / Piece (₹)</label>
                <input type="number" class="form-control form-control-sm" id="cfgHmCharge" value="${h.defaultHallmarkChargePerPiece}" />
              </div>
            </div>
            <div class="erp-card-header border-top border-bottom-0 justify-content-end">
              <button type="submit" class="btn btn-sm btn-erp-primary">Save HUID Config</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.getElementById('huidConfigForm').addEventListener('submit', e => {
      e.preventDefault();
      h.hallmarkMandatory = document.getElementById('cfgHmReq').checked;
      h.huidMandatoryAboveGrams = Number(document.getElementById('cfgHuidGrams').value) || 2;
      h.hallmarkCenterName = document.getElementById('cfgHmCenter').value.trim();
      h.defaultHallmarkChargePerPiece = Number(document.getElementById('cfgHmCharge').value) || 45;
      window.ERP.App.saveState();
      window.ERP.UI.toast('HUID & Hallmark settings saved.', 'success');
    });
  }

  window.ERP.Modules.items = { render };
})();
