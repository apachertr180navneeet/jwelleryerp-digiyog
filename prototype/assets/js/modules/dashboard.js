/**
 * SwarnaERP - Jewellery Business Dashboard
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  let dailyChartInstance = null;
  let monthlyChartInstance = null;

  function render(container) {
    const d = window.ERP.Data;
    const C = window.ERP.Calc;
    const today = window.ERP.Store.getTodayISO();

    // Calculate Today's Gold & Silver Sales
    let todayGoldSales = 0;
    let todaySilverSales = 0;
    let todayProfit = 0;
    (d.sales || []).forEach(s => {
      if (s.date === today && s.status !== 'Draft') {
        todayProfit += Number(s.estimatedProfit || 0);
        (s.items || []).forEach(it => {
          if (it.metal === 'Silver') todaySilverSales += Number(it.lineTotal || 0);
          else todayGoldSales += Number(it.lineTotal || 0);
        });
      }
    });

    // Today's Purchase
    const todayPurchase = (d.purchases || [])
      .filter(p => p.date === today && p.status !== 'Draft')
      .reduce((sum, p) => sum + Number(p.grandTotal || 0), 0);

    // Dynamic Cash & Bank Balance
    let cashBal = 0;
    let bankBal = 0;
    let custOutstanding = 0;
    let karigarOutstandingCash = 0;
    let karigarFineGrams = 0;

    (d.accounts || []).forEach(acc => {
      const l = C.getAccountLedgerEntries(d, acc.id);
      if (acc.group === 'Cash') cashBal += l.closingSigned;
      if (acc.group === 'Bank') bankBal += l.closingSigned;
      if (acc.group === 'Customer' && l.closingSigned > 0) custOutstanding += l.closingSigned;
      if (acc.group === 'Karigar') {
        if (l.closingSigned < 0) karigarOutstandingCash += Math.abs(l.closingSigned);
        karigarFineGrams += Number(acc.fineBalanceGrams || 0);
      }
    });

    // Stock Summary from In-Stock Tags
    let goldStockGrams = 0;
    let silverStockGrams = 0;
    const purityBreakdown = {};

    (d.tags || []).filter(t => t.status === 'In Stock').forEach(t => {
      if (t.metal === 'Gold') goldStockGrams += Number(t.netWeight || 0);
      if (t.metal === 'Silver') silverStockGrams += Number(t.netWeight || 0);
      const key = `${t.metal} (${t.purity})`;
      if (!purityBreakdown[key]) purityBreakdown[key] = { pcs: 0, netWeight: 0, value: 0 };
      purityBreakdown[key].pcs += 1;
      purityBreakdown[key].netWeight += Number(t.netWeight || 0);
      purityBreakdown[key].value += Number(t.mrp || 0);
    });

    // Low Stock Alerts
    const stockByItem = {};
    (d.tags || []).filter(t => t.status === 'In Stock').forEach(t => {
      stockByItem[t.itemId] = (stockByItem[t.itemId] || 0) + Number(t.netWeight || 0);
    });
    const lowStockItems = (d.items || []).filter(it => (stockByItem[it.id] || 0) < Number(it.minStockGrams || 0));

    // Pending Karigar Receipts
    const pendingKarigar = (d.karigarIssues || []).filter(k => k.status === 'Pending');

    // Recent Transactions (merged)
    const recentTxns = [
      ...(d.sales || []).map(s => ({ date: s.date, ref: s.id, type: 'Sales', party: s.customerName, amount: s.grandTotal, badge: 'success' })),
      ...(d.purchases || []).map(p => ({ date: p.date, ref: p.id, type: 'Purchase', party: p.supplierName, amount: p.grandTotal, badge: 'primary' })),
      ...(d.receipts || []).map(r => ({ date: r.date, ref: r.id, type: 'Receipt', party: r.accountName, amount: r.totalAmount, badge: 'info' })),
      ...(d.payments || []).map(p => ({ date: p.date, ref: p.id, type: 'Payment', party: p.accountName, amount: p.totalAmount, badge: 'warning' }))
    ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title"><i class="bi bi-speedometer2 text-primary"></i> Jewellery Business Dashboard</h1>
          <p class="page-subtitle">Live showroom summary for ${d.company.name} &bull; ${today}</p>
        </div>
        <div class="d-flex gap-2 flex-wrap">
          <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('sales/new')"><i class="bi bi-plus-lg me-1"></i>New Sales Invoice</button>
          <button class="btn btn-sm btn-outline-primary" onclick="ERP.Nav.navigate('tagging/new')"><i class="bi bi-upc-scan me-1"></i>Generate Tag</button>
          <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Nav.navigate('karigar/issue')"><i class="bi bi-hammer me-1"></i>Karigar Issue</button>
        </div>
      </div>

      <!-- 10 KPI Cards (2 rows of 5 on XL) -->
      <div class="row g-2 mb-3 row-cols-2 row-cols-md-3 row-cols-xl-5">
        <div class="col">
          <div class="kpi-card gold">
            <div class="kpi-label"><span>Today's Gold Sales</span><i class="bi bi-coin text-warning"></i></div>
            <div class="kpi-value">${C.formatINR(todayGoldSales, 0)}</div>
            <div class="kpi-meta">22K/24K/18K Retail Billing</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card silver">
            <div class="kpi-label"><span>Today's Silver Sales</span><i class="bi bi-disc text-secondary"></i></div>
            <div class="kpi-value">${C.formatINR(todaySilverSales, 0)}</div>
            <div class="kpi-meta">999 &amp; 925 Silverware</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card navy">
            <div class="kpi-label"><span>Today's Purchase</span><i class="bi bi-bag-plus text-primary"></i></div>
            <div class="kpi-value">${C.formatINR(todayPurchase, 0)}</div>
            <div class="kpi-meta">Bullion &amp; Ornaments</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card success">
            <div class="kpi-label"><span>Cash Balance</span><i class="bi bi-cash-stack text-success"></i></div>
            <div class="kpi-value">${C.formatINR(cashBal, 0)}</div>
            <div class="kpi-meta">Showroom Cash Till</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card">
            <div class="kpi-label"><span>Bank Balance</span><i class="bi bi-bank text-primary"></i></div>
            <div class="kpi-value">${C.formatINR(bankBal, 0)}</div>
            <div class="kpi-meta">HDFC &amp; Linked Accounts</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card warning">
            <div class="kpi-label"><span>Customer Outstanding</span><i class="bi bi-person-exclamation text-warning"></i></div>
            <div class="kpi-value">${C.formatINR(custOutstanding, 0)}</div>
            <div class="kpi-meta">Receivable from Parties</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card danger">
            <div class="kpi-label"><span>Karigar Outstanding</span><i class="bi bi-hammer text-danger"></i></div>
            <div class="kpi-value">${C.formatINR(karigarOutstandingCash, 0)}</div>
            <div class="kpi-meta">Fine Due: ${C.formatWeight(karigarFineGrams)}</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card gold">
            <div class="kpi-label"><span>Total Gold Stock</span><i class="bi bi-gem text-warning"></i></div>
            <div class="kpi-value">${C.formatWeight(goldStockGrams)}</div>
            <div class="kpi-meta">In-Stock Tagged Net Wt</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card silver">
            <div class="kpi-label"><span>Total Silver Stock</span><i class="bi bi-box text-secondary"></i></div>
            <div class="kpi-value">${C.formatWeight(silverStockGrams)}</div>
            <div class="kpi-meta">In-Stock Tagged Net Wt</div>
          </div>
        </div>
        <div class="col">
          <div class="kpi-card success">
            <div class="kpi-label"><span>Today's Profit Est.</span><i class="bi bi-graph-up-arrow text-success"></i></div>
            <div class="kpi-value">${C.formatINR(todayProfit, 0)}</div>
            <div class="kpi-meta">Making + Margin Estimate</div>
          </div>
        </div>
      </div>

      <!-- Quick Voucher Shortcuts -->
      <div class="erp-card mb-3">
        <div class="erp-card-header">
          <h6 class="erp-card-title"><i class="bi bi-lightning-charge text-warning"></i> Quick Voucher Shortcuts</h6>
          <span class="text-muted small">Keyboard: Alt+S (Sales) &bull; Alt+P (Purchase) &bull; Alt+T (Tags) &bull; Alt+K (Karigar)</span>
        </div>
        <div class="erp-card-body py-2">
          <div class="row g-2 row-cols-2 row-cols-sm-4 row-cols-lg-8">
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('sales/new')"><i class="bi bi-receipt"></i><span>Sales Bill</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('purchase/new')"><i class="bi bi-bag-plus"></i><span>Purchase</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('tagging/new')"><i class="bi bi-upc-scan"></i><span>New Tag</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('karigar/issue')"><i class="bi bi-hammer"></i><span>Karigar Issue</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('karigar/receive')"><i class="bi bi-box-arrow-in-down"></i><span>Karigar Recv</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('receipts/receipts')"><i class="bi bi-cash-coin"></i><span>Receipt</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('receipts/payments')"><i class="bi bi-credit-card"></i><span>Payment</span></button></div>
            <div class="col"><button class="shortcut-btn w-100" onclick="ERP.Nav.navigate('reports/center')"><i class="bi bi-bar-chart-line"></i><span>Reports</span></button></div>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="row g-3 mb-3">
        <div class="col-lg-6">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-bar-chart text-primary"></i> Daily Sales Chart (Last 7 Days)</h6>
              <span class="badge badge-soft-primary">INR</span>
            </div>
            <div class="erp-card-body">
              <canvas id="dailySalesChart" height="170"></canvas>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-graph-up text-success"></i> Monthly Sales Trend (FY 2026-27)</h6>
              <span class="badge badge-soft-success">Gold vs Silver</span>
            </div>
            <div class="erp-card-body">
              <canvas id="monthlySalesChart" height="170"></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Widgets Row -->
      <div class="row g-3 mb-3">
        <!-- Gold/Silver Stock Summary -->
        <div class="col-lg-5">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-boxes text-warning"></i> Gold / Silver Stock Summary</h6>
              <a href="#inventory/stock" class="small text-decoration-none">View All</a>
            </div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead>
                  <tr>
                    <th>Metal &amp; Purity</th>
                    <th class="text-end">Tags</th>
                    <th class="text-end">Net Wt (g)</th>
                    <th class="text-end">Est. Value</th>
                  </tr>
                </thead>
                <tbody>
                  ${Object.entries(purityBreakdown).map(([k, v]) => `
                    <tr>
                      <td class="fw-medium">${k}</td>
                      <td class="text-end tabular-nums">${v.pcs}</td>
                      <td class="text-end tabular-nums">${v.netWeight.toFixed(3)}</td>
                      <td class="text-end tabular-nums">${C.formatINR(v.value, 0)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Recent Transactions -->
        <div class="col-lg-7">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-clock-history text-primary"></i> Recent Transactions</h6>
              <a href="#accounting/daybook" class="small text-decoration-none">Day Book</a>
            </div>
            <div class="table-responsive">
              <table class="table table-sm erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Voucher</th>
                    <th>Type</th>
                    <th>Party</th>
                    <th class="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  ${recentTxns.map(t => `
                    <tr>
                      <td class="tabular-nums">${t.date}</td>
                      <td class="fw-semibold">${t.ref}</td>
                      <td><span class="badge badge-soft-${t.badge}">${t.type}</span></td>
                      <td>${t.party}</td>
                      <td class="text-end tabular-nums fw-semibold">${C.formatINR(t.amount)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Activity, Pending Karigar & Low Stock -->
      <div class="row g-3">
        <div class="col-lg-4">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-person-lines-fill text-info"></i> Recent Customer Activity</h6>
            </div>
            <div class="list-group list-group-flush small">
              ${(d.sales || []).slice(0, 3).map(s => `
                <div class="list-group-item">
                  <div class="d-flex justify-content-between fw-semibold">
                    <span>${s.customerName}</span>
                    <span class="text-success">${C.formatINR(s.grandTotal, 0)}</span>
                  </div>
                  <div class="text-muted" style="font-size:11px;">${s.id} &bull; ${s.items.map(i => i.itemName).join(', ')}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-hammer text-warning"></i> Pending Karigar Receipts</h6>
              <a href="#karigar/pending" class="small text-decoration-none">Manage</a>
            </div>
            <div class="list-group list-group-flush small">
              ${pendingKarigar.length ? pendingKarigar.map(k => `
                <div class="list-group-item">
                  <div class="d-flex justify-content-between fw-semibold">
                    <span>${k.karigarName}</span>
                    <span class="badge badge-soft-warning">${k.fineWeight}g Fine</span>
                  </div>
                  <div class="text-muted" style="font-size:11px;">${k.id} &bull; ${k.item} &bull; Due: ${k.expectedReturnDate}</div>
                </div>
              `).join('') : '<div class="p-3 text-muted text-center">No pending karigar issues.</div>'}
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="erp-card h-100">
            <div class="erp-card-header">
              <h6 class="erp-card-title"><i class="bi bi-exclamation-triangle text-danger"></i> Low Stock Alerts</h6>
              <a href="#inventory/stock" class="small text-decoration-none">Stock</a>
            </div>
            <div class="list-group list-group-flush small">
              ${lowStockItems.length ? lowStockItems.slice(0, 4).map(it => `
                <div class="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <div class="fw-semibold">${it.name}</div>
                    <div class="text-muted" style="font-size:11px;">Min: ${it.minStockGrams}g &bull; ${it.purity}</div>
                  </div>
                  <span class="badge badge-soft-danger">${(stockByItem[it.id] || 0).toFixed(2)}g</span>
                </div>
              `).join('') : '<div class="p-3 text-success text-center">All items above minimum stock level.</div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    renderCharts(todayGoldSales + todaySilverSales);
  }

  function renderCharts(todayTotal) {
    if (typeof Chart === 'undefined') return;
    const dailyCanvas = document.getElementById('dailySalesChart');
    const monthlyCanvas = document.getElementById('monthlySalesChart');

    if (dailyChartInstance) dailyChartInstance.destroy();
    if (monthlyChartInstance) monthlyChartInstance.destroy();

    if (dailyCanvas) {
      dailyChartInstance = new Chart(dailyCanvas, {
        type: 'bar',
        data: {
          labels: ['Day -6', 'Day -5', 'Day -4', 'Day -3', 'Day -2', 'Yesterday', 'Today'],
          datasets: [{
            label: 'Daily Sales (₹)',
            data: [145000, 210000, 185000, 320000, 162946, 295000, todayTotal || 271405],
            backgroundColor: '#2563EB',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            y: { ticks: { callback: v => '₹' + (v / 1000).toFixed(0) + 'k' } }
          }
        }
      });
    }

    if (monthlyCanvas) {
      monthlyChartInstance = new Chart(monthlyCanvas, {
        type: 'line',
        data: {
          labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [
            {
              label: 'Gold Sales (₹ Lakhs)',
              data: [18.5, 22.1, 19.4, 24.0, 27.5, 31.2, 42.8, 48.5, 36.2],
              borderColor: '#D97706',
              backgroundColor: 'rgba(217, 119, 6, 0.1)',
              tension: 0.3,
              fill: true
            },
            {
              label: 'Silver Sales (₹ Lakhs)',
              data: [2.1, 2.5, 2.2, 2.8, 3.1, 3.6, 5.4, 6.2, 4.1],
              borderColor: '#64748B',
              tension: 0.3
            }
          ]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } }
        }
      });
    }
  }

  window.ERP.Modules.dashboard = { render };
})();
