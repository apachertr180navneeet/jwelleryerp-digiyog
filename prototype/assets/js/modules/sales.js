/**
 * SwarnaERP - Retail Sales & Billing Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub, param) {
    if (sub === 'new' || sub === 'edit') renderInvoiceForm(container, sub === 'edit' ? param : null);
    else if (sub === 'view') renderInvoiceDetails(container, param);
    else if (sub === 'return') window.ERP.Modules.vouchers.render(container, 'all', 'Sales Return');
    else renderSalesList(container);
  }

  function renderSalesList(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-receipt text-primary"></i> Retail Sales &amp; Billing</h1>
          <p class="page-subtitle">Manage GST jewellery tax invoices, drafts &amp; prints</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('sales/return')"><i class="bi bi-arrow-return-left me-1"></i>Sales Return</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('sales/new')"><i class="bi bi-plus-lg me-1"></i>New Sales Invoice (Alt+S)</button>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-header">
          <input type="text" id="salesSearch" class="form-control form-control-sm" style="width:260px;" placeholder="Search invoice no, customer, mobile..." />
          <span class="small text-muted">${d.sales.length} Invoice(s)</span>
        </div>
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Invoice No</th><th>Date</th><th>Customer</th><th>Mobile</th>
                <th class="text-end">Items</th><th class="text-end">Net Wt (g)</th>
                <th>Payment</th><th>Status</th><th class="text-end">Grand Total</th><th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody id="salesTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    function draw() {
      const q = (document.getElementById('salesSearch').value || '').toLowerCase();
      const list = d.sales.filter(s => !q || [s.id, s.customerName, s.mobile].some(v => (v || '').toLowerCase().includes(q)));
      const tbody = document.getElementById('salesTableBody');
      tbody.innerHTML = list.map(s => {
        const netWt = (s.items || []).reduce((sum, i) => sum + Number(i.netWeight || 0), 0);
        return `
          <tr>
            <td class="fw-bold text-primary"><a href="#sales/view/${s.id}" class="text-decoration-none">${s.id}</a></td>
            <td class="tabular-nums">${s.date}</td>
            <td class="fw-semibold">${s.customerName}</td>
            <td class="tabular-nums">${s.mobile || '-'}</td>
            <td class="text-end">${(s.items || []).length}</td>
            <td class="text-end tabular-nums">${netWt.toFixed(3)}</td>
            <td><span class="badge badge-soft-secondary">${s.paymentMode}</span></td>
            <td><span class="badge badge-soft-${s.status === 'Draft' ? 'warning' : 'success'}">${s.status}</span></td>
            <td class="text-end tabular-nums fw-bold">${C.formatINR(s.grandTotal)}</td>
            <td class="text-end text-nowrap">
              <button class="btn btn-sm btn-light border py-0 px-1" title="View" onclick="ERP.Nav.navigate('sales/view/${s.id}')"><i class="bi bi-eye"></i></button>
              ${s.status === 'Draft' ? `<button class="btn btn-sm btn-light border py-0 px-1" title="Edit Draft" onclick="ERP.Nav.navigate('sales/edit/${s.id}')"><i class="bi bi-pencil"></i></button>` : ''}
              <button class="btn btn-sm btn-light border py-0 px-1" title="Print A4" data-print-a4="${s.id}"><i class="bi bi-printer"></i></button>
              <button class="btn btn-sm btn-light border py-0 px-1" title="Thermal Receipt" data-print-th="${s.id}"><i class="bi bi-receipt-cutoff"></i></button>
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-print-a4]').forEach(b => b.addEventListener('click', () => printInvoice(b.dataset.printA4, 'a4')));
      tbody.querySelectorAll('[data-print-th]').forEach(b => b.addEventListener('click', () => printInvoice(b.dataset.printTh, 'thermal')));
    }

    document.getElementById('salesSearch').addEventListener('input', draw);
    draw();
  }

  function renderInvoiceForm(container, editId) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const existing = editId ? d.sales.find(s => s.id === editId) : null;
    const customers = d.accounts.filter(a => a.group === 'Customer');
    const inStockTags = d.tags.filter(t => t.status === 'In Stock');

    const series = d.settings.voucherSeries.find(v => v.module === 'Sales Invoice') || { prefix: 'INV-2627-', nextNumber: d.sales.length + 1, padding: 3 };
    const defaultInvNo = existing ? existing.id : (series.prefix + String(series.nextNumber).padStart(series.padding, '0'));

    let lines = existing ? JSON.parse(JSON.stringify(existing.items)) : [];
    let payments = existing && existing.payments ? JSON.parse(JSON.stringify(existing.payments)) : [{ mode: 'Cash', amount: 0 }];

    container.innerHTML = `
      <div class="page-header mb-2">
        <div>
          <h1 class="page-title"><i class="bi bi-calculator text-primary"></i> ${existing ? 'Edit Draft POS: ' + existing.id : 'Retail Jewellery POS Billing'}</h1>
          <p class="page-subtitle">Scan barcode or tap in-stock tags to add to cart &bull; Automatic weight, making &amp; 3% GST</p>
        </div>
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <span class="badge badge-soft-warning">22K: ₹${Number(d.rates.gold22k).toLocaleString('en-IN')}/g</span>
          <span class="badge badge-soft-secondary">Ag 999: ₹${Number(d.rates.silver999).toFixed(2)}/g</span>
          <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('sales/list')"><i class="bi bi-list-ul me-1"></i>Sales List</button>
        </div>
      </div>

      <form id="salesInvoiceForm">
        <div class="row g-3 align-items-start">
          <!-- LEFT PANE: Scanner, Quick Tag Shelf & Cart Table -->
          <div class="col-xl-8">
            <!-- Barcode Scanner & Manual Entry Bar -->
            <div class="erp-card mb-3">
              <div class="erp-card-body py-2">
                <div class="row g-2 align-items-center">
                  <div class="col-md-7">
                    <div class="input-group">
                      <span class="input-group-text" style="background:var(--erp-primary);color:var(--erp-gold);border-color:var(--erp-primary);"><i class="bi bi-upc-scan"></i></span>
                      <input type="text" id="siTagScan" class="form-control form-control-sm fw-semibold" placeholder="Scan Tag / Barcode / HUID (e.g. TAG-1001) & press Enter..." list="inStockTagsList" autocomplete="off" />
                      <datalist id="inStockTagsList">
                        ${inStockTags.map(t => `<option value="${t.id}">${t.itemName} (${t.netWeight}g)</option>`).join('')}
                      </datalist>
                      <button type="button" class="btn btn-sm btn-erp-primary px-3" id="btnScanAddTag"><i class="bi bi-plus-lg me-1"></i>Add</button>
                    </div>
                  </div>
                  <div class="col-md-5 d-flex gap-2 justify-content-md-end">
                    <button type="button" class="btn btn-sm btn-outline-primary flex-fill flex-md-grow-0" id="btnAddManualLine"><i class="bi bi-pencil-square me-1"></i>Manual Item</button>
                    <button type="button" class="btn btn-sm btn-outline-danger" id="btnClearPosCart" title="Clear Cart"><i class="bi bi-trash"></i></button>
                  </div>
                </div>
              </div>

              <!-- Touch-Friendly In-Stock Tag Shelf -->
              ${inStockTags.length ? `
              <div class="px-3 py-2 border-top" style="background:#F8F5ED;">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="small fw-bold text-uppercase" style="font-size:11px;letter-spacing:0.4px;"><i class="bi bi-grid-3x3-gap text-warning me-1"></i>Quick Tap In-Stock Tags (${inStockTags.length})</span>
                  <input type="text" id="posShelfFilter" class="form-control form-control-sm" style="width:180px;height:26px;font-size:11.5px;" placeholder="Filter tags..." />
                </div>
                <div class="row g-2" id="posTagShelf" style="max-height:175px;overflow-y:auto;">
                  ${inStockTags.map(t => `
                    <div class="col-6 col-md-4 col-lg-3 pos-shelf-col" data-q="${(t.id + ' ' + t.itemName + ' ' + t.purity).toLowerCase()}">
                      <button type="button" class="btn btn-light border w-100 text-start p-2 quick-tag-chip" data-tag-chip="${t.id}" style="border-radius:8px;background:#fff;">
                        <div class="d-flex justify-content-between align-items-center">
                          <span class="fw-bold text-primary" style="font-size:11.5px;">${t.id}</span>
                          <span class="badge badge-soft-warning" style="font-size:9.5px;">${t.purity.split(' ')[0]}</span>
                        </div>
                        <div class="text-truncate fw-semibold mt-1" style="font-size:11.5px;">${t.itemName}</div>
                        <div class="d-flex justify-content-between text-muted mt-1" style="font-size:10.5px;">
                          <span>${Number(t.netWeight).toFixed(2)}g</span>
                          <strong class="text-dark">${C.formatINR(t.mrp, 0)}</strong>
                        </div>
                      </button>
                    </div>
                  `).join('')}
                </div>
              </div>` : ''}
            </div>

            <!-- POS Cart Table -->
            <div class="erp-card">
              <div class="erp-card-header">
                <h6 class="erp-card-title"><i class="bi bi-cart3 text-warning"></i> Billing Cart <span class="badge badge-soft-primary ms-1" id="posCartCount">0 Items</span></h6>
                <span class="small text-muted">GST: ${d.settings.gst.jewelleryGstPercent}% (CGST 1.5% + SGST 1.5%)</span>
              </div>
              <div class="table-responsive">
                <table class="table table-sm erp-table align-middle">
                  <thead>
                    <tr>
                      <th style="min-width:165px;">Tag / Item Name</th>
                      <th>Purity</th>
                      <th style="width:55px;">Pcs</th>
                      <th style="width:80px;">Gross</th>
                      <th style="width:75px;">Stone</th>
                      <th style="width:75px;">Net (g)</th>
                      <th style="width:82px;">Rate/g</th>
                      <th style="width:82px;">Labour</th>
                      <th style="width:75px;">Stone ₹</th>
                      <th style="width:70px;">Disc ₹</th>
                      <th class="text-end" style="width:100px;">Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody id="siLinesBody"></tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- RIGHT PANE: Sticky POS Checkout Terminal -->
          <div class="col-xl-4">
            <div class="erp-card mb-3" style="position:sticky;top:66px;">
              <div class="erp-card-header" style="background:var(--erp-primary);color:#fff;border-bottom:2px solid var(--erp-gold);">
                <h6 class="erp-card-title text-white mb-0"><i class="bi bi-receipt-cutoff text-warning"></i> Checkout Terminal</h6>
                <span class="badge" style="background:rgba(212,175,55,0.2);color:#FDE68A;">${defaultInvNo}</span>
              </div>

              <div class="erp-card-body">
                <!-- Invoice Meta & Customer -->
                <div class="row g-2 mb-3 pb-2 border-bottom">
                  <div class="col-6">
                    <label class="form-label">Invoice No</label>
                    <input type="text" class="form-control form-control-sm fw-bold" id="siNo" value="${defaultInvNo}" required />
                  </div>
                  <div class="col-6">
                    <label class="form-label">Date</label>
                    <input type="date" class="form-control form-control-sm" id="siDate" value="${existing ? existing.date : window.ERP.Store.getTodayISO()}" required />
                  </div>
                  <div class="col-12">
                    <label class="form-label">Customer <span class="req-star">*</span></label>
                    <div class="input-group input-group-sm">
                      <select class="form-select form-select-sm" id="siCustomer" required>
                        ${customers.map(c => `<option value="${c.id}" ${existing && existing.customerId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                      </select>
                      <button type="button" class="btn btn-outline-secondary" title="Add New Customer" onclick="ERP.Nav.navigate('accounts/new')"><i class="bi bi-person-plus"></i></button>
                    </div>
                  </div>
                  <div class="col-6">
                    <label class="form-label">Mobile</label>
                    <input type="text" class="form-control form-control-sm" id="siMobile" />
                  </div>
                  <div class="col-6">
                    <label class="form-label">GSTIN</label>
                    <input type="text" class="form-control form-control-sm text-uppercase" id="siGstin" />
                  </div>
                  <div class="col-12">
                    <input type="text" class="form-control form-control-sm" id="siAddress" placeholder="Billing Address" />
                  </div>
                </div>

                <!-- Grand Total Display Banner -->
                <div class="p-3 rounded-3 mb-3 text-white" style="background:var(--erp-primary);border-left:4px solid var(--erp-gold);">
                  <div class="d-flex justify-content-between small opacity-75">
                    <span>Taxable: <strong id="sumTaxable" class="tabular-nums">₹0.00</strong></span>
                    <span>GST (3%): <strong id="sumGst" class="tabular-nums">₹0.00</strong></span>
                  </div>
                  <div class="d-flex justify-content-between align-items-baseline mt-2">
                    <span class="small fw-semibold text-uppercase" style="color:#E5C86B;">Grand Total</span>
                    <span id="sumGrandTotal" class="fs-3 fw-bold tabular-nums" style="color:var(--erp-gold);">₹0.00</span>
                  </div>
                  <div class="small text-end opacity-75" style="font-size:11px;">Discount: <span id="sumDiscount">₹0.00</span></div>
                </div>

                <!-- Adjustments -->
                <div class="row g-2 mb-3 small">
                  <div class="col-6">
                    <label class="form-label">Advance Adj. (₹)</label>
                    <input type="number" step="1" id="siAdvanceAdj" class="form-control form-control-sm text-end" value="${existing ? existing.advanceAdjusted || 0 : 0}" />
                  </div>
                  <div class="col-6">
                    <label class="form-label">Round Off (₹)</label>
                    <input type="number" step="0.01" id="siRoundOff" class="form-control form-control-sm text-end" value="${existing ? existing.roundOff || 0 : 0}" />
                  </div>
                </div>

                <!-- Quick Payment Modes -->
                <div class="mb-3">
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <label class="form-label mb-0">Payment Mode</label>
                    <button type="button" class="btn btn-sm btn-link p-0 text-decoration-none small" id="btnAddPayRow">+ Split Payment</button>
                  </div>
                  <div class="btn-group btn-group-sm w-100 mb-2" role="group">
                    ${['Cash', 'UPI', 'Card', 'Bank'].map(m => `<button type="button" class="btn btn-outline-secondary pos-quick-pay" data-pmode="${m}">${m}</button>`).join('')}
                  </div>
                  <div id="siPaymentsArea"></div>
                </div>

                <!-- Checkout Actions -->
                <div class="d-grid gap-2">
                  <button type="submit" class="btn btn-erp-primary py-2 fw-bold"><i class="bi bi-check-circle me-1"></i>Post &amp; Print Invoice</button>
                  <button type="button" class="btn btn-sm btn-outline-secondary" id="btnSaveDraft"><i class="bi bi-file-earmark me-1"></i>Save as Draft</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    `;

    function syncCustomer() {
      const cust = d.accounts.find(a => a.id === document.getElementById('siCustomer').value);
      if (!cust) return;
      document.getElementById('siMobile').value = cust.mobile || '';
      document.getElementById('siGstin').value = cust.gstin || '';
      document.getElementById('siAddress').value = [cust.address, cust.city, cust.state].filter(Boolean).join(', ');
    }

    function addTagToLines(query) {
      const q = (query || '').trim().toLowerCase();
      if (!q) return;
      const t = d.tags.find(x => x.id.toLowerCase() === q || x.barcode.toLowerCase() === q);
      if (!t) {
        window.ERP.UI.toast(`Tag/Barcode "${query}" not found.`, 'danger');
        return;
      }
      if (t.status !== 'In Stock') {
        window.ERP.UI.toast(`Tag ${t.id} is currently "${t.status}", not In Stock!`, 'warning');
        return;
      }
      if (lines.some(l => l.tagId === t.id)) {
        window.ERP.UI.toast(`Tag ${t.id} is already added to this invoice.`, 'warning');
        return;
      }
      const rate = C.getRateForPurity(d, t.metal, t.purity);
      lines.push(C.calcSalesLine({
        tagId: t.id,
        itemName: t.itemName,
        metal: t.metal,
        purity: t.purity,
        huid: t.huid,
        pcs: 1,
        grossWeight: t.grossWeight,
        stoneWeight: t.stoneWeight,
        metalRate: rate,
        labourType: t.labourType,
        labourRate: t.labourRate,
        stoneValue: t.stoneValue,
        discount: 0,
        gstRate: d.settings.gst.jewelleryGstPercent
      }));
      document.getElementById('siTagScan').value = '';
      renderLines();
    }

    function renderLines() {
      const badge = document.getElementById('posCartCount');
      if (badge) badge.textContent = `${lines.length} Item(s)`;
      const tbody = document.getElementById('siLinesBody');
      if (!lines.length) {
        tbody.innerHTML = `<tr><td colspan="12" class="text-center text-muted py-3">Scan a Tag/Barcode above or click "Add Manual Item" to begin billing.</td></tr>`;
        recalcTotals();
        return;
      }
      lines = lines.map(l => C.calcSalesLine(l));
      tbody.innerHTML = lines.map((l, idx) => `
        <tr>
          <td>
            <input type="text" class="form-control form-control-sm fw-semibold ln-name" data-idx="${idx}" value="${l.itemName}" />
            <div class="text-muted" style="font-size:10px;">${l.tagId ? 'Tag: ' + l.tagId : 'Manual'} ${l.huid ? '• HUID: ' + l.huid : ''}</div>
          </td>
          <td>
            <select class="form-select form-select-sm ln-purity" data-idx="${idx}">
              ${d.purities.map(p => `<option value="${p.name}" ${l.purity === p.name ? 'selected' : ''}>${p.name}</option>`).join('')}
            </select>
          </td>
          <td><input type="number" class="form-control form-control-sm text-end ln-pcs" data-idx="${idx}" value="${l.pcs}" min="1" /></td>
          <td><input type="number" step="0.001" class="form-control form-control-sm text-end ln-gross" data-idx="${idx}" value="${l.grossWeight}" /></td>
          <td><input type="number" step="0.001" class="form-control form-control-sm text-end ln-stone" data-idx="${idx}" value="${l.stoneWeight}" /></td>
          <td class="text-end tabular-nums fw-bold text-primary">${l.netWeight.toFixed(3)}</td>
          <td><input type="number" step="0.01" class="form-control form-control-sm text-end ln-rate" data-idx="${idx}" value="${l.metalRate}" /></td>
          <td>
            <input type="number" step="0.01" class="form-control form-control-sm text-end ln-lab" data-idx="${idx}" value="${l.labourAmount}" title="Override Labour ₹" />
          </td>
          <td><input type="number" step="1" class="form-control form-control-sm text-end ln-stoneval" data-idx="${idx}" value="${l.stoneValue}" /></td>
          <td><input type="number" step="1" class="form-control form-control-sm text-end ln-disc" data-idx="${idx}" value="${l.discount}" /></td>
          <td class="text-end tabular-nums fw-bold">${C.formatINR(l.lineTotal)}</td>
          <td><button type="button" class="btn btn-sm btn-link text-danger p-0" data-rm-line="${idx}"><i class="bi bi-x-circle"></i></button></td>
        </tr>
      `).join('');

      tbody.querySelectorAll('input, select').forEach(el => {
        el.addEventListener('change', () => {
          const i = Number(el.dataset.idx);
          const ln = lines[i];
          if (el.classList.contains('ln-name')) ln.itemName = el.value;
          if (el.classList.contains('ln-purity')) {
            ln.purity = el.value;
            const pObj = d.purities.find(p => p.name === el.value);
            if (pObj) {
              ln.metal = pObj.metal;
              ln.metalRate = C.getRateForPurity(d, pObj.metal, pObj.name);
            }
          }
          if (el.classList.contains('ln-pcs')) ln.pcs = Number(el.value) || 1;
          if (el.classList.contains('ln-gross')) ln.grossWeight = Number(el.value) || 0;
          if (el.classList.contains('ln-stone')) ln.stoneWeight = Number(el.value) || 0;
          if (el.classList.contains('ln-rate')) ln.metalRate = Number(el.value) || 0;
          if (el.classList.contains('ln-lab')) ln.labourOverride = Number(el.value) || 0;
          if (el.classList.contains('ln-stoneval')) ln.stoneValue = Number(el.value) || 0;
          if (el.classList.contains('ln-disc')) ln.discount = Number(el.value) || 0;
          renderLines();
        });
      });

      tbody.querySelectorAll('[data-rm-line]').forEach(b => b.addEventListener('click', () => {
        lines.splice(Number(b.dataset.rmLine), 1);
        renderLines();
      }));

      recalcTotals();
    }

    function recalcTotals() {
      const taxable = lines.reduce((s, l) => s + l.metalAmount + l.labourAmount + l.stoneValue, 0);
      const disc = lines.reduce((s, l) => s + l.discount, 0);
      const gst = lines.reduce((s, l) => s + l.gstAmount, 0);
      const adv = Number(document.getElementById('siAdvanceAdj').value) || 0;
      const rnd = Number(document.getElementById('siRoundOff').value) || 0;
      const grand = Math.max(0, C.round2(taxable - disc + gst - adv + rnd));

      document.getElementById('sumTaxable').textContent = C.formatINR(taxable);
      document.getElementById('sumDiscount').textContent = C.formatINR(disc);
      document.getElementById('sumGst').textContent = C.formatINR(gst);
      document.getElementById('sumGrandTotal').textContent = C.formatINR(grand);

      if (payments.length === 1 && !existing) {
        payments[0].amount = grand;
      }
      renderPayments();
      return grand;
    }

    function renderPayments() {
      const area = document.getElementById('siPaymentsArea');
      area.innerHTML = payments.map((p, idx) => `
        <div class="row g-2 mb-2 align-items-center">
          <div class="col-5">
            <select class="form-select form-select-sm pay-mode" data-idx="${idx}">
              ${['Cash', 'UPI', 'Bank', 'Card', 'Cheque'].map(m => `<option value="${m}" ${p.mode === m ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div class="col-5">
            <input type="number" step="0.01" class="form-control form-control-sm text-end pay-amt" data-idx="${idx}" value="${p.amount}" />
          </div>
          <div class="col-2 text-end">
            ${payments.length > 1 ? `<button type="button" class="btn btn-sm btn-link text-danger p-0" data-rm-pay="${idx}"><i class="bi bi-trash"></i></button>` : ''}
          </div>
        </div>
      `).join('');

      area.querySelectorAll('.pay-mode').forEach(s => s.addEventListener('change', () => { payments[s.dataset.idx].mode = s.value; }));
      area.querySelectorAll('.pay-amt').forEach(inp => inp.addEventListener('change', () => { payments[inp.dataset.idx].amount = Number(inp.value) || 0; }));
      area.querySelectorAll('[data-rm-pay]').forEach(b => b.addEventListener('click', () => { payments.splice(Number(b.dataset.rmPay), 1); renderPayments(); }));
    }

    function saveInvoice(status) {
      if (!lines.length) {
        window.ERP.UI.toast('Add at least one item to the invoice.', 'warning');
        return;
      }
      const cust = d.accounts.find(a => a.id === document.getElementById('siCustomer').value);
      const grandTotal = recalcTotals();
      const invNo = document.getElementById('siNo').value.trim();
      const invObj = {
        id: invNo,
        date: document.getElementById('siDate').value,
        customerId: cust.id,
        customerName: cust.name,
        mobile: document.getElementById('siMobile').value.trim(),
        address: document.getElementById('siAddress').value.trim(),
        gstin: document.getElementById('siGstin').value.trim(),
        paymentMode: payments.map(p => p.mode).join(' + '),
        status,
        items: lines,
        payments,
        advanceAdjusted: Number(document.getElementById('siAdvanceAdj').value) || 0,
        roundOff: Number(document.getElementById('siRoundOff').value) || 0,
        grandTotal,
        estimatedProfit: C.round2(lines.reduce((s, l) => s + l.labourAmount * 0.45, 0))
      };

      if (status === 'Posted') {
        lines.forEach(l => {
          if (l.tagId) {
            const tag = d.tags.find(t => t.id === l.tagId);
            if (tag) tag.status = 'Sold';
          }
        });
      }

      if (existing) {
        const idx = d.sales.findIndex(x => x.id === existing.id);
        d.sales[idx] = invObj;
      } else {
        d.sales.unshift(invObj);
        const sObj = d.settings.voucherSeries.find(v => v.module === 'Sales Invoice');
        if (sObj) sObj.nextNumber += 1;
      }
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Invoice ${invNo} ${status === 'Draft' ? 'saved as draft' : 'posted successfully'}!`, 'success');
      window.ERP.Nav.navigate(`sales/view/${invNo}`);
    }

    document.getElementById('siCustomer').addEventListener('change', syncCustomer);
    document.getElementById('btnScanAddTag').addEventListener('click', () => addTagToLines(document.getElementById('siTagScan').value));
    container.querySelectorAll('[data-tag-chip]').forEach(btn => {
      btn.addEventListener('click', () => addTagToLines(btn.getAttribute('data-tag-chip')));
    });
    document.getElementById('posShelfFilter')?.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      container.querySelectorAll('.pos-shelf-col').forEach(col => {
        col.style.display = col.dataset.q.includes(q) ? '' : 'none';
      });
    });
    document.getElementById('btnClearPosCart')?.addEventListener('click', () => {
      lines = [];
      renderLines();
    });
    container.querySelectorAll('.pos-quick-pay').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.pmode;
        const grand = recalcTotals();
        payments = [{ mode, amount: grand }];
        renderPayments();
      });
    });
    document.getElementById('siTagScan').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); addTagToLines(e.target.value); }
    });
    document.getElementById('btnAddManualLine').addEventListener('click', () => {
      const it = d.items[0];
      lines.push(C.calcSalesLine({
        tagId: '', itemName: it.name, metal: it.metal, purity: it.purity, huid: '',
        pcs: 1, grossWeight: 10, stoneWeight: 0, metalRate: C.getRateForPurity(d, it.metal, it.purity),
        labourType: it.labourType, labourRate: it.labourRate, stoneValue: 0, discount: 0, gstRate: 3
      }));
      renderLines();
    });
    document.getElementById('btnAddPayRow').addEventListener('click', () => { payments.push({ mode: 'UPI', amount: 0 }); renderPayments(); });
    document.getElementById('siAdvanceAdj').addEventListener('input', recalcTotals);
    document.getElementById('siRoundOff').addEventListener('input', recalcTotals);
    document.getElementById('btnSaveDraft').addEventListener('click', () => saveInvoice('Draft'));
    document.getElementById('salesInvoiceForm').addEventListener('submit', e => { e.preventDefault(); saveInvoice('Posted'); });

    syncCustomer();
    renderLines();
  }

  function renderInvoiceDetails(container, id) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const inv = d.sales.find(s => s.id === id) || d.sales[0];
    if (!inv) return;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-receipt text-primary"></i> Invoice ${inv.id}</h1>
          <p class="page-subtitle">Date: ${inv.date} &bull; Customer: ${inv.customerName} &bull; Status: <strong>${inv.status}</strong></p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-erp-primary" id="btnViewPrintA4"><i class="bi bi-printer me-1"></i>Print A4</button>
          <button class="btn btn-sm btn-outline-secondary" id="btnViewPrintThermal"><i class="bi bi-receipt-cutoff me-1"></i>Thermal 80mm</button>
          <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('sales/list')">Back</button>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-card-body">
          <div class="row g-2 mb-3 small">
            <div class="col-md-4"><strong>Customer:</strong> ${inv.customerName} (${inv.mobile || '-'})</div>
            <div class="col-md-4"><strong>Address:</strong> ${inv.address || '-'}</div>
            <div class="col-md-4"><strong>Payment Mode:</strong> ${inv.paymentMode}</div>
          </div>
          <div class="table-responsive">
            <table class="table table-sm erp-table">
              <thead>
                <tr>
                  <th>Item / Tag</th><th>Purity</th><th>HUID</th><th class="text-end">Gross (g)</th><th class="text-end">Net (g)</th>
                  <th class="text-end">Rate</th><th class="text-end">Metal ₹</th><th class="text-end">Labour ₹</th><th class="text-end">Stone ₹</th>
                  <th class="text-end">GST ₹</th><th class="text-end">Total ₹</th>
                </tr>
              </thead>
              <tbody>
                ${inv.items.map(l => `
                  <tr>
                    <td class="fw-semibold">${l.itemName} ${l.tagId ? `<span class="text-muted small">(${l.tagId})</span>` : ''}</td>
                    <td>${l.purity}</td>
                    <td>${l.huid || '-'}</td>
                    <td class="text-end tabular-nums">${Number(l.grossWeight).toFixed(3)}</td>
                    <td class="text-end tabular-nums fw-bold">${Number(l.netWeight).toFixed(3)}</td>
                    <td class="text-end tabular-nums">${C.formatINR(l.metalRate)}</td>
                    <td class="text-end tabular-nums">${C.formatINR(l.metalAmount)}</td>
                    <td class="text-end tabular-nums">${C.formatINR(l.labourAmount)}</td>
                    <td class="text-end tabular-nums">${C.formatINR(l.stoneValue)}</td>
                    <td class="text-end tabular-nums">${C.formatINR(l.gstAmount)}</td>
                    <td class="text-end tabular-nums fw-bold">${C.formatINR(l.lineTotal)}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="10" class="text-end">Grand Total:</td>
                  <td class="text-end tabular-nums text-primary fs-6">${C.formatINR(inv.grandTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btnViewPrintA4').addEventListener('click', () => printInvoice(inv.id, 'a4'));
    document.getElementById('btnViewPrintThermal').addEventListener('click', () => printInvoice(inv.id, 'thermal'));
  }

  function printInvoice(id, format) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const inv = d.sales.find(s => s.id === id);
    if (!inv) return;

    if (format === 'thermal') {
      const html = `
        <div class="print-sheet-thermal">
          <div class="text-center fw-bold">${d.company.name}</div>
          <div class="text-center">${d.company.address}, ${d.company.city}</div>
          <div class="text-center">GSTIN: ${d.company.gstin}</div>
          <hr class="my-1" />
          <div>Inv: ${inv.id} | Dt: ${inv.date}</div>
          <div>Cust: ${inv.customerName}</div>
          <hr class="my-1" />
          ${inv.items.map(l => `
            <div class="fw-bold">${l.itemName}</div>
            <div class="d-flex justify-content-between">
              <span>${l.purity} | NW:${Number(l.netWeight).toFixed(3)}g</span>
              <span>${C.formatINR(l.lineTotal)}</span>
            </div>
          `).join('')}
          <hr class="my-1" />
          <div class="d-flex justify-content-between fw-bold">
            <span>GRAND TOTAL</span>
            <span>${C.formatINR(inv.grandTotal)}</span>
          </div>
          <div class="text-center mt-2">Thank You! Visit Again.</div>
        </div>
      `;
      window.ERP.UI.openPrintPreview(`Thermal Receipt - ${inv.id}`, html);
      return;
    }

    const html = `
      <div class="print-sheet-a4">
        <div class="d-flex justify-content-between border-bottom pb-2 mb-3">
          <div>
            <img src="${(window.ERP_BASE_PATH || './')}assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:36px;width:auto;margin-bottom:4px;" />
            <h5 class="fw-bold mb-0 text-primary">${d.company.name}</h5>
            <div class="small">${d.company.address}, ${d.company.city} - ${d.company.pincode}</div>
            <div class="small">GSTIN: <strong>${d.company.gstin}</strong> | BIS: ${d.company.bisLicense}</div>
          </div>
          <div class="text-end">
            <h6 class="fw-bold mb-0">TAX INVOICE</h6>
            <div class="small">Invoice No: <strong>${inv.id}</strong></div>
            <div class="small">Date: <strong>${inv.date}</strong></div>
          </div>
        </div>
        <div class="row mb-3 small">
          <div class="col-7">
            <strong>Billed To:</strong> ${inv.customerName}<br/>
            ${inv.address || ''}<br/>
            Mobile: ${inv.mobile || '-'} ${inv.gstin ? '| GSTIN: ' + inv.gstin : ''}
          </div>
          <div class="col-5 text-end">
            <strong>Payment Mode:</strong> ${inv.paymentMode}<br/>
            <strong>Status:</strong> ${inv.status}
          </div>
        </div>
        <table class="table table-sm table-bordered mb-3">
          <thead class="table-light">
            <tr><th>Item Description</th><th>Purity</th><th>HUID</th><th class="text-end">Gross</th><th class="text-end">Net Wt</th><th class="text-end">Rate</th><th class="text-end">Making</th><th class="text-end">GST</th><th class="text-end">Total</th></tr>
          </thead>
          <tbody>
            ${inv.items.map(l => `
              <tr>
                <td>${l.itemName}</td><td>${l.purity}</td><td>${l.huid || '-'}</td>
                <td class="text-end">${Number(l.grossWeight).toFixed(3)}g</td>
                <td class="text-end">${Number(l.netWeight).toFixed(3)}g</td>
                <td class="text-end">${C.formatINR(l.metalRate)}</td>
                <td class="text-end">${C.formatINR(l.labourAmount)}</td>
                <td class="text-end">${C.formatINR(l.gstAmount)}</td>
                <td class="text-end fw-bold">${C.formatINR(l.lineTotal)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="d-flex justify-content-between align-items-end pt-3 border-top">
          <div class="small text-muted">Subject to Mumbai Jurisdiction. E.&amp;O.E.</div>
          <div class="text-end">
            <div class="fs-5 fw-bold text-primary">Grand Total: ${C.formatINR(inv.grandTotal)}</div>
            <div class="small mt-3">For ${d.company.name} (Authorised Signatory)</div>
          </div>
        </div>
      </div>
    `;
    window.ERP.UI.openPrintPreview(`A4 Tax Invoice - ${inv.id}`, html);
  }

  window.ERP.Modules.sales = { render };
})();
