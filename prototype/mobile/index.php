<?php
$basePath = '../';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>SwarnaERP Mobile App Prototype</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root {
      --m-navy: #14243A;
      --m-gold: #D4AF37;
      --m-ivory: #F8F5ED;
      --m-charcoal: #263447;
      --m-green: #16845B;
      --m-red: #B8323A;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0F172A;
      color: var(--m-charcoal);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .android-shell {
      width: 100%;
      max-width: 412px;
      height: 100vh;
      max-height: 860px;
      background: var(--m-ivory);
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    @media (min-width: 500px) {
      .android-shell {
        border-radius: 28px;
        border: 8px solid #1E293B;
        height: 92vh;
      }
    }
    .m-statusbar {
      background: var(--m-navy);
      color: rgba(255,255,255,0.85);
      font-size: 11px;
      padding: 4px 16px 2px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    .m-appbar {
      background: var(--m-navy);
      color: #fff;
      padding: 10px 14px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
      border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    }
    .m-rates-strip {
      background: #1B2F4B;
      color: #fff;
      padding: 6px 12px;
      display: flex;
      gap: 8px;
      overflow-x: auto;
      white-space: nowrap;
      flex-shrink: 0;
      scrollbar-width: none;
    }
    .m-rates-strip::-webkit-scrollbar { display: none; }
    .m-rate-chip {
      background: rgba(212, 175, 55, 0.16);
      border: 1px solid rgba(212, 175, 55, 0.4);
      color: #FDE68A;
      border-radius: 20px;
      padding: 2px 10px;
      font-size: 11px;
      font-weight: 600;
    }
    .m-body {
      flex: 1;
      overflow-y: auto;
      padding: 12px 12px 78px;
      -webkit-overflow-scrolling: touch;
    }
    .m-card {
      background: #FFFFFF;
      border-radius: 14px;
      padding: 12px;
      margin-bottom: 10px;
      box-shadow: 0 2px 8px rgba(20, 36, 58, 0.06);
      border: 1px solid #E6E0D4;
    }
    .m-kpi-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 10px;
    }
    .m-kpi {
      background: #FFFFFF;
      border-radius: 14px;
      padding: 11px 12px;
      border: 1px solid #E6E0D4;
      border-left: 3px solid var(--m-gold);
      box-shadow: 0 2px 6px rgba(20, 36, 58, 0.05);
    }
    .m-kpi.green { border-left-color: var(--m-green); }
    .m-kpi.red { border-left-color: var(--m-red); }
    .m-kpi.navy { border-left-color: var(--m-navy); }
    .m-kpi-lbl { font-size: 10.5px; color: #64748B; font-weight: 600; text-transform: uppercase; }
    .m-kpi-val { font-size: 16px; font-weight: 700; color: var(--m-charcoal); margin-top: 2px; }
    .m-action-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .m-action-btn {
      background: #F8F5ED;
      border: 1px solid #E6E0D4;
      border-radius: 12px;
      padding: 10px 4px;
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: var(--m-charcoal);
      cursor: pointer;
    }
    .m-action-btn i {
      display: block;
      font-size: 18px;
      color: var(--m-gold);
      margin-bottom: 3px;
    }
    .m-bottom-nav {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 62px;
      background: var(--m-navy);
      border-top: 1px solid rgba(212, 175, 55, 0.3);
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 4px 6px;
      z-index: 20;
    }
    .m-nav-btn {
      background: transparent;
      border: none;
      color: #CBD5E1;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 10.5px;
      font-weight: 600;
      gap: 2px;
      flex: 1;
      cursor: pointer;
    }
    .m-nav-pill {
      width: 46px;
      height: 26px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      transition: background-color 0.15s;
    }
    .m-nav-btn.active { color: #FFFFFF; }
    .m-nav-btn.active .m-nav-pill { background: var(--m-gold); color: var(--m-navy); }
    .m-fab {
      position: absolute;
      right: 14px;
      bottom: 74px;
      width: 50px;
      height: 50px;
      border-radius: 16px;
      background: var(--m-gold);
      color: var(--m-navy);
      border: none;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 14px rgba(20, 36, 58, 0.35);
      z-index: 21;
      cursor: pointer;
    }
    .btn-gold {
      background: var(--m-gold);
      color: var(--m-navy);
      font-weight: 700;
      border: none;
      border-radius: 10px;
    }
    .m-toast {
      position: absolute;
      bottom: 74px;
      left: 16px;
      right: 16px;
      background: #14243A;
      color: #fff;
      padding: 10px 14px;
      border-radius: 10px;
      font-size: 12.5px;
      z-index: 30;
      border-left: 4px solid var(--m-gold);
      display: none;
    }
  </style>
</head>
<body>
  <div class="android-shell">
    <!-- Simulated Android Status Bar -->
    <div class="m-statusbar">
      <span id="mClock">18:01</span>
      <span><i class="bi bi-wifi me-1"></i><i class="bi bi-reception-4 me-1"></i><i class="bi bi-battery-full"></i></span>
    </div>

    <!-- Android Top App Bar -->
    <header class="m-appbar">
      <div class="d-flex align-items-center gap-2 min-width-0">
        <span class="rounded-2 d-inline-flex align-items-center justify-content-center" style="width:30px;height:30px;background:var(--m-gold);color:var(--m-navy);"><i class="bi bi-gem"></i></span>
        <div class="text-truncate">
          <div class="fw-bold lh-1" style="font-size:14px;">SwarnaERP Mobile</div>
          <div class="text-truncate" id="mCompanySub" style="font-size:10.5px;color:#E5C86B;">Shree Ganesh Jewellers</div>
        </div>
      </div>
      <div class="d-flex align-items-center gap-2">
        <a href="../index.php" class="btn btn-sm py-1 px-2 text-white" style="background:rgba(255,255,255,0.12);font-size:11px;" title="Desktop ERP">
          <i class="bi bi-laptop me-1"></i>Desktop
        </a>
      </div>
    </header>

    <!-- Live Metal Rates Strip -->
    <div class="m-rates-strip" id="mRatesStrip"></div>

    <!-- Dynamic App Screen -->
    <main class="m-body" id="mBody"></main>

    <!-- Floating Action Button -->
    <button class="m-fab" id="mFabBtn" title="Quick Sales Bill"><i class="bi bi-plus-lg"></i></button>

    <!-- Snackbar Toast -->
    <div class="m-toast" id="mToast"></div>

    <!-- Android Bottom Navigation -->
    <nav class="m-bottom-nav">
      <button class="m-nav-btn active" data-tab="home"><span class="m-nav-pill"><i class="bi bi-house-door-fill"></i></span><span>Home</span></button>
      <button class="m-nav-btn" data-tab="pos"><span class="m-nav-pill"><i class="bi bi-receipt"></i></span><span>POS Bill</span></button>
      <button class="m-nav-btn" data-tab="tags"><span class="m-nav-pill"><i class="bi bi-upc-scan"></i></span><span>Tags</span></button>
      <button class="m-nav-btn" data-tab="karigar"><span class="m-nav-pill"><i class="bi bi-hammer"></i></span><span>Karigar</span></button>
      <button class="m-nav-btn" data-tab="more"><span class="m-nav-pill"><i class="bi bi-person-badge"></i></span><span>Account</span></button>
    </nav>
  </div>

  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/auth.js"></script>
  <script src="../assets/js/calculations.js"></script>
  <script>
    (function () {
      let currentTab = 'home';
      let posLines = [];

      function showToast(msg) {
        const el = document.getElementById('mToast');
        el.textContent = msg;
        el.style.display = 'block';
        setTimeout(() => { el.style.display = 'none'; }, 2800);
      }

      function renderRates() {
        const r = window.ERP.Data.rates;
        document.getElementById('mRatesStrip').innerHTML = `
          <span class="m-rate-chip">24K: ₹${Number(r.gold24k).toLocaleString('en-IN')}/g</span>
          <span class="m-rate-chip">22K: ₹${Number(r.gold22k).toLocaleString('en-IN')}/g</span>
          <span class="m-rate-chip">18K: ₹${Number(r.gold18k).toLocaleString('en-IN')}/g</span>
          <span class="m-rate-chip">Silver 999: ₹${Number(r.silver999).toFixed(2)}/g</span>
        `;
      }

      function renderTab(tab) {
        currentTab = tab;
        document.querySelectorAll('.m-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        document.getElementById('mFabBtn').style.display = tab === 'pos' ? 'none' : 'flex';

        const d = window.ERP.Data;
        const C = window.ERP.Calc;
        const body = document.getElementById('mBody');
        const today = window.ERP.Store.getTodayISO();

        if (tab === 'home') {
          const todaySales = d.sales.filter(s => s.date === today).reduce((s, x) => s + Number(x.grandTotal || 0), 0);
          const goldStock = d.tags.filter(t => t.status === 'In Stock' && t.metal === 'Gold').reduce((s, t) => s + Number(t.netWeight || 0), 0);
          const cashBal = d.accounts.filter(a => a.group === 'Cash').reduce((s, a) => s + C.getAccountLedgerEntries(d, a.id).closingSigned, 0);
          const pendingK = d.karigarIssues.filter(k => k.status === 'Pending').length;

          body.innerHTML = `
            <div class="m-kpi-grid">
              <div class="m-kpi"><div class="m-kpi-lbl">Today's Sales</div><div class="m-kpi-val">${C.formatINR(todaySales, 0)}</div></div>
              <div class="m-kpi green"><div class="m-kpi-lbl">Cash Balance</div><div class="m-kpi-val">${C.formatINR(cashBal, 0)}</div></div>
              <div class="m-kpi navy"><div class="m-kpi-lbl">Gold Stock</div><div class="m-kpi-val">${goldStock.toFixed(2)} g</div></div>
              <div class="m-kpi red"><div class="m-kpi-lbl">Karigar Due</div><div class="m-kpi-val">${pendingK} Issue(s)</div></div>
            </div>

            <div class="m-card">
              <div class="fw-bold small mb-2">Quick Actions</div>
              <div class="m-action-grid">
                <div class="m-action-btn" data-go="pos"><i class="bi bi-receipt"></i>New Bill</div>
                <div class="m-action-btn" data-go="tags"><i class="bi bi-upc-scan"></i>Scan Tag</div>
                <div class="m-action-btn" data-go="karigar"><i class="bi bi-hammer"></i>Karigar</div>
                <div class="m-action-btn" data-go="more"><i class="bi bi-people"></i>Parties</div>
              </div>
            </div>

            <div class="m-card">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold small">Recent Invoices</span>
                <span class="badge badge-soft-secondary" style="font-size:10px;">${d.sales.length} Total</span>
              </div>
              ${d.sales.slice(0, 4).map(s => `
                <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <div class="fw-semibold small">${s.customerName}</div>
                    <div class="text-muted" style="font-size:11px;">${s.id} • ${s.date} • ${s.paymentMode}</div>
                  </div>
                  <div class="fw-bold small" style="color:var(--m-green);">${C.formatINR(s.grandTotal, 0)}</div>
                </div>
              `).join('')}
            </div>
          `;
          body.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => renderTab(el.dataset.go)));
        }

        else if (tab === 'pos') {
          const customers = d.accounts.filter(a => a.group === 'Customer');
          const inStock = d.tags.filter(t => t.status === 'In Stock');
          const grand = posLines.reduce((s, l) => s + l.lineTotal, 0);

          body.innerHTML = `
            <div class="m-card">
              <div class="fw-bold small mb-2"><i class="bi bi-receipt text-warning me-1"></i> Mobile POS Billing</div>
              <label class="form-label small fw-semibold mb-1">Customer</label>
              <select id="mPosCust" class="form-select form-select-sm mb-2">
                ${customers.map(c => `<option value="${c.id}">${c.name} (${c.mobile || '-'})</option>`).join('')}
              </select>
              <label class="form-label small fw-semibold mb-1">Tap In-Stock Tag to Add</label>
              <div class="d-flex gap-1 flex-wrap mb-2">
                ${inStock.slice(0, 6).map(t => `<button type="button" class="btn btn-sm btn-light border py-1 px-2 m-add-tag" data-tid="${t.id}" style="font-size:11px;">+ ${t.id} (${t.netWeight}g)</button>`).join('')}
              </div>
            </div>

            <div class="m-card">
              <div class="fw-bold small mb-2">Bill Items (${posLines.length})</div>
              ${posLines.length ? posLines.map((l, i) => `
                <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <div class="fw-semibold small">${l.itemName}</div>
                    <div class="text-muted" style="font-size:11px;">${l.tagId} • ${l.purity} • ${l.netWeight.toFixed(3)}g</div>
                  </div>
                  <div class="text-end">
                    <div class="fw-bold small">${C.formatINR(l.lineTotal, 0)}</div>
                    <button class="btn btn-link btn-sm text-danger p-0 m-rm-pos" data-idx="${i}" style="font-size:11px;">Remove</button>
                  </div>
                </div>
              `).join('') : '<div class="text-muted small text-center py-2">Tap a tag above to add to bill</div>'}

              <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                <span class="fw-bold">Grand Total (incl. 3% GST)</span>
                <span class="fs-5 fw-bold" style="color:var(--m-navy);">${C.formatINR(grand)}</span>
              </div>
              <div class="mt-2 d-flex gap-2">
                <select id="mPosPay" class="form-select form-select-sm w-50">
                  <option value="UPI">UPI</option><option value="Cash">Cash</option><option value="Card">Card</option>
                </select>
                <button id="mPosSave" class="btn btn-gold btn-sm w-50 py-2">Post Bill</button>
              </div>
            </div>
          `;

          body.querySelectorAll('.m-add-tag').forEach(btn => btn.addEventListener('click', () => {
            const t = d.tags.find(x => x.id === btn.dataset.tid);
            if (!t || posLines.some(l => l.tagId === t.id)) return;
            const rate = C.getRateForPurity(d, t.metal, t.purity);
            posLines.push(C.calcSalesLine({
              tagId: t.id, itemName: t.itemName, metal: t.metal, purity: t.purity, huid: t.huid,
              pcs: 1, grossWeight: t.grossWeight, stoneWeight: t.stoneWeight, metalRate: rate,
              labourType: t.labourType, labourRate: t.labourRate, stoneValue: t.stoneValue, discount: 0, gstRate: 3
            }));
            renderTab('pos');
          }));

          body.querySelectorAll('.m-rm-pos').forEach(btn => btn.addEventListener('click', () => {
            posLines.splice(Number(btn.dataset.idx), 1);
            renderTab('pos');
          }));

          document.getElementById('mPosSave')?.addEventListener('click', () => {
            if (!posLines.length) { showToast('Add at least 1 tag first.'); return; }
            const cust = d.accounts.find(a => a.id === document.getElementById('mPosCust').value);
            const mode = document.getElementById('mPosPay').value;
            const invNo = 'INV-2627-' + String(d.sales.length + 1).padStart(3, '0');
            d.sales.unshift({
              id: invNo, date: today, customerId: cust.id, customerName: cust.name,
              mobile: cust.mobile || '', address: cust.address || '', gstin: cust.gstin || '',
              paymentMode: mode, status: 'Posted', items: posLines,
              payments: [{ mode, amount: grand }], advanceAdjusted: 0, roundOff: 0,
              grandTotal: grand, estimatedProfit: Math.round(grand * 0.06)
            });
            posLines.forEach(l => {
              const t = d.tags.find(x => x.id === l.tagId);
              if (t) t.status = 'Sold';
            });
            window.ERP.Store.save(d);
            posLines = [];
            showToast(`Invoice ${invNo} posted!`);
            renderTab('home');
          });
        }

        else if (tab === 'tags') {
          body.innerHTML = `
            <div class="m-card">
              <input type="text" id="mTagSearch" class="form-control form-control-sm" placeholder="Search tag, item, HUID..." />
            </div>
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
        }

        else if (tab === 'karigar') {
          const pending = d.karigarIssues.filter(k => k.status === 'Pending');
          body.innerHTML = `
            <div class="m-card">
              <div class="fw-bold small mb-2">Pending Karigar Job Work (${pending.length})</div>
              ${pending.length ? pending.map(k => `
                <div class="py-2 border-bottom">
                  <div class="d-flex justify-content-between fw-semibold small">
                    <span>${k.karigarName}</span>
                    <span class="text-warning">${k.fineWeight}g Fine</span>
                  </div>
                  <div class="text-muted" style="font-size:11px;">${k.id} • ${k.item} • Due: ${k.expectedReturnDate}</div>
                </div>
              `).join('') : '<div class="text-muted small">No pending karigar issues.</div>'}
            </div>
            <div class="m-card">
              <div class="fw-bold small mb-2">Karigar Balances</div>
              ${d.accounts.filter(a => a.group === 'Karigar').map(k => {
                const l = C.getAccountLedgerEntries(d, k.id);
                return `<div class="d-flex justify-content-between py-2 border-bottom small"><span class="fw-semibold">${k.name}</span><span class="fw-bold text-danger">${C.formatINR(l.closing)} ${l.closingType}</span></div>`;
              }).join('')}
            </div>
          `;
        }

        else if (tab === 'more') {
          const sess = window.ERP.Auth.getSession() || { name: 'Rajesh Verma', role: 'Admin', branch: 'All Branches' };
          body.innerHTML = `
            <div class="m-card" style="background:var(--m-navy);color:#fff;">
              <div class="d-flex align-items-center gap-3">
                <div class="rounded-circle d-flex align-items-center justify-content-center" style="width:44px;height:44px;background:var(--m-gold);color:var(--m-navy);font-size:20px;"><i class="bi bi-person-fill"></i></div>
                <div>
                  <div class="fw-bold">${sess.name}</div>
                  <div style="font-size:11.5px;color:#E5C86B;">${sess.role} • ${sess.branch}</div>
                </div>
              </div>
            </div>
            <div class="m-card">
              <div class="fw-bold small mb-2">Customer Outstanding</div>
              ${d.accounts.filter(a => a.group === 'Customer').map(c => {
                const l = C.getAccountLedgerEntries(d, c.id);
                return `<div class="d-flex justify-content-between py-2 border-bottom small"><span>${c.name}</span><span class="fw-bold">${C.formatINR(l.closing)} ${l.closingType}</span></div>`;
              }).join('')}
            </div>
            <div class="d-grid gap-2">
              <a href="../index.php" class="btn btn-gold py-2"><i class="bi bi-laptop me-1"></i>Open Full Desktop ERP</a>
              <button class="btn btn-outline-danger btn-sm py-2" id="mBtnLogout"><i class="bi bi-box-arrow-right me-1"></i>Switch User / Logout</button>
            </div>
          `;
          document.getElementById('mBtnLogout')?.addEventListener('click', () => {
            localStorage.removeItem(window.ERP.Auth.AUTH_KEY);
            window.location.href = '../login.php';
          });
        }
      }

      document.addEventListener('DOMContentLoaded', () => {
        window.ERP.Data = window.ERP.Store.load();
        const sess = window.ERP.Auth.getSession();
        if (!sess) {
          window.location.href = '../login.php';
          return;
        }
        document.getElementById('mCompanySub').textContent = window.ERP.Data.company.name;
        renderRates();
        renderTab('home');

        document.querySelectorAll('.m-nav-btn').forEach(btn => {
          btn.addEventListener('click', () => renderTab(btn.dataset.tab));
        });
        document.getElementById('mFabBtn').addEventListener('click', () => renderTab('pos'));
      });
    })();
  </script>
</body>
</html>
