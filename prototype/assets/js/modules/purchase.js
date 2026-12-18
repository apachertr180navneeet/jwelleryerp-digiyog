/**
 * SwarnaERP - Purchase Management Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub, param) {
    if (sub === 'new') renderNewPurchase(container);
    else if (sub === 'view') renderPurchaseDetails(container, param);
    else if (sub === 'return') window.ERP.Modules.vouchers.render(container, 'all', 'Purchase Return');
    else renderPurchaseList(container);
  }

  function renderPurchaseList(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-bag-plus text-primary"></i> Purchase Management</h1>
          <p class="page-subtitle">Bullion, gold &amp; silver ornament purchases from suppliers &amp; wholesalers</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('purchase/return')"><i class="bi bi-arrow-return-left me-1"></i>Purchase Return</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('purchase/new')"><i class="bi bi-plus-lg me-1"></i>New Purchase (Alt+P)</button>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header">
          <input type="text" id="purSearch" class="form-control form-control-sm" style="width:260px;" placeholder="Search purchase no, supplier, ref..." />
          <span class="small text-muted">${d.purchases.length} Purchase(s)</span>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr><th>Voucher No</th><th>Date</th><th>Supplier</th><th>Supplier Ref</th><th class="text-end">Net Wt (g)</th><th>Settlement</th><th class="text-end">Total Amount</th><th class="text-end">Actions</th></tr>
            </thead>
            <tbody id="purTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    function draw() {
      const q = (document.getElementById('purSearch').value || '').toLowerCase();
      const list = d.purchases.filter(p => !q || [p.id, p.supplierName, p.invoiceRef].some(v => (v || '').toLowerCase().includes(q)));
      document.getElementById('purTableBody').innerHTML = list.map(p => {
        const net = (p.items || []).reduce((s, i) => s + Number(i.netWeight || 0), 0);
        return `
          <tr>
            <td class="fw-bold text-primary"><a href="#purchase/view/${p.id}" class="text-decoration-none">${p.id}</a></td>
            <td class="tabular-nums">${p.date}</td>
            <td class="fw-semibold">${p.supplierName}</td>
            <td class="small text-muted">${p.invoiceRef || '-'}</td>
            <td class="text-end tabular-nums">${net.toFixed(3)}</td>
            <td><span class="badge badge-soft-secondary">${p.settlementMode}</span></td>
            <td class="text-end tabular-nums fw-bold">${C.formatINR(p.grandTotal)}</td>
            <td class="text-end">
              <button class="btn btn-sm btn-light border py-0 px-1" onclick="ERP.Nav.navigate('purchase/view/${p.id}')"><i class="bi bi-eye"></i></button>
            </td>
          </tr>
        `;
      }).join('');
    }
    document.getElementById('purSearch').addEventListener('input', draw);
    draw();
  }

  function renderNewPurchase(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const suppliers = d.accounts.filter(a => a.group === 'Supplier' || a.group === 'Wholesaler');
    const series = d.settings.voucherSeries.find(v => v.module === 'Purchase Voucher') || { prefix: 'PUR-2627-', nextNumber: d.purchases.length + 1, padding: 3 };
    const purNo = series.prefix + String(series.nextNumber).padStart(series.padding, '0');

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-bag-plus text-primary"></i> New Purchase Voucher</h1>
          <p class="page-subtitle">Record bullion or ornament purchase with touch, stone deduction &amp; GST</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('purchase/list')">Back</button>
      </div>

      <form class="erp-card" id="newPurchaseForm">
        <div class="erp-card-body">
          <div class="row g-2 mb-3">
            <div class="col-md-2">
              <label class="form-label">Voucher No</label>
              <input type="text" class="form-control form-control-sm fw-bold" id="npNo" value="${purNo}" required />
            </div>
            <div class="col-md-2">
              <label class="form-label">Date</label>
              <input type="date" class="form-control form-control-sm" id="npDate" value="${window.ERP.Store.getTodayISO()}" required />
            </div>
            <div class="col-md-4">
              <label class="form-label">Supplier / Wholesaler</label>
              <select class="form-select form-select-sm" id="npSupplier" required>
                ${suppliers.map(s => `<option value="${s.id}">${s.name} (${s.group})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label">Supplier Bill No</label>
              <input type="text" class="form-control form-control-sm" id="npRef" placeholder="e.g. RSB/102" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Settlement Mode</label>
              <select class="form-select form-select-sm" id="npSettle">
                <option value="Bank">Bank</option>
                <option value="Cash">Cash</option>
                <option value="Fine Metal">Fine Metal</option>
                <option value="Credit">Credit (Payable)</option>
              </select>
            </div>
          </div>

          <h6 class="fw-bold small text-uppercase text-muted border-bottom pb-1 mb-2">Item &amp; Weight Details</h6>
          <div class="row g-2">
            <div class="col-md-4">
              <label class="form-label">Item / Bullion Description</label>
              <input type="text" class="form-control form-control-sm" id="npItem" value="24K Gold Bullion Bar (999)" required />
            </div>
            <div class="col-md-2">
              <label class="form-label">Metal</label>
              <select class="form-select form-select-sm" id="npMetal">
                <option value="Gold">Gold</option>
                <option value="Silver">Silver</option>
                <option value="Platinum">Platinum</option>
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label">Purity</label>
              <select class="form-select form-select-sm" id="npPurity">
                ${d.purities.map(p => `<option value="${p.name}" data-touch="${p.touch}">${p.name}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label">Touch (%)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="npTouch" value="99.90" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Rate / Gram (₹)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="npRate" value="${d.rates.gold24k}" />
            </div>

            <div class="col-md-2">
              <label class="form-label">Gross Wt (g)</label>
              <input type="number" step="0.001" class="form-control form-control-sm fw-bold" id="npGross" value="25.000" required />
            </div>
            <div class="col-md-2">
              <label class="form-label">Stone Deduction (g)</label>
              <input type="number" step="0.001" class="form-control form-control-sm" id="npStone" value="0.000" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Net Weight (g)</label>
              <input type="number" step="0.001" class="form-control form-control-sm bg-light fw-bold text-primary" id="npNet" readonly />
            </div>
            <div class="col-md-2">
              <label class="form-label">Labour Charges (₹)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="npLabour" value="0" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Other Charges (₹)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="npOther" value="250" />
            </div>
            <div class="col-md-2">
              <label class="form-label">GST (3%) (₹)</label>
              <input type="number" step="0.01" class="form-control form-control-sm bg-light" id="npGst" readonly />
            </div>
          </div>

          <div class="d-flex justify-content-end mt-3 pt-2 border-top">
            <div class="fs-5 fw-bold text-primary">Grand Total: <span id="npTotal" class="tabular-nums">₹0.00</span></div>
          </div>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
          <button type="button" class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('purchase/list')">Cancel</button>
          <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Post Purchase</button>
        </div>
      </form>
    `;

    function recalc() {
      const gross = Number(document.getElementById('npGross').value) || 0;
      const stone = Number(document.getElementById('npStone').value) || 0;
      const net = C.calcNetWeight(gross, stone);
      const rate = Number(document.getElementById('npRate').value) || 0;
      const lab = Number(document.getElementById('npLabour').value) || 0;
      const oth = Number(document.getElementById('npOther').value) || 0;
      const taxable = C.calcMetalAmount(net, rate) + lab + oth;
      const gst = C.round2(taxable * 0.03);
      const total = C.round2(taxable + gst);
      document.getElementById('npNet').value = net.toFixed(3);
      document.getElementById('npGst').value = gst.toFixed(2);
      document.getElementById('npTotal').textContent = C.formatINR(total);
      return { net, gst, total };
    }

    document.getElementById('npPurity').addEventListener('change', e => {
      const opt = e.target.selectedOptions[0];
      if (opt) document.getElementById('npTouch').value = opt.dataset.touch || 91.6;
      const metal = document.getElementById('npMetal').value;
      document.getElementById('npRate').value = C.getRateForPurity(d, metal, e.target.value);
      recalc();
    });

    ['npGross', 'npStone', 'npRate', 'npLabour', 'npOther'].forEach(id => {
      document.getElementById(id).addEventListener('input', recalc);
    });

    document.getElementById('newPurchaseForm').addEventListener('submit', e => {
      e.preventDefault();
      const sup = d.accounts.find(a => a.id === document.getElementById('npSupplier').value);
      const { net, gst, total } = recalc();
      const id = document.getElementById('npNo').value.trim();
      d.purchases.unshift({
        id,
        date: document.getElementById('npDate').value,
        supplierId: sup.id,
        supplierName: sup.name,
        invoiceRef: document.getElementById('npRef').value.trim(),
        settlementMode: document.getElementById('npSettle').value,
        status: 'Posted',
        items: [{
          itemName: document.getElementById('npItem').value.trim(),
          metal: document.getElementById('npMetal').value,
          purity: document.getElementById('npPurity').value,
          touch: Number(document.getElementById('npTouch').value) || 99.9,
          grossWeight: Number(document.getElementById('npGross').value) || 0,
          stoneWeight: Number(document.getElementById('npStone').value) || 0,
          netWeight: net,
          rate: Number(document.getElementById('npRate').value) || 0,
          labourCharges: Number(document.getElementById('npLabour').value) || 0,
          otherCharges: Number(document.getElementById('npOther').value) || 0,
          gstRate: 3,
          gstAmount: gst,
          total
        }],
        grandTotal: total
      });
      const sObj = d.settings.voucherSeries.find(v => v.module === 'Purchase Voucher');
      if (sObj) sObj.nextNumber += 1;
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Purchase ${id} posted and stock updated!`, 'success');
      window.ERP.Nav.navigate(`purchase/view/${id}`);
    });

    recalc();
  }

  function renderPurchaseDetails(container, id) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const p = d.purchases.find(x => x.id === id) || d.purchases[0];
    if (!p) return;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-bag-check text-primary"></i> Purchase ${p.id}</h1>
          <p class="page-subtitle">Date: ${p.date} &bull; Supplier: ${p.supplierName} &bull; Settlement: ${p.settlementMode}</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-erp-primary" id="btnPrintPur"><i class="bi bi-printer me-1"></i>Print Voucher</button>
          <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('purchase/list')">Back</button>
        </div>
      </div>
      <div class="erp-card" id="purPrintArea">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Item</th><th>Metal / Purity</th><th class="text-end">Touch%</th><th class="text-end">Gross (g)</th><th class="text-end">Stone (g)</th><th class="text-end">Net (g)</th><th class="text-end">Rate</th><th class="text-end">Labour+Oth</th><th class="text-end">GST</th><th class="text-end">Total</th></tr></thead>
            <tbody>
              ${p.items.map(it => `
                <tr>
                  <td class="fw-semibold">${it.itemName}</td>
                  <td>${it.metal} (${it.purity})</td>
                  <td class="text-end">${it.touch}%</td>
                  <td class="text-end tabular-nums">${Number(it.grossWeight).toFixed(3)}</td>
                  <td class="text-end tabular-nums">${Number(it.stoneWeight).toFixed(3)}</td>
                  <td class="text-end tabular-nums fw-bold">${Number(it.netWeight).toFixed(3)}</td>
                  <td class="text-end tabular-nums">${C.formatINR(it.rate)}</td>
                  <td class="text-end tabular-nums">${C.formatINR((it.labourCharges || 0) + (it.otherCharges || 0))}</td>
                  <td class="text-end tabular-nums">${C.formatINR(it.gstAmount)}</td>
                  <td class="text-end tabular-nums fw-bold">${C.formatINR(it.total)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr><td colspan="9" class="text-end">Grand Total:</td><td class="text-end tabular-nums text-primary">${C.formatINR(p.grandTotal)}</td></tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;
    document.getElementById('btnPrintPur').addEventListener('click', () => {
      window.ERP.UI.openPrintPreview(`Purchase Voucher - ${p.id}`, `<div class="print-sheet-a4"><h5 class="fw-bold">${d.company.name}</h5><div class="small mb-2">Purchase Voucher: ${p.id} | Supplier: ${p.supplierName} | Date: ${p.date}</div>${document.getElementById('purPrintArea').innerHTML}</div>`);
    });
  }

  window.ERP.Modules.purchase = { render };
})();
