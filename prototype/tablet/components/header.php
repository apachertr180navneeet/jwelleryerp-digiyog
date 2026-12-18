<?php
if (!isset($tActiveTab)) $tActiveTab = 'home';
if (!isset($tPageTitle)) $tPageTitle = 'SwarnaERP Tablet';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <title><?php echo htmlspecialchars($tPageTitle); ?></title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root {
      --t-navy: #14243A;
      --t-gold: #D4AF37;
      --t-ivory: #F8F5ED;
      --t-charcoal: #263447;
      --t-green: #16845B;
      --t-red: #B8323A;
      --t-border: #E6E0D4;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.45;
      background: #0F172A;
      color: var(--t-charcoal);
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .tablet-shell {
      display: flex;
      height: 100vh;
      width: 100%;
      background: var(--t-ivory);
      overflow: hidden;
    }
    @media (min-width: 1080px) {
      .tablet-shell {
        max-width: 1024px;
        max-height: 740px;
        height: 92vh;
        border-radius: 24px;
        border: 10px solid #1E293B;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
      }
    }
    /* Tablet Icon-Rail Sidebar */
    .t-rail {
      width: 84px;
      background: var(--t-navy);
      color: #CBD5E1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 12px 7px;
      gap: 6px;
      flex-shrink: 0;
      overflow-y: auto;
      border-right: 1px solid rgba(212, 175, 55, 0.25);
    }
    .t-brand {
      width: 44px; height: 44px; border-radius: 12px;
      background: var(--t-gold); color: var(--t-navy);
      display: flex; align-items: center; justify-content: center;
      font-size: 21px; margin-bottom: 6px; flex-shrink: 0;
    }
    .t-rail-item {
      width: 100%;
      padding: 9px 4px;
      border-radius: 10px;
      text-decoration: none;
      color: #CBD5E1;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 11.5px;
      font-weight: 600;
      gap: 4px;
      transition: background-color 0.15s, color 0.15s;
    }
    .t-rail-item i { font-size: 20px; }
    .t-rail-item:hover { background: rgba(212, 175, 55, 0.16); color: #fff; }
    .t-rail-item.active { background: var(--t-gold); color: var(--t-navy); font-weight: 700; }

    /* Tablet Main Area */
    .t-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      overflow: hidden;
    }
    .t-topbar {
      height: 60px;
      background: #FFFFFF;
      border-bottom: 1px solid var(--t-border);
      padding: 0 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-shrink: 0;
    }
    .t-rate-pill {
      background: #FBF4DC;
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #7D600B;
      border-radius: 8px;
      padding: 4px 11px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .t-content {
      flex: 1;
      overflow-y: auto;
      padding: 16px 18px;
    }
    .t-content .small { font-size: 13px !important; }
    .t-content .table { font-size: 13.5px; }
    .t-content .table th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.3px; padding: 9px 10px; }
    .t-content .table td { padding: 9px 10px; }
    .t-content .form-control-sm,
    .t-content .form-select-sm {
      min-height: 38px;
      font-size: 13.5px;
      border-radius: 8px;
    }
    .t-card {
      background: #FFFFFF;
      border: 1px solid var(--t-border);
      border-radius: 14px;
      box-shadow: 0 2px 8px rgba(20, 36, 58, 0.05);
    }
    .t-card-hdr {
      padding: 12px 16px;
      border-bottom: 1px solid var(--t-border);
      font-weight: 700;
      font-size: 14.5px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .t-kpi {
      background: #FFFFFF;
      border: 1px solid var(--t-border);
      border-left: 4px solid var(--t-gold);
      border-radius: 14px;
      padding: 14px 16px;
    }
    .t-kpi.green { border-left-color: var(--t-green); }
    .t-kpi.navy { border-left-color: var(--t-navy); }
    .t-kpi.red { border-left-color: var(--t-red); }
    .btn-gold { background: var(--t-gold); color: var(--t-navy); font-weight: 700; font-size: 13.5px; border: none; border-radius: 9px; min-height: 38px; }
    .btn-gold:hover { background: #BE9B2B; color: var(--t-navy); }
    .t-toast {
      position: fixed; bottom: 18px; right: 18px;
      background: var(--t-navy); color: #fff;
      padding: 10px 16px; border-radius: 10px;
      border-left: 4px solid var(--t-gold);
      font-size: 13px; z-index: 1080; display: none;
    }
  </style>
</head>
<body>
  <div class="tablet-shell">
    <!-- Tablet Icon-Rail Sidebar -->
    <aside class="t-rail" aria-label="Tablet Navigation">
      <div class="t-brand"><i class="bi bi-gem"></i></div>
      <a href="index.php" class="t-rail-item <?php echo $tActiveTab === 'home' ? 'active' : ''; ?>"><i class="bi bi-speedometer2"></i><span>Home</span></a>
      <a href="pos.php" class="t-rail-item <?php echo $tActiveTab === 'pos' ? 'active' : ''; ?>"><i class="bi bi-calculator"></i><span>POS</span></a>
      <a href="sales.php" class="t-rail-item <?php echo $tActiveTab === 'sales' ? 'active' : ''; ?>"><i class="bi bi-receipt"></i><span>Sales</span></a>
      <a href="stock.php" class="t-rail-item <?php echo $tActiveTab === 'stock' ? 'active' : ''; ?>"><i class="bi bi-upc-scan"></i><span>Tags</span></a>
      <a href="new-tag.php" class="t-rail-item <?php echo $tActiveTab === 'new-tag' ? 'active' : ''; ?>"><i class="bi bi-plus-square"></i><span>New Tag</span></a>
      <a href="karigar.php" class="t-rail-item <?php echo $tActiveTab === 'karigar' ? 'active' : ''; ?>"><i class="bi bi-hammer"></i><span>Karigar</span></a>
      <a href="accounts.php" class="t-rail-item <?php echo $tActiveTab === 'accounts' ? 'active' : ''; ?>"><i class="bi bi-people"></i><span>Parties</span></a>
      <a href="purchase.php" class="t-rail-item <?php echo $tActiveTab === 'purchase' ? 'active' : ''; ?>"><i class="bi bi-bag-plus"></i><span>Purchase</span></a>
      <a href="receipts.php" class="t-rail-item <?php echo $tActiveTab === 'receipts' ? 'active' : ''; ?>"><i class="bi bi-cash-coin"></i><span>Receipts</span></a>
      <a href="reports.php" class="t-rail-item <?php echo $tActiveTab === 'reports' ? 'active' : ''; ?>"><i class="bi bi-bar-chart"></i><span>Reports</span></a>
    </aside>

    <!-- Main Workspace -->
    <div class="t-main">
      <header class="t-topbar">
        <div class="d-flex align-items-center gap-3 min-width-0">
          <div class="fw-bold text-truncate" id="tCompanyName" style="color:var(--t-navy);font-size:15px;">Shree Ganesh Jewellers Pvt. Ltd.</div>
          <div class="d-none d-md-flex gap-2" id="tRatesBox"></div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-light text-dark border" id="tUserBadge" style="font-size:11.5px;">Admin</span>
          <a href="../index.php" class="btn btn-sm btn-outline-secondary" title="Desktop ERP"><i class="bi bi-laptop me-1"></i>Desktop</a>
          <a href="../mobile/index.php" class="btn btn-sm btn-outline-secondary" title="Mobile App"><i class="bi bi-phone me-1"></i>Mobile</a>
          <button type="button" id="tLogoutBtn" class="btn btn-sm btn-outline-danger" title="Switch User"><i class="bi bi-box-arrow-right"></i></button>
        </div>
      </header>
