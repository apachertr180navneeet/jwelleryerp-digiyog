<?php
$basePath = '../';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>Sign In — SwarnaERP iOS</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root { --ios-navy: #14243A; --ios-gold: #D4AF37; --ios-ivory: #F8F5ED; --ios-charcoal: #263447; }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif;
      font-size: 14px; background: #0F172A; display: flex; justify-content: center; align-items: center; min-height: 100vh;
    }
    .ios-shell {
      width: 100%; max-width: 414px; height: 100vh; max-height: 880px; background: var(--ios-ivory);
      display: flex; flex-direction: column; position: relative; overflow: hidden; box-shadow: 0 28px 70px rgba(0,0,0,0.6);
      transition: max-width 0.25s, max-height 0.25s;
    }
    @media (min-width: 500px) {
      .ios-shell { border-radius: 44px; border: 10px solid #1C1C1E; height: 94vh; }
    }
    body.ipad-view .ios-shell { max-width: 1024px; max-height: 740px; border-radius: 30px; border: 12px solid #1C1C1E; }
    .ios-island { width: 112px; height: 26px; background: #000; border-radius: 20px; position: absolute; top: 8px; left: 50%; transform: translateX(-50%); z-index: 50; }
    body.ipad-view .ios-island { display: none; }
    .ios-statusbar {
      background: var(--ios-navy); color: #fff; font-size: 12px; font-weight: 600;
      padding: 12px 22px 6px; display: flex; justify-content: space-between;
    }
    .ios-hero {
      background: rgba(20, 36, 58, 0.96); color: #fff; padding: 20px 20px 24px; text-align: center;
      border-bottom: 2px solid var(--ios-gold);
    }
    .ios-logo {
      width: 56px; height: 56px; border-radius: 16px; background: var(--ios-gold); color: var(--ios-navy);
      display: inline-flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: 8px;
    }
    .ios-login-body { flex: 1; overflow-y: auto; padding: 18px 18px 34px; }
    .ios-card { background: #fff; border-radius: 14px; padding: 16px; box-shadow: 0 1px 4px rgba(20,36,58,0.06); margin-bottom: 14px; }
    .form-control { min-height: 44px; border-radius: 11px; font-size: 14px; }
    .btn-gold { background: var(--ios-gold); color: var(--ios-navy); font-weight: 700; min-height: 44px; border-radius: 11px; border: none; font-size: 15px; }
    .ios-role-btn { width: 100%; text-align: left; background: #F8F5ED; border: 0.5px solid #E6E0D4; border-radius: 12px; padding: 10px 12px; cursor: pointer; }
    .ios-home-bar { position: absolute; bottom: 7px; left: 50%; transform: translateX(-50%); width: 134px; height: 5px; border-radius: 3px; background: rgba(20,36,58,0.3); }
  </style>
</head>
<body>
  <div class="ios-shell">
    <div class="ios-island"></div>
    <div class="ios-statusbar">
      <span>9:41</span>
      <span><i class="bi bi-reception-4 me-1"></i><i class="bi bi-wifi me-1"></i><i class="bi bi-battery-full"></i></span>
    </div>

    <div class="ios-hero">
      <div class="d-flex justify-content-end mb-1">
        <button type="button" id="iosDevBtn" class="btn btn-sm py-0 px-2 text-white" style="background:rgba(255,255,255,0.14);font-size:11px;"><i class="bi bi-tablet me-1"></i>iPad</button>
      </div>
      <div class="d-inline-block mb-2" style="background:#F8F5ED;border-radius:12px;padding:8px 16px;">
        <img src="../assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:40px;width:auto;object-fit:contain;" />
      </div>
      <div class="small" style="color:#E5C86B;">iPhone &amp; iPadOS Jewellery App</div>
    </div>

    <div class="ios-login-body">
      <div class="ios-card">
        <div id="iLoginErr" class="alert alert-danger py-2 small d-none"></div>
        <form id="iLoginForm">
          <div class="mb-3">
            <label class="form-label small fw-bold">Apple / Staff Email</label>
            <input type="email" id="iEmail" class="form-control" placeholder="rajesh@shreeganeshjewellers.in" required />
          </div>
          <div class="mb-3">
            <label class="form-label small fw-bold">Password</label>
            <input type="password" id="iPass" class="form-control" placeholder="Default: 123" required />
          </div>
          <button type="submit" class="btn btn-gold w-100"><i class="bi bi-apple me-1"></i> Sign In</button>
        </form>
      </div>

      <div class="ios-card">
        <div class="small fw-bold text-uppercase text-muted mb-2" style="font-size:11px;letter-spacing:0.5px;">1-Tap Role Login</div>
        <div class="d-flex flex-column gap-2" id="iQuickRoles"></div>
      </div>

      <div class="text-center small text-muted">
        <a href="../login.php" class="text-decoration-none me-3">Web Login</a>
        <a href="../mobile/login.php" class="text-decoration-none">Android Login</a>
      </div>
    </div>

    <div class="ios-home-bar"></div>
  </div>

  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/auth.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const syncDev = () => {
        const isIpad = localStorage.getItem('swarna_ios_device') === 'ipad';
        document.body.classList.toggle('ipad-view', isIpad);
        document.getElementById('iosDevBtn').innerHTML = isIpad ? '<i class="bi bi-phone me-1"></i>iPhone' : '<i class="bi bi-tablet me-1"></i>iPad';
      };
      syncDev();
      document.getElementById('iosDevBtn').addEventListener('click', () => {
        localStorage.setItem('swarna_ios_device', localStorage.getItem('swarna_ios_device') === 'ipad' ? 'iphone' : 'ipad');
        syncDev();
      });

      window.ERP.Data = window.ERP.Store.load();
      const users = (window.ERP.Data.settings?.users || []).filter(u => u.active);
      const box = document.getElementById('iQuickRoles');
      box.innerHTML = users.map(u => `
        <button type="button" class="ios-role-btn" data-uid="${u.id}">
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold">${u.name}</span>
            <span class="badge bg-dark">${u.role}</span>
          </div>
          <div class="text-muted" style="font-size:11.5px;">${u.email}</div>
        </button>
      `).join('');
      box.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => {
        if (window.ERP.Auth.quickLogin(b.dataset.uid).ok) window.location.href = 'index.php';
      }));
      document.getElementById('iLoginForm').addEventListener('submit', e => {
        e.preventDefault();
        const res = window.ERP.Auth.login(document.getElementById('iEmail').value, document.getElementById('iPass').value);
        if (res.ok) window.location.href = 'index.php';
        else {
          const err = document.getElementById('iLoginErr');
          err.textContent = res.message;
          err.classList.remove('d-none');
        }
      });
    });
  </script>
</body>
</html>
