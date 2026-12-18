<?php
$basePath = './';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <title>Login — SwarnaERP Jewellery ERP</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <link href="assets/css/style.css?v=4" rel="stylesheet" />
  <style>
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #14243A 0%, #1D3352 55%, #14243A 100%);
      padding: 16px;
    }
    .login-card {
      width: 100%;
      max-width: 920px;
      background: #FFFFFF;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    .login-brand-panel {
      background: #14243A;
      color: #FFFFFF;
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .role-quick-btn {
      border: 1px solid #E6E0D4;
      background: #F8F5ED;
      border-radius: 8px;
      padding: 9px 11px;
      text-align: left;
      width: 100%;
      transition: border-color 0.15s, background-color 0.15s;
      cursor: pointer;
    }
    .role-quick-btn:hover {
      border-color: #D4AF37;
      background: #FBF4DC;
    }
    .platform-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6px;
    }
    @media (max-width: 575.98px) {
      .platform-grid { grid-template-columns: repeat(2, 1fr); }
    }
    .plat-btn {
      border: 1px solid #E6E0D4;
      background: #F8F5ED;
      border-radius: 9px;
      padding: 8px 4px;
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: #263447;
      cursor: pointer;
      transition: all 0.15s;
    }
    .plat-btn i {
      display: block;
      font-size: 17px;
      margin-bottom: 2px;
      color: #14243A;
    }
    .plat-btn.active {
      background: #14243A;
      border-color: #D4AF37;
      color: #FFFFFF;
    }
    .plat-btn.active i {
      color: #D4AF37;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <div class="row g-0">
      <!-- Left Brand & Quick Role Login -->
      <div class="col-md-5 login-brand-panel">
        <div>
          <div class="d-flex align-items-center gap-2 mb-3">
            <div class="erp-brand-icon"><i class="bi bi-gem"></i></div>
            <div>
              <div class="fw-bold fs-5 lh-1">SwarnaERP</div>
              <div style="font-size:10px; color:#D4AF37; letter-spacing:0.8px;">JEWELLERY ACCOUNTING &amp; INVENTORY</div>
            </div>
          </div>
          <p class="small text-light opacity-75 mb-4">
            Unified multi-user login for Web Desktop, Android Mobile/Tablet, and Apple iPhone/iPad apps.
          </p>
        </div>

        <div class="small">
          <div class="text-uppercase fw-semibold mb-2" style="font-size:10.5px; color:#D4AF37; letter-spacing:0.6px;">
            1-Click Demo Role Login (Password: 123)
          </div>
          <div class="d-flex flex-column gap-2" id="quickRoleList"></div>
        </div>
      </div>

      <!-- Right Standard Login Form + Platform Selector -->
      <div class="col-md-7 p-4 p-md-5 d-flex flex-column justify-content-center">
        <h4 class="fw-bold mb-1" style="color:#14243A;">Sign In to SwarnaERP</h4>
        <p class="text-muted small mb-3">Choose your target platform &amp; enter credentials (or click a demo role).</p>

        <!-- Platform Selector -->
        <div class="mb-3">
          <label class="form-label">Launch Platform</label>
          <div class="platform-grid" id="platformSelector">
            <button type="button" class="plat-btn active" data-plat="web"><i class="bi bi-laptop"></i>Web ERP</button>
            <button type="button" class="plat-btn" data-plat="android-mobile"><i class="bi bi-android2"></i>Android Mob</button>
            <button type="button" class="plat-btn" data-plat="android-tablet"><i class="bi bi-tablet"></i>Android Tab</button>
            <button type="button" class="plat-btn" data-plat="ios-iphone"><i class="bi bi-apple"></i>iPhone iOS</button>
            <button type="button" class="plat-btn" data-plat="ios-ipad"><i class="bi bi-tablet-landscape"></i>iPad iPadOS</button>
          </div>
        </div>

        <div id="loginError" class="alert alert-danger py-2 small d-none"></div>

        <form id="loginForm">
          <div class="mb-3">
            <label class="form-label">Staff Email</label>
            <div class="input-group input-group-sm">
              <span class="input-group-text bg-light"><i class="bi bi-envelope"></i></span>
              <input type="email" id="loginEmail" class="form-control" placeholder="e.g. rajesh@shreeganeshjewellers.in" required autofocus />
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <div class="input-group input-group-sm">
              <span class="input-group-text bg-light"><i class="bi bi-lock"></i></span>
              <input type="password" id="loginPassword" class="form-control" placeholder="Enter password (default: 123)" required />
            </div>
          </div>

          <button type="submit" class="btn btn-erp-primary w-100 py-2 mt-2">
            <i class="bi bi-box-arrow-in-right me-1"></i> Sign In &amp; Launch
          </button>
        </form>

        <div class="mt-4 pt-3 border-top small text-muted d-flex justify-content-between">
          <span><i class="bi bi-shield-check text-success me-1"></i>RBAC Enabled</span>
          <span>Shree Ganesh Jewellers Pvt. Ltd.</span>
        </div>
      </div>
    </div>
  </div>

  <script src="assets/js/data.js"></script>
  <script src="assets/js/auth.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      window.ERP.Data = window.ERP.Store.load();
      const d = window.ERP.Data;
      const users = (d.settings && d.settings.users) || [];
      const list = document.getElementById('quickRoleList');

      let selectedPlatform = localStorage.getItem('swarna_last_platform') || 'web';
      const platBtns = document.querySelectorAll('#platformSelector .plat-btn');
      const syncPlatUI = () => {
        platBtns.forEach(b => b.classList.toggle('active', b.dataset.plat === selectedPlatform));
      };
      platBtns.forEach(b => b.addEventListener('click', () => {
        selectedPlatform = b.dataset.plat;
        localStorage.setItem('swarna_last_platform', selectedPlatform);
        syncPlatUI();
      }));
      syncPlatUI();

      function redirectToPlatform() {
        localStorage.setItem('swarna_last_platform', selectedPlatform);
        if (selectedPlatform === 'android-mobile') {
          localStorage.setItem('swarna_ui_os', 'android');
          window.location.href = 'mobile/index.php?os=android';
        } else if (selectedPlatform === 'android-tablet') {
          localStorage.setItem('swarna_ui_os', 'android');
          window.location.href = 'tablet/index.php?os=android';
        } else if (selectedPlatform === 'ios-iphone') {
          localStorage.setItem('swarna_ios_device', 'iphone');
          window.location.href = 'ios/index.php';
        } else if (selectedPlatform === 'ios-ipad') {
          localStorage.setItem('swarna_ios_device', 'ipad');
          window.location.href = 'ios/index.php';
        } else {
          window.location.href = 'index.php';
        }
      }

      list.innerHTML = users.filter(u => u.active).map(u => `
        <button type="button" class="role-quick-btn text-dark" data-uid="${u.id}">
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold small">${u.name}</span>
            <span class="badge badge-soft-primary" style="font-size:10px;">${u.role}</span>
          </div>
          <div class="text-muted text-truncate" style="font-size:10.5px;">${u.email} • ${u.branch}</div>
        </button>
      `).join('');

      list.querySelectorAll('[data-uid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const res = window.ERP.Auth.quickLogin(btn.dataset.uid);
          if (res.ok) redirectToPlatform();
        });
      });

      document.getElementById('loginForm').addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;
        const res = window.ERP.Auth.login(email, pass);
        const err = document.getElementById('loginError');
        if (res.ok) {
          redirectToPlatform();
        } else {
          err.textContent = res.message;
          err.classList.remove('d-none');
        }
      });
    });
  </script>
</body>
</html>
