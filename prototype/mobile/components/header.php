<?php
if (!isset($mActiveTab)) $mActiveTab = 'home';
if (!isset($mPageTitle)) $mPageTitle = 'SwarnaERP Mobile';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title><?php echo htmlspecialchars($mPageTitle); ?></title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <link href="../assets/css/ios-app.css?v=1" rel="stylesheet" />
  <style>
    :root {
      --m-navy: #14243A;
      --m-navy-light: #1D3352;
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
      font-size: 14px;
      line-height: 1.45;
      background: #0F172A;
      color: var(--m-charcoal);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .android-shell {
      width: 100%;
      max-width: 420px;
      height: 100vh;
      max-height: 880px;
      background: var(--m-ivory);
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    @media (min-width: 500px) {
      .android-shell { border-radius: 30px; border: 8px solid #1E293B; height: 94vh; }
    }
    .m-statusbar {
      background: var(--m-navy);
      color: rgba(255,255,255,0.9);
      font-size: 12px;
      font-weight: 500;
      padding: 5px 18px 3px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    .m-appbar {
      background: var(--m-navy);
      color: #fff;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
      border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    }
    .m-rates-strip {
      background: var(--m-navy-light);
      color: #fff;
      padding: 8px 14px;
      display: flex;
      gap: 8px;
      overflow-x: auto;
      white-space: nowrap;
      flex-shrink: 0;
      scrollbar-width: none;
      cursor: pointer;
    }
    .m-rates-strip::-webkit-scrollbar { display: none; }
    .m-rate-chip {
      background: rgba(212, 175, 55, 0.18);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #FDE68A;
      border-radius: 20px;
      padding: 4px 12px;
      font-size: 12px;
      font-weight: 600;
    }
    .m-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px 14px 86px;
      -webkit-overflow-scrolling: touch;
    }
    .m-body .small { font-size: 13px !important; }
    .m-body .form-control-sm,
    .m-body .form-select-sm {
      min-height: 42px;
      font-size: 14px;
      border-radius: 10px;
      padding: 8px 12px;
    }
    .m-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 15px;
      margin-bottom: 12px;
      box-shadow: 0 2px 10px rgba(20, 36, 58, 0.06);
      border: 1px solid #E6E0D4;
    }
    .m-kpi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
    .m-kpi {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 14px;
      border: 1px solid #E6E0D4;
      border-left: 4px solid var(--m-gold);
      box-shadow: 0 2px 8px rgba(20, 36, 58, 0.05);
    }
    .m-kpi.green { border-left-color: var(--m-green); }
    .m-kpi.red { border-left-color: var(--m-red); }
    .m-kpi.navy { border-left-color: var(--m-navy); }
    .m-kpi-lbl { font-size: 11px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; }
    .m-kpi-val { font-size: 18px; font-weight: 700; color: var(--m-charcoal); margin-top: 4px; font-variant-numeric: tabular-nums; }
    .m-action-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .m-action-btn {
      display: block;
      text-decoration: none;
      background: #F8F5ED;
      border: 1px solid #E6E0D4;
      border-radius: 12px;
      padding: 12px 4px;
      text-align: center;
      font-size: 12px;
      font-weight: 600;
      color: var(--m-charcoal);
      cursor: pointer;
    }
    .m-action-btn i { display: block; font-size: 20px; color: var(--m-gold); margin-bottom: 4px; }
    .m-seg { display: flex; background: #EAE4D7; border-radius: 12px; padding: 4px; margin-bottom: 12px; gap: 4px; }
    .m-seg a {
      flex: 1; text-align: center; text-decoration: none; border-radius: 9px;
      padding: 8px 10px; font-size: 13px; font-weight: 600; color: var(--m-charcoal);
    }
    .m-seg a.active { background: #FFFFFF; color: var(--m-navy); box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
    .m-bottom-nav {
      position: absolute; bottom: 0; left: 0; right: 0; height: 68px;
      background: var(--m-navy); border-top: 1px solid rgba(212, 175, 55, 0.3);
      display: flex; justify-content: space-around; align-items: center; padding: 6px; z-index: 20;
    }
    .m-nav-btn {
      text-decoration: none; color: #CBD5E1; display: flex; flex-direction: column;
      align-items: center; font-size: 11.5px; font-weight: 600; gap: 3px; flex: 1;
    }
    .m-nav-pill { width: 52px; height: 28px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
    .m-nav-btn.active { color: #FFFFFF; }
    .m-nav-btn.active .m-nav-pill { background: var(--m-gold); color: var(--m-navy); }
    .m-fab {
      position: absolute; right: 16px; bottom: 82px; width: 56px; height: 56px; border-radius: 16px;
      background: var(--m-gold); color: var(--m-navy); text-decoration: none; font-size: 24px;
      display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(20, 36, 58, 0.35); z-index: 21;
    }
    .btn-gold { background: var(--m-gold); color: var(--m-navy); font-weight: 700; font-size: 14px; border: none; border-radius: 10px; min-height: 42px; }
    .m-toast {
      position: absolute; bottom: 76px; left: 16px; right: 16px; background: #14243A; color: #fff;
      padding: 10px 14px; border-radius: 10px; font-size: 12.5px; z-index: 40; border-left: 4px solid var(--m-gold); display: none;
    }
    .m-sheet-backdrop { position: absolute; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 35; display: none; align-items: flex-end; }
    .m-sheet-backdrop.open { display: flex; }
    .m-sheet { width: 100%; max-height: 85%; background: #FFFFFF; border-top-left-radius: 20px; border-top-right-radius: 20px; padding: 14px 16px 20px; overflow-y: auto; }
    .m-sheet-handle { width: 40px; height: 4px; border-radius: 2px; background: #CBD5E1; margin: 0 auto 10px; }
  </style>
</head>
<body>
  <div class="android-shell">
    <div class="ios-dynamic-island"></div>
    <div class="m-statusbar">
      <span>9:41</span>
      <span><i class="bi bi-wifi me-1"></i><i class="bi bi-reception-4 me-1"></i><i class="bi bi-battery-full"></i></span>
    </div>
    <header class="m-appbar">
      <div class="d-flex align-items-center gap-2 min-width-0">
        <span class="rounded-2 d-inline-flex align-items-center justify-content-center" style="width:32px;height:32px;background:var(--m-gold);color:var(--m-navy);flex-shrink:0;"><i class="bi bi-gem"></i></span>
        <div class="text-truncate">
          <div class="fw-bold lh-1" style="font-size:14px;">SwarnaERP Mobile</div>
          <div class="text-truncate" id="mCompanySub" style="font-size:10.5px;color:#E5C86B;">Shree Ganesh Jewellers</div>
        </div>
      </div>
      <div class="d-flex align-items-center gap-1">
        <button type="button" id="mBtnOsToggle" class="btn btn-sm py-1 px-2 text-white" style="background:rgba(255,255,255,0.14);font-size:11px;" title="Switch iOS / Android UI"><i class="bi bi-apple"></i></button>
        <button type="button" id="mBtnRates" class="btn btn-sm py-1 px-2 text-warning" style="background:rgba(212,175,55,0.16);font-size:11px;border:1px solid rgba(212,175,55,0.4);"><i class="bi bi-coin"></i> Rates</button>
        <a href="../index.php" class="btn btn-sm py-1 px-2 text-white" style="background:rgba(255,255,255,0.12);font-size:11px;" title="Desktop ERP"><i class="bi bi-laptop"></i></a>
      </div>
    </header>
    <div class="m-rates-strip" id="mRatesStrip" title="Tap to update metal rates"></div>
