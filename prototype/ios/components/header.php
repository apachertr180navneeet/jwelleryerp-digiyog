<?php
if (!isset($iosActiveTab)) $iosActiveTab = 'home';
if (!isset($iosPageTitle)) $iosPageTitle = 'SwarnaERP iOS';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <title><?php echo htmlspecialchars($iosPageTitle); ?></title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root {
      --ios-navy: #14243A;
      --ios-gold: #D4AF37;
      --ios-ivory: #F8F5ED;
      --ios-charcoal: #263447;
      --ios-green: #16845B;
      --ios-red: #B8323A;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif;
      font-size: 14px;
      line-height: 1.45;
      background: #0F172A;
      color: var(--ios-charcoal);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }
    .ios-shell {
      width: 100%;
      max-width: 414px;
      height: 100vh;
      max-height: 880px;
      background: var(--ios-ivory);
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.6);
      transition: max-width 0.25s ease, max-height 0.25s ease;
    }
    @media (min-width: 500px) {
      .ios-shell { border-radius: 44px; border: 10px solid #1C1C1E; height: 94vh; }
    }
    body.ipad-view .ios-shell {
      max-width: 1024px;
      max-height: 740px;
      border-radius: 30px;
      border: 12px solid #1C1C1E;
    }
    .ios-island {
      width: 112px; height: 26px; background: #000000; border-radius: 20px;
      position: absolute; top: 8px; left: 50%; transform: translateX(-50%); z-index: 50;
    }
    body.ipad-view .ios-island { display: none; }
    .ios-statusbar {
      background: rgba(20, 36, 58, 0.98);
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 600;
      padding: 11px 22px 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    body.ipad-view .ios-statusbar { padding-top: 6px; }
    .ios-navbar {
      background: rgba(20, 36, 58, 0.95);
      backdrop-filter: saturate(180%) blur(20px);
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      color: #FFFFFF;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
      border-bottom: 0.5px solid rgba(212, 175, 55, 0.3);
    }
    .ios-rates-strip {
      background: #1D3352;
      color: #FFFFFF;
      padding: 7px 14px;
      display: flex;
      gap: 8px;
      overflow-x: auto;
      white-space: nowrap;
      flex-shrink: 0;
      scrollbar-width: none;
      cursor: pointer;
    }
    .ios-rates-strip::-webkit-scrollbar { display: none; }
    .ios-rate-chip {
      background: rgba(212, 175, 55, 0.18);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #FDE68A;
      border-radius: 20px;
      padding: 3px 12px;
      font-size: 12px;
      font-weight: 600;
    }
    .ios-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px 14px 92px;
      -webkit-overflow-scrolling: touch;
    }
    .ios-body .small { font-size: 13px !important; }
    .ios-body .form-control-sm,
    .ios-body .form-select-sm {
      min-height: 42px; font-size: 14px; border-radius: 11px; padding: 8px 12px;
    }
    .ios-card {
      background: #FFFFFF;
      border-radius: 14px;
      padding: 15px;
      margin-bottom: 12px;
      box-shadow: 0 1px 4px rgba(20, 36, 58, 0.06);
    }
    .ios-kpi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
    body.ipad-view .ios-kpi-grid { grid-template-columns: repeat(4, 1fr); }
    .ios-kpi {
      background: #FFFFFF;
      border-radius: 14px;
      padding: 14px;
      border-left: 4px solid var(--ios-gold);
      box-shadow: 0 1px 4px rgba(20, 36, 58, 0.06);
    }
    .ios-kpi.green { border-left-color: var(--ios-green); }
    .ios-kpi.red { border-left-color: var(--ios-red); }
    .ios-kpi.navy { border-left-color: var(--ios-navy); }
    .ios-kpi-lbl { font-size: 11px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; }
    .ios-kpi-val { font-size: 18px; font-weight: 700; color: var(--ios-charcoal); margin-top: 4px; font-variant-numeric: tabular-nums; }
    .ios-action-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .ios-action-btn {
      display: block; text-decoration: none; background: #F8F5ED; border-radius: 12px;
      padding: 12px 4px; text-align: center; font-size: 12px; font-weight: 600; color: var(--ios-charcoal);
    }
    .ios-action-btn i { display: block; font-size: 20px; color: var(--ios-gold); margin-bottom: 4px; }
    .ios-seg { display: flex; background: rgba(20, 36, 58, 0.08); border-radius: 10px; padding: 3px; margin-bottom: 12px; gap: 4px; }
    .ios-seg a {
      flex: 1; text-align: center; text-decoration: none; border-radius: 8px;
      padding: 7px 10px; font-size: 13px; font-weight: 600; color: var(--ios-charcoal);
    }
    .ios-seg a.active { background: #FFFFFF; color: var(--ios-navy); box-shadow: 0 2px 6px rgba(0,0,0,0.12); }
    .ios-tabbar {
      position: absolute; bottom: 0; left: 0; right: 0; height: 76px;
      background: rgba(20, 36, 58, 0.94);
      backdrop-filter: saturate(180%) blur(20px);
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      border-top: 0.5px solid rgba(255, 255, 255, 0.16);
      display: flex; justify-content: space-around; align-items: center;
      padding: 6px 8px 18px; z-index: 20;
    }
    .ios-tab-btn {
      text-decoration: none; color: #94A3B8; display: flex; flex-direction: column;
      align-items: center; font-size: 11px; font-weight: 600; gap: 2px; flex: 1;
    }
    .ios-tab-btn i { font-size: 20px; }
    .ios-tab-btn.active { color: var(--ios-gold); }
    .ios-fab {
      position: absolute; right: 16px; bottom: 90px; width: 52px; height: 52px; border-radius: 50%;
      background: var(--ios-gold); color: var(--ios-navy); text-decoration: none; font-size: 24px;
      display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(20, 36, 58, 0.38); z-index: 21;
    }
    .btn-gold { background: var(--ios-gold); color: var(--ios-navy); font-weight: 700; font-size: 14px; border: none; border-radius: 11px; min-height: 42px; }
    .ios-home-bar {
      position: absolute; bottom: 6px; left: 50%; transform: translateX(-50%);
      width: 134px; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.45); z-index: 30; pointer-events: none;
    }
    .ios-toast {
      position: absolute; bottom: 88px; left: 16px; right: 16px; background: #14243A; color: #fff;
      padding: 10px 14px; border-radius: 12px; font-size: 13px; z-index: 40; border-left: 4px solid var(--ios-gold); display: none;
    }
    .ios-sheet-backdrop { position: absolute; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 35; display: none; align-items: flex-end; }
    .ios-sheet-backdrop.open { display: flex; }
    .ios-sheet { width: 100%; max-height: 85%; background: #FFFFFF; border-top-left-radius: 22px; border-top-right-radius: 22px; padding: 14px 16px 24px; overflow-y: auto; }
    .ios-sheet-handle { width: 38px; height: 4px; border-radius: 2px; background: #CBD5E1; margin: 0 auto 12px; }
  </style>
</head>
<body>
  <div class="ios-shell">
    <div class="ios-island"></div>
    <div class="ios-statusbar">
      <span>9:41</span>
      <span><i class="bi bi-reception-4 me-1"></i><i class="bi bi-wifi me-1"></i><i class="bi bi-battery-full"></i></span>
    </div>
    <header class="ios-navbar">
      <div class="d-flex align-items-center gap-2" style="flex:1;min-width:0;">
        <span class="rounded-2 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width:32px;height:32px;background:var(--ios-gold);color:var(--ios-navy);"><i class="bi bi-gem"></i></span>
        <div style="min-width:0;">
          <div class="fw-bold lh-1" style="font-size:15px;">SwarnaERP iOS</div>
          <div class="text-truncate" id="iosCompanySub" style="font-size:11px;color:#E5C86B;">Shree Ganesh Jewellers</div>
        </div>
      </div>
      <div class="d-flex align-items-center gap-1 flex-shrink-0">
        <button type="button" id="iosDeviceToggle" class="btn btn-sm py-1 px-2 text-white" style="background:rgba(255,255,255,0.14);font-size:11px;" title="Toggle iPhone / iPad"><i class="bi bi-tablet me-1"></i>iPad</button>
        <button type="button" id="iosBtnRates" class="btn btn-sm py-1 px-2 text-warning" style="background:rgba(212,175,55,0.16);font-size:11px;border:1px solid rgba(212,175,55,0.4);"><i class="bi bi-coin"></i></button>
        <a href="../index.php" class="btn btn-sm py-1 px-2 text-white" style="background:rgba(255,255,255,0.12);font-size:11px;" title="Desktop ERP"><i class="bi bi-laptop"></i></a>
      </div>
    </header>
    <div class="ios-rates-strip" id="iosRatesStrip" title="Tap to update metal rates"></div>
