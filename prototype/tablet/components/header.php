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
  <link href="../assets/css/ios-app.css?v=1" rel="stylesheet" />
  <style>
    :root {
      --t-navy: #14243A;
      --t-navy-light: #1D3352;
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
      flex-direction: column;
      height: 100vh;
      width: 100%;
      background: var(--t-ivory);
      position: relative;
      overflow: hidden;
    }
    @media (min-width: 1080px) {
      .tablet-shell {
        max-width: 1024px;
        max-height: 740px;
        height: 92vh;
        border-radius: 26px;
        border: 10px solid #1E293B;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
      }
    }
    /* Tablet App Status & Top Bar (Mobile-inspired) */
    .t-statusbar {
      background: var(--t-navy);
      color: rgba(255,255,255,0.88);
      font-size: 12px;
      font-weight: 500;
      padding: 4px 20px 2px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    .t-topbar {
      background: var(--t-navy);
      color: #FFFFFF;
      padding: 10px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-shrink: 0;
      border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    }
    .t-brand {
      width: 34px; height: 34px; border-radius: 10px;
      background: var(--t-gold); color: var(--t-navy);
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; flex-shrink: 0;
    }
    .t-rates-strip {
      background: var(--t-navy-light);
      color: #FFFFFF;
      padding: 7px 18px;
      display: flex;
      align-items: center;
      gap: 10px;
      overflow-x: auto;
      white-space: nowrap;
      flex-shrink: 0;
      scrollbar-width: none;
    }
    .t-rates-strip::-webkit-scrollbar { display: none; }
    .t-rate-pill {
      background: rgba(212, 175, 55, 0.18);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #FDE68A;
      border-radius: 20px;
      padding: 3px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    /* Main Scrollable Content */
    .t-content {
      flex: 1;
      overflow-y: auto;
      padding: 16px 20px 88px;
      -webkit-overflow-scrolling: touch;
    }
    .t-content .small { font-size: 13px !important; }
    .t-content .table { font-size: 13.5px; }
    .t-content .table th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.3px; padding: 9px 10px; }
    .t-content .table td { padding: 9px 10px; }
    .t-content .form-control-sm,
    .t-content .form-select-sm {
      min-height: 40px;
      font-size: 14px;
      border-radius: 10px;
    }
    .t-card {
      background: #FFFFFF;
      border: 1px solid var(--t-border);
      border-radius: 16px;
      box-shadow: 0 2px 10px rgba(20, 36, 58, 0.06);
    }
    .t-card-hdr {
      padding: 12px 16px;
      border-bottom: 1px solid var(--t-border);
      font-weight: 700;
      font-size: 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .t-kpi {
      background: #FFFFFF;
      border: 1px solid var(--t-border);
      border-left: 4px solid var(--t-gold);
      border-radius: 16px;
      padding: 14px 16px;
      box-shadow: 0 2px 8px rgba(20, 36, 58, 0.05);
    }
    .t-kpi.green { border-left-color: var(--t-green); }
    .t-kpi.navy { border-left-color: var(--t-navy); }
    .t-kpi.red { border-left-color: var(--t-red); }
    .btn-gold { background: var(--t-gold); color: var(--t-navy); font-weight: 700; font-size: 14px; border: none; border-radius: 10px; min-height: 40px; }
    .btn-gold:hover { background: #BE9B2B; color: var(--t-navy); }

    /* Tablet Bottom Navigation Bar (Mobile Material-3 Style) */
    .t-bottom-nav {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 68px;
      background: var(--t-navy);
      border-top: 1px solid rgba(212, 175, 55, 0.3);
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 6px 16px;
      z-index: 20;
    }
    .t-nav-btn {
      text-decoration: none;
      color: #CBD5E1;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 11.5px;
      font-weight: 600;
      gap: 3px;
      flex: 1;
    }
    .t-nav-pill {
      width: 54px; height: 28px;
      border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 18px;
      transition: background-color 0.15s;
    }
    .t-nav-btn.active { color: #FFFFFF; }
    .t-nav-btn.active .t-nav-pill { background: var(--t-gold); color: var(--t-navy); }
    .t-nav-btn:hover { color: #FFFFFF; }

    /* Tablet Floating Action Button */
    .t-fab {
      position: absolute;
      right: 20px; bottom: 82px;
      width: 54px; height: 54px;
      border-radius: 16px;
      background: var(--t-gold); color: var(--t-navy);
      text-decoration: none; font-size: 24px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 16px rgba(20, 36, 58, 0.35);
      z-index: 21;
    }
    .t-toast {
      position: absolute; bottom: 82px; right: 20px;
      background: var(--t-navy); color: #fff;
      padding: 10px 16px; border-radius: 10px;
      border-left: 4px solid var(--t-gold);
      font-size: 13px; z-index: 40; display: none;
    }
  </style>
</head>
<body>
  <div class="tablet-shell">
    <!-- Tablet Status Bar -->
    <div class="t-statusbar">
      <span>18:16</span>
      <span><i class="bi bi-wifi me-1"></i><i class="bi bi-reception-4 me-1"></i><i class="bi bi-battery-full"></i></span>
    </div>

    <!-- Tablet Top App Bar -->
    <header class="t-topbar">
      <div class="d-flex align-items-center gap-2" style="flex:1;min-width:0;">
        <div style="background:#F8F5ED;border-radius:8px;padding:3px 10px;display:inline-flex;align-items:center;flex-shrink:0;">
          <img src="../assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:26px;width:auto;object-fit:contain;" />
        </div>
        <div class="text-truncate d-none d-md-block" id="tCompanyName" style="font-size:12px;color:#E5C86B;">Shreem Jewellers</div>
      </div>
      <div class="d-flex align-items-center gap-2 flex-shrink-0">
        <span class="badge d-none d-sm-inline-block" id="tUserBadge" style="background:rgba(212,175,55,0.18);color:#FDE68A;border:1px solid rgba(212,175,55,0.4);font-size:11.5px;">Admin</span>
        <button type="button" id="tBtnOsToggle" class="btn btn-sm text-white text-nowrap" style="background:rgba(255,255,255,0.14);font-size:12px;" title="Switch iPadOS / Android UI"><i class="bi bi-apple me-1"></i>iOS</button>
        <a href="../index.php" class="btn btn-sm text-white text-nowrap" style="background:rgba(255,255,255,0.12);font-size:12px;"><i class="bi bi-laptop me-1"></i>Desktop</a>
        <a href="../mobile/index.php" class="btn btn-sm text-white text-nowrap" style="background:rgba(255,255,255,0.12);font-size:12px;"><i class="bi bi-phone me-1"></i>Mobile</a>
        <button type="button" id="tLogoutBtn" class="btn btn-sm text-white" style="background:rgba(184,50,58,0.65);font-size:12px;" title="Switch User"><i class="bi bi-box-arrow-right"></i></button>
      </div>
    </header>

    <!-- Live Metal Rates Strip -->
    <div class="t-rates-strip" id="tRatesBox"></div>
