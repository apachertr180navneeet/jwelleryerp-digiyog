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
  <title>Login — SwarnaERP Android Mobile</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root { --m-navy: #14243A; --m-gold: #D4AF37; --m-ivory: #F8F5ED; --m-charcoal: #263447; }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px; background: #0F172A; display: flex; justify-content: center; align-items: center; min-height: 100vh;
    }
    .android-shell {
      width: 100%; max-width: 420px; height: 100vh; max-height: 880px; background: var(--m-ivory);
      display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.55);
    }
    @media (min-width: 500px) {
      .android-shell { border-radius: 30px; border: 8px solid #1E293B; height: 94vh; }
    }
    .m-hero {
      background: linear-gradient(160deg, #14243A 0%, #1D3352 100%);
      color: #fff; padding: 28px 20px 24px; text-align: center;
      border-bottom-left-radius: 26px; border-bottom-right-radius: 26px;
      border-bottom: 3px solid var(--m-gold);
    }
    .m-logo {
      width: 56px; height: 56px; border-radius: 16px; background: var(--m-gold); color: var(--m-navy);
      display: inline-flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: 10px;
    }
    .m-login-body { flex: 1; overflow-y: auto; padding: 18px 16px 24px; }
    .m-card { background: #fff; border-radius: 16px; padding: 16px; border: 1px solid #E6E0D4; box-shadow: 0 2px 10px rgba(20,36,58,0.06); margin-bottom: 14px; }
    .form-control { min-height: 44px; border-radius: 10px; font-size: 14px; }
    .btn-gold { background: var(--m-gold); color: var(--m-navy); font-weight: 700; min-height: 44px; border-radius: 10px; border: none; font-size: 14.5px; }
    .role-chip {
      width: 100%; text-align: left; background: #F8F5ED; border: 1px solid #E6E0D4;
      border-radius: 12px; padding: 10px 12px; cursor: pointer;
    }
    .role-chip:active { background: #FBF4DC; border-color: var(--m-gold); }
  </style>
</head>
<body>
  <div class="android-shell">
    <div class="m-hero">
      <div class="d-inline-block mb-2" style="background:#F8F5ED;border-radius:12px;padding:8px 16px;">
        <img src="../assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:40px;width:auto;object-fit:contain;" />
      </div>
      <div class="small" style="color:#E5C86B;">Android Showroom &amp; POS App</div>
    </div>

    <div class="m-login-body">
      <div class="m-card">
        <div id="mLoginErr" class="alert alert-danger py-2 small d-none"></div>
        <form id="mLoginForm">
          <div class="mb-3">
            <label class="form-label small fw-bold">Staff Email</label>
            <input type="email" id="mEmail" class="form-control" placeholder="rajesh@shreeganeshjewellers.in" required />
          </div>
          <div class="mb-3">
            <label class="form-label small fw-bold">Password</label>
            <input type="password" id="mPass" class="form-control" placeholder="Default: 123" required />
          </div>
          <button type="submit" class="btn btn-gold w-100"><i class="bi bi-box-arrow-in-right me-1"></i> Sign In</button>
        </form>
      </div>

      <div class="m-card">
        <div class="small fw-bold text-uppercase text-muted mb-2" style="font-size:11px;letter-spacing:0.5px;">1-Tap Demo Role Login</div>
        <div class="d-flex flex-column gap-2" id="mQuickRoles"></div>
      </div>

      <div class="text-center small text-muted mt-2">
        <a href="../login.php" class="text-decoration-none me-3">Web Login</a>
        <a href="../ios/login.php" class="text-decoration-none">iOS Login</a>
      </div>
    </div>
  </div>

  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/auth.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      localStorage.setItem('swarna_ui_os', 'android');
      window.ERP.Data = window.ERP.Store.load();
      const users = (window.ERP.Data.settings?.users || []).filter(u => u.active);
      const box = document.getElementById('mQuickRoles');
      box.innerHTML = users.map(u => `
        <button type="button" class="role-chip" data-uid="${u.id}">
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold">${u.name}</span>
            <span class="badge bg-dark">${u.role}</span>
          </div>
          <div class="text-muted" style="font-size:11.5px;">${u.email}</div>
        </button>
      `).join('');
      box.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => {
        if (window.ERP.Auth.quickLogin(b.dataset.uid).ok) window.location.href = 'index.php?os=android';
      }));
      document.getElementById('mLoginForm').addEventListener('submit', e => {
        e.preventDefault();
        const res = window.ERP.Auth.login(document.getElementById('mEmail').value, document.getElementById('mPass').value);
        if (res.ok) window.location.href = 'index.php?os=android';
        else {
          const err = document.getElementById('mLoginErr');
          err.textContent = res.message;
          err.classList.remove('d-none');
        }
      });
    });
  </script>
</body>
</html>
