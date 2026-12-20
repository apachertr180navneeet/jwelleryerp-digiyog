<?php
$basePath = '../';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <title>Login — SwarnaERP Android Tablet</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <style>
    :root { --t-navy: #14243A; --t-gold: #D4AF37; --t-ivory: #F8F5ED; --t-charcoal: #263447; }
    * { box-sizing: border-box; }
    body {
      margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px; background: #0F172A; height: 100vh; display: flex; align-items: center; justify-content: center;
    }
    .tablet-shell {
      width: 100%; height: 100vh; background: #FFFFFF; display: flex; overflow: hidden;
    }
    @media (min-width: 1080px) {
      .tablet-shell {
        max-width: 1024px; max-height: 740px; height: 92vh;
        border-radius: 26px; border: 10px solid #1E293B; box-shadow: 0 24px 64px rgba(0,0,0,0.55);
      }
    }
    .t-left {
      width: 44%; background: linear-gradient(155deg, #14243A 0%, #1D3352 100%);
      color: #fff; padding: 32px; display: flex; flex-direction: column; justify-content: space-between;
    }
    .t-right {
      flex: 1; background: var(--t-ivory); padding: 40px; display: flex; flex-direction: column; justify-content: center; overflow-y: auto;
    }
    .t-logo {
      width: 48px; height: 48px; border-radius: 14px; background: var(--t-gold); color: var(--t-navy);
      display: inline-flex; align-items: center; justify-content: center; font-size: 24px;
    }
    .role-btn {
      width: 100%; text-align: left; background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.3);
      color: #fff; border-radius: 12px; padding: 10px 14px; cursor: pointer;
    }
    .role-btn:hover { background: rgba(212,175,55,0.2); }
    .form-control { min-height: 44px; border-radius: 10px; font-size: 14px; }
    .btn-gold { background: var(--t-gold); color: var(--t-navy); font-weight: 700; min-height: 44px; border-radius: 10px; border: none; font-size: 15px; }
  </style>
</head>
<body>
  <div class="tablet-shell">
    <div class="t-left">
      <div>
        <div class="d-inline-block mb-3" style="background:#F8F5ED;border-radius:12px;padding:8px 16px;">
          <img src="../assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:44px;width:auto;object-fit:contain;" />
        </div>
        <div class="fw-semibold small mb-1" style="color:#E5C86B;letter-spacing:0.5px;">ANDROID TABLET POS</div>
        <p class="small opacity-75">Showroom counter tablet billing, tag lookup, and karigar tracking.</p>
      </div>
      <div>
        <div class="small fw-bold text-uppercase mb-2" style="color:#D4AF37;font-size:11px;">1-Tap Demo Role Login (Pass: 123)</div>
        <div class="d-flex flex-column gap-2" id="tQuickRoles"></div>
      </div>
    </div>

    <div class="t-right">
      <div class="bg-white p-4 rounded-4 border" style="border-color:#E6E0D4 !important;">
        <h4 class="fw-bold mb-1" style="color:var(--t-navy);">Tablet Counter Sign In</h4>
        <p class="text-muted small mb-4">Enter staff credentials or tap a demo role on the left.</p>
        <div id="tLoginErr" class="alert alert-danger py-2 small d-none"></div>
        <form id="tLoginForm">
          <div class="mb-3">
            <label class="form-label small fw-bold">Staff Email</label>
            <input type="email" id="tEmail" class="form-control" placeholder="rajesh@shreeganeshjewellers.in" required autofocus />
          </div>
          <div class="mb-3">
            <label class="form-label small fw-bold">Password</label>
            <input type="password" id="tPass" class="form-control" placeholder="Default: 123" required />
          </div>
          <button type="submit" class="btn btn-gold w-100"><i class="bi bi-box-arrow-in-right me-1"></i> Sign In to Tablet POS</button>
        </form>
        <div class="mt-4 pt-3 border-top d-flex justify-content-between small text-muted">
          <a href="../login.php" class="text-decoration-none">Web Desktop Login</a>
          <a href="../ios/login.php" class="text-decoration-none">iPadOS / iOS Login</a>
        </div>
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
      const box = document.getElementById('tQuickRoles');
      box.innerHTML = users.map(u => `
        <button type="button" class="role-btn" data-uid="${u.id}">
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold">${u.name}</span>
            <span class="badge" style="background:var(--t-gold);color:var(--t-navy);">${u.role}</span>
          </div>
          <div class="opacity-75" style="font-size:11px;">${u.email}</div>
        </button>
      `).join('');
      box.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => {
        if (window.ERP.Auth.quickLogin(b.dataset.uid).ok) window.location.href = 'index.php?os=android';
      }));
      document.getElementById('tLoginForm').addEventListener('submit', e => {
        e.preventDefault();
        const res = window.ERP.Auth.login(document.getElementById('tEmail').value, document.getElementById('tPass').value);
        if (res.ok) window.location.href = 'index.php?os=android';
        else {
          const err = document.getElementById('tLoginErr');
          err.textContent = res.message;
          err.classList.remove('d-none');
        }
      });
    });
  </script>
</body>
</html>
