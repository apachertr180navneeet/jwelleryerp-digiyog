/**
 * SwarnaERP - Karigar & Wholesaler Management Module
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function render(container, sub, param) {
    if (sub === 'issue') renderIssueForm(container);
    else if (sub === 'receive') renderReceiveForm(container, param);
    else if (sub === 'pending') renderPending(container);
    else if (sub === 'wholesaler') renderWholesalerReceipt(container);
    else renderKarigarList(container);
  }

  function renderKarigarList(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const karigars = d.accounts.filter(a => a.group === 'Karigar');

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-hammer text-primary"></i> Karigar List &amp; Fine Metal Ledger</h1>
          <p class="page-subtitle">Track fine gold issued, ornaments received, fine difference &amp; labour payable</p>
        </div>
        <div class="d-flex gap-2 flex-wrap">
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('karigar/pending')">Pending Job Work</button>
          <button class="btn btn-sm btn-outline-primary" onclick="ERP.Nav.navigate('karigar/receive')">Receive from Karigar</button>
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('karigar/issue')"><i class="bi bi-plus-lg me-1"></i>Issue to Karigar</button>
        </div>
      </div>

      <div class="erp-card mb-3">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead>
              <tr>
                <th>Karigar</th><th>Mobile</th>
                <th class="text-end">Issued Fine (g)</th>
                <th class="text-end">Received Fine (g)</th>
                <th class="text-end">Fine Balance (g)</th>
                <th class="text-end">Labour Payable (₹)</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${karigars.map(k => {
                const issued = d.karigarIssues.filter(i => i.karigarId === k.id).reduce((s, i) => s + Number(i.fineWeight || 0), 0);
                const recvd = d.karigarReceives.filter(r => r.karigarId === k.id).reduce((s, r) => s + Number(r.fineMetal || 0), 0);
                const fineDiff = C.round3((Number(k.fineBalanceGrams || 0) + issued) - recvd);
                const led = C.getAccountLedgerEntries(d, k.id);
                return `
                  <tr>
                    <td class="fw-semibold">${k.name}</td>
                    <td class="tabular-nums">${k.mobile || '-'}</td>
                    <td class="text-end tabular-nums">${issued.toFixed(3)} g</td>
                    <td class="text-end tabular-nums">${recvd.toFixed(3)} g</td>
                    <td class="text-end tabular-nums fw-bold text-warning">${fineDiff.toFixed(3)} g</td>
                    <td class="text-end tabular-nums fw-bold text-danger">${C.formatINR(led.closing)} ${led.closingType}</td>
                    <td class="text-end text-nowrap">
                      <button class="btn btn-sm btn-light border py-0 px-2" onclick="ERP.Nav.navigate('accounts/ledger/${k.id}')">Ledger</button>
                      <button class="btn btn-sm btn-outline-primary py-0 px-2" onclick="ERP.Nav.navigate('receipts/payments')">Settle</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Recent Issues to Karigar</h6></div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>Voucher</th><th>Date</th><th>Karigar</th><th>Item</th><th class="text-end">Fine (g)</th><th>Status</th></tr></thead>
                <tbody>
                  ${d.karigarIssues.map(i => `
                    <tr>
                      <td class="fw-semibold">${i.id}</td><td class="tabular-nums">${i.date}</td><td>${i.karigarName}</td>
                      <td>${i.item}</td><td class="text-end tabular-nums fw-bold">${Number(i.fineWeight).toFixed(3)}</td>
                      <td><span class="badge badge-soft-${i.status === 'Pending' ? 'warning' : 'success'}">${i.status}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="erp-card">
            <div class="erp-card-header"><h6 class="erp-card-title">Recent Receives from Karigar</h6></div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead><tr><th>Voucher</th><th>Date</th><th>Karigar</th><th class="text-end">Net (g)</th><th class="text-end">Fine (g)</th><th class="text-end">Labour ₹</th></tr></thead>
                <tbody>
                  ${d.karigarReceives.map(r => `
                    <tr>
                      <td class="fw-semibold">${r.id}</td><td class="tabular-nums">${r.date}</td><td>${r.karigarName}</td>
                      <td class="text-end tabular-nums">${Number(r.netWeight).toFixed(3)}</td>
                      <td class="text-end tabular-nums fw-bold">${Number(r.fineMetal).toFixed(3)}</td>
                      <td class="text-end tabular-nums">${C.formatINR(r.labourAmount)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderIssueForm(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const karigars = d.accounts.filter(a => a.group === 'Karigar');
    const series = d.settings.voucherSeries.find(v => v.module === 'Karigar Issue') || { prefix: 'KIS-', nextNumber: d.karigarIssues.length + 1, padding: 3 };
    const vNo = series.prefix + String(series.nextNumber).padStart(series.padding, '0');

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-box-arrow-up-right text-primary"></i> Issue Metal to Karigar</h1>
          <p class="page-subtitle">Issue fine gold/silver or raw material to goldsmith for job work</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('karigar/list')">Back</button>
      </div>
      <form class="erp-card" id="karigarIssueForm">
        <div class="erp-card-body">
          <div class="row g-2">
            <div class="col-md-2"><label class="form-label">Voucher No</label><input type="text" class="form-control form-control-sm fw-bold" id="kiNo" value="${vNo}" required /></div>
            <div class="col-md-2"><label class="form-label">Date</label><input type="date" class="form-control form-control-sm" id="kiDate" value="${window.ERP.Store.getTodayISO()}" required /></div>
            <div class="col-md-4">
              <label class="form-label">Karigar Account</label>
              <select class="form-select form-select-sm" id="kiKarigar">${karigars.map(k => `<option value="${k.id}">${k.name}</option>`).join('')}</select>
            </div>
            <div class="col-md-4"><label class="form-label">Item / Order Description</label><input type="text" class="form-control form-control-sm" id="kiItem" value="22K Gold Bangles (Custom)" required /></div>
            <div class="col-md-2"><label class="form-label">Pieces</label><input type="number" class="form-control form-control-sm" id="kiPcs" value="2" min="1" /></div>
            <div class="col-md-2">
              <label class="form-label">Metal Purity</label>
              <select class="form-select form-select-sm" id="kiPurity">
                ${d.purities.map(p => `<option value="${p.name}" data-touch="${p.touch}">${p.name} (${p.touch}%)</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2"><label class="form-label">Touch (%)</label><input type="number" step="0.01" class="form-control form-control-sm" id="kiTouch" value="99.90" /></div>
            <div class="col-md-2"><label class="form-label">Gross Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm fw-bold" id="kiGross" value="35.000" required /></div>
            <div class="col-md-2"><label class="form-label">Stone Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm" id="kiStone" value="0.000" /></div>
            <div class="col-md-2"><label class="form-label">Fine Metal Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm bg-light fw-bold text-warning" id="kiFine" readonly /></div>
            <div class="col-md-3"><label class="form-label">Expected Return Date</label><input type="date" class="form-control form-control-sm" id="kiRetDate" value="${window.ERP.Store.daysAgoISO(-7)}" /></div>
            <div class="col-md-9"><label class="form-label">Remarks</label><input type="text" class="form-control form-control-sm" id="kiRemarks" placeholder="Design instructions..." /></div>
          </div>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
          <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Post Issue Voucher</button>
        </div>
      </form>
    `;

    function recalc() {
      const net = C.calcNetWeight(document.getElementById('kiGross').value, document.getElementById('kiStone').value);
      const fine = C.calcFineMetal(net, document.getElementById('kiTouch').value);
      document.getElementById('kiFine').value = fine.toFixed(3);
    }

    document.getElementById('kiPurity').addEventListener('change', e => {
      document.getElementById('kiTouch').value = e.target.selectedOptions[0]?.dataset.touch || 99.9;
      recalc();
    });
    ['kiGross', 'kiStone', 'kiTouch'].forEach(id => document.getElementById(id).addEventListener('input', recalc));

    document.getElementById('karigarIssueForm').addEventListener('submit', e => {
      e.preventDefault();
      const k = d.accounts.find(a => a.id === document.getElementById('kiKarigar').value);
      const id = document.getElementById('kiNo').value.trim();
      d.karigarIssues.unshift({
        id,
        date: document.getElementById('kiDate').value,
        karigarId: k.id,
        karigarName: k.name,
        item: document.getElementById('kiItem').value.trim(),
        pieces: Number(document.getElementById('kiPcs').value) || 1,
        metal: 'Gold',
        purity: document.getElementById('kiPurity').value,
        touch: Number(document.getElementById('kiTouch').value) || 99.9,
        grossWeight: Number(document.getElementById('kiGross').value) || 0,
        stoneWeight: Number(document.getElementById('kiStone').value) || 0,
        fineWeight: Number(document.getElementById('kiFine').value) || 0,
        expectedReturnDate: document.getElementById('kiRetDate').value,
        status: 'Pending',
        remarks: document.getElementById('kiRemarks').value.trim()
      });
      const sObj = d.settings.voucherSeries.find(v => v.module === 'Karigar Issue');
      if (sObj) sObj.nextNumber += 1;
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Issue Voucher ${id} posted!`, 'success');
      window.ERP.Nav.navigate('karigar/list');
    });
    recalc();
  }

  function renderReceiveForm(container, issueRefId) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const karigars = d.accounts.filter(a => a.group === 'Karigar');
    const pending = d.karigarIssues.filter(i => i.status === 'Pending');
    const refIssue = issueRefId ? pending.find(i => i.id === issueRefId) : null;
    const series = d.settings.voucherSeries.find(v => v.module === 'Karigar Receive') || { prefix: 'KRC-', nextNumber: d.karigarReceives.length + 1, padding: 3 };
    const vNo = series.prefix + String(series.nextNumber).padStart(series.padding, '0');

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-box-arrow-in-down text-primary"></i> Receive Ornament from Karigar</h1>
          <p class="page-subtitle">Automatic Fine Metal (Net × Touch / 100) &amp; Labour Amount calculation</p>
        </div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('karigar/list')">Back</button>
      </div>
      <form class="erp-card" id="karigarReceiveForm">
        <div class="erp-card-body">
          <div class="row g-2">
            <div class="col-md-2"><label class="form-label">Voucher No</label><input type="text" class="form-control form-control-sm fw-bold" id="krNo" value="${vNo}" required /></div>
            <div class="col-md-2"><label class="form-label">Date</label><input type="date" class="form-control form-control-sm" id="krDate" value="${window.ERP.Store.getTodayISO()}" required /></div>
            <div class="col-md-4">
              <label class="form-label">Karigar Account</label>
              <select class="form-select form-select-sm" id="krKarigar">
                ${karigars.map(k => `<option value="${k.id}" ${refIssue && refIssue.karigarId === k.id ? 'selected' : ''}>${k.name}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Link Pending Issue (Optional)</label>
              <select class="form-select form-select-sm" id="krIssueRef">
                <option value="">-- Direct Receive --</option>
                ${pending.map(p => `<option value="${p.id}" ${refIssue && refIssue.id === p.id ? 'selected' : ''}>${p.id} - ${p.item} (${p.fineWeight}g)</option>`).join('')}
              </select>
            </div>

            <div class="col-md-4"><label class="form-label">Item Name</label><input type="text" class="form-control form-control-sm" id="krItem" value="${refIssue ? refIssue.item : '22K Bridal Necklace'}" required /></div>
            <div class="col-md-2"><label class="form-label">Pieces</label><input type="number" class="form-control form-control-sm" id="krPcs" value="${refIssue ? refIssue.pieces : 1}" min="1" /></div>
            <div class="col-md-2"><label class="form-label">Gross Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm fw-bold" id="krGross" value="48.500" required /></div>
            <div class="col-md-2"><label class="form-label">Touch (%)</label><input type="number" step="0.01" class="form-control form-control-sm" id="krTouch" value="91.60" /></div>
            <div class="col-md-2"><label class="form-label">Stone / Kundan Pcs</label><input type="number" class="form-control form-control-sm" id="krStonePcs" value="12" /></div>

            <div class="col-md-2"><label class="form-label">Stone Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm" id="krStoneWt" value="3.500" /></div>
            <div class="col-md-2"><label class="form-label">Stone Amount (₹)</label><input type="number" step="1" class="form-control form-control-sm" id="krStoneAmt" value="4200" /></div>
            <div class="col-md-2"><label class="form-label">Net Metal Wt (g)</label><input type="number" step="0.001" class="form-control form-control-sm bg-light fw-bold" id="krNet" readonly /></div>
            <div class="col-md-2"><label class="form-label">Fine Metal (g)</label><input type="number" step="0.001" class="form-control form-control-sm bg-light fw-bold text-warning" id="krFine" readonly /></div>
            <div class="col-md-2"><label class="form-label">Labour Rate (₹/g)</label><input type="number" step="0.01" class="form-control form-control-sm" id="krLabRate" value="550" /></div>
            <div class="col-md-2"><label class="form-label">Labour Amount (₹)</label><input type="number" step="0.01" class="form-control form-control-sm bg-light fw-bold text-primary" id="krLabAmt" readonly /></div>

            <div class="col-md-3"><label class="form-label">Other Charges (₹)</label><input type="number" step="0.01" class="form-control form-control-sm" id="krOther" value="350" /></div>
            <div class="col-md-3"><label class="form-label">Adjustment (₹)</label><input type="number" step="0.01" class="form-control form-control-sm" id="krAdj" value="0" /></div>
            <div class="col-md-3">
              <label class="form-label">Settlement Type</label>
              <select class="form-select form-select-sm" id="krSettle">
                <option value="Cash + Fine Balance">Cash + Fine Balance</option>
                <option value="Cash Settlement">Cash Settlement</option>
                <option value="Fine Metal Settlement">Fine Metal Settlement</option>
              </select>
            </div>
            <div class="col-md-3 d-flex align-items-end">
              <div class="w-100 text-end fw-bold text-success">Net Payable: <span id="krTotalPay">₹0.00</span></div>
            </div>
          </div>
        </div>
        <div class="erp-card-header border-top border-bottom-0 justify-content-end gap-2">
          <button type="submit" class="btn btn-sm btn-erp-primary"><i class="bi bi-check-lg me-1"></i>Post Receive Voucher</button>
        </div>
      </form>
    `;

    function recalc() {
      const net = C.calcNetWeight(document.getElementById('krGross').value, document.getElementById('krStoneWt').value);
      const fine = C.calcFineMetal(net, document.getElementById('krTouch').value);
      const labRate = Number(document.getElementById('krLabRate').value) || 0;
      const labAmt = C.round2(net * labRate);
      const stoneAmt = Number(document.getElementById('krStoneAmt').value) || 0;
      const other = Number(document.getElementById('krOther').value) || 0;
      const adj = Number(document.getElementById('krAdj').value) || 0;
      const total = C.round2(labAmt + stoneAmt + other - adj);

      document.getElementById('krNet').value = net.toFixed(3);
      document.getElementById('krFine').value = fine.toFixed(3);
      document.getElementById('krLabAmt').value = labAmt.toFixed(2);
      document.getElementById('krTotalPay').textContent = C.formatINR(total);
    }

    ['krGross', 'krStoneWt', 'krTouch', 'krLabRate', 'krStoneAmt', 'krOther', 'krAdj'].forEach(id => {
      document.getElementById(id).addEventListener('input', recalc);
    });

    document.getElementById('karigarReceiveForm').addEventListener('submit', e => {
      e.preventDefault();
      const k = d.accounts.find(a => a.id === document.getElementById('krKarigar').value);
      const ref = document.getElementById('krIssueRef').value;
      if (ref) {
        const iss = d.karigarIssues.find(i => i.id === ref);
        if (iss) iss.status = 'Received';
      }
      const id = document.getElementById('krNo').value.trim();
      d.karigarReceives.unshift({
        id,
        date: document.getElementById('krDate').value,
        karigarId: k.id,
        karigarName: k.name,
        issueRef: ref,
        item: document.getElementById('krItem').value.trim(),
        pieces: Number(document.getElementById('krPcs').value) || 1,
        grossWeight: Number(document.getElementById('krGross').value) || 0,
        touch: Number(document.getElementById('krTouch').value) || 91.6,
        stonePcs: Number(document.getElementById('krStonePcs').value) || 0,
        stoneWeight: Number(document.getElementById('krStoneWt').value) || 0,
        stoneAmount: Number(document.getElementById('krStoneAmt').value) || 0,
        netWeight: Number(document.getElementById('krNet').value) || 0,
        fineMetal: Number(document.getElementById('krFine').value) || 0,
        labourQty: Number(document.getElementById('krNet').value) || 0,
        labourRate: Number(document.getElementById('krLabRate').value) || 0,
        labourAmount: Number(document.getElementById('krLabAmt').value) || 0,
        otherCharges: Number(document.getElementById('krOther').value) || 0,
        adjustment: Number(document.getElementById('krAdj').value) || 0,
        settlementType: document.getElementById('krSettle').value
      });
      const sObj = d.settings.voucherSeries.find(v => v.module === 'Karigar Receive');
      if (sObj) sObj.nextNumber += 1;
      window.ERP.App.saveState();
      window.ERP.UI.toast(`Karigar Receive ${id} posted!`, 'success');
      window.ERP.Nav.navigate('karigar/list');
    });
    recalc();
  }

  function renderPending(container) {
    const d = window.ERP.Data;
    const pending = d.karigarIssues.filter(i => i.status === 'Pending');
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-hourglass-split text-warning"></i> Pending Karigar Job Work</h1></div>
        <button class="btn btn-sm btn-light border" onclick="ERP.Nav.navigate('karigar/list')">Back</button>
      </div>
      <div class="erp-card">
        <div class="table-responsive">
          <table class="table table-sm erp-table">
            <thead><tr><th>Issue No</th><th>Date</th><th>Karigar</th><th>Item</th><th class="text-end">Fine Issued (g)</th><th>Expected Return</th><th class="text-end">Action</th></tr></thead>
            <tbody>
              ${pending.length ? pending.map(p => `
                <tr>
                  <td class="fw-bold">${p.id}</td><td class="tabular-nums">${p.date}</td><td>${p.karigarName}</td>
                  <td>${p.item}</td><td class="text-end tabular-nums fw-bold">${Number(p.fineWeight).toFixed(3)} g</td>
                  <td class="tabular-nums">${p.expectedReturnDate}</td>
                  <td class="text-end"><button class="btn btn-sm btn-erp-primary py-0 px-2" onclick="ERP.Nav.navigate('karigar/receive/${p.id}')">Receive Now</button></td>
                </tr>
              `).join('') : `<tr><td colspan="7" class="text-center text-muted py-3">All job work issues have been received!</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderWholesalerReceipt(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const wholesalers = d.purchases.filter(p => {
      const acc = d.accounts.find(a => a.id === p.supplierId);
      return acc && acc.group === 'Wholesaler';
    });
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title"><i class="bi bi-truck text-primary"></i> Wholesaler Receipt</h1><p class="page-subtitle">Ornaments received from outstation wholesalers</p></div>
        <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('purchase/new')">New Wholesaler Receipt</button>
      </div>
      <div class="erp-card">
        <table class="table table-sm erp-table">
          <thead><tr><th>Voucher</th><th>Date</th><th>Wholesaler</th><th>Ref No</th><th class="text-end">Net Wt (g)</th><th class="text-end">Total</th></tr></thead>
          <tbody>
            ${wholesalers.map(w => `
              <tr>
                <td class="fw-bold">${w.id}</td><td>${w.date}</td><td>${w.supplierName}</td><td>${w.invoiceRef}</td>
                <td class="text-end">${w.items.reduce((s, i) => s + i.netWeight, 0).toFixed(3)}</td>
                <td class="text-end fw-bold">${C.formatINR(w.grandTotal)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  window.ERP.Modules.karigar = { render };
})();
