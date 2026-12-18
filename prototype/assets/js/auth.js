/**
 * SwarnaERP - Multi-User Authentication & Role-Based Access Control (RBAC)
 */
window.ERP = window.ERP || {};

(function () {
  const AUTH_KEY = 'swarna_erp_auth_v1';

  const ALL_MODULES = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'accounts', label: 'Accounts & Parties' },
    { id: 'items', label: 'Item & Product Master' },
    { id: 'tagging', label: 'Tagging & Barcode' },
    { id: 'sales', label: 'Retail Sales & Billing' },
    { id: 'purchase', label: 'Purchase Management' },
    { id: 'karigar', label: 'Karigar & Wholesaler' },
    { id: 'receipts', label: 'Receipt & Payment' },
    { id: 'vouchers', label: 'Other Vouchers' },
    { id: 'inventory', label: 'Inventory & Stock' },
    { id: 'accounting', label: 'Accounting & Ledger' },
    { id: 'reports', label: 'Reports Center' },
    { id: 'settings', label: 'Settings & Utilities' }
  ];

  function getSession() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function login(email, password) {
    const d = window.ERP.Data || window.ERP.Store.load();
    const users = d.settings?.users || [];
    const user = users.find(u =>
      u.email.toLowerCase() === (email || '').trim().toLowerCase() &&
      (u.password || '123') === (password || '')
    );
    if (!user) return { ok: false, message: 'Invalid email or password.' };
    if (!user.active) return { ok: false, message: 'This user account is deactivated.' };

    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      branch: user.branch,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  }

  function quickLogin(userId) {
    const d = window.ERP.Data || window.ERP.Store.load();
    const user = (d.settings?.users || []).find(u => u.id === userId);
    if (!user || !user.active) return { ok: false, message: 'User not found or inactive.' };
    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      branch: user.branch,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    const base = window.ERP_BASE_PATH || './';
    window.location.href = base + 'login.php';
  }

  function getAllowedModules(roleName) {
    const d = window.ERP.Data || window.ERP.Store.load();
    const roleObj = (d.settings?.roles || []).find(r => r.role === roleName);
    return roleObj && Array.isArray(roleObj.modules) ? roleObj.modules : ['dashboard'];
  }

  function hasAccess(moduleId) {
    const sess = getSession();
    if (!sess) return false;
    if (sess.role === 'Admin') return true;
    const allowed = getAllowedModules(sess.role);
    return allowed.includes(moduleId);
  }

  function requireAuth() {
    const sess = getSession();
    if (!sess) {
      const base = window.ERP_BASE_PATH || './';
      window.location.href = base + 'login.php';
      return null;
    }
    return sess;
  }

  function applySidebarAndTopbarPermissions(sess) {
    if (!sess) return;

    // Update Topbar User Profile info
    const nameEl = document.getElementById('topbarUserName');
    const roleEl = document.getElementById('topbarUserRole');
    const ddName = document.getElementById('ddUserName');
    const ddMeta = document.getElementById('ddUserMeta');
    if (nameEl) nameEl.textContent = sess.name;
    if (roleEl) roleEl.textContent = sess.role;
    if (ddName) ddName.textContent = sess.name;
    if (ddMeta) ddMeta.textContent = `${sess.role} • ${sess.branch}`;

    // Filter Sidebar items by role permissions
    const nav = document.getElementById('sidebarNav');
    if (nav) {
      nav.querySelectorAll('[data-menu-toggle]').forEach(btn => {
        const mod = btn.getAttribute('data-menu-toggle');
        const sub = document.getElementById('submenu-' + mod);
        const ok = hasAccess(mod);
        btn.style.display = ok ? '' : 'none';
        if (sub && !ok) sub.style.display = 'none';
      });
      nav.querySelectorAll('a[data-mod]').forEach(a => {
        const mod = a.getAttribute('data-mod');
        a.style.display = hasAccess(mod) ? '' : 'none';
      });
      // Hide empty section labels
      nav.querySelectorAll('.nav-section-label').forEach(lbl => {
        let next = lbl.nextElementSibling;
        let anyVisible = false;
        while (next && !next.classList.contains('nav-section-label')) {
          if ((next.matches('button, a')) && next.style.display !== 'none') {
            anyVisible = true;
            break;
          }
          next = next.nextElementSibling;
        }
        lbl.style.display = anyVisible ? '' : 'none';
      });
    }

    // Filter Mobile Bottom Nav
    document.querySelectorAll('.erp-mobile-bottom-nav a[data-mod]').forEach(a => {
      const mod = a.getAttribute('data-mod');
      a.style.display = hasAccess(mod) ? '' : 'none';
    });

    // Filter Mobile FAB (Sales New)
    const fab = document.querySelector('.erp-mobile-fab');
    if (fab && !hasAccess('sales')) {
      fab.style.display = 'none';
    }
  }

  window.ERP.Auth = {
    AUTH_KEY,
    ALL_MODULES,
    getSession,
    login,
    quickLogin,
    logout,
    getAllowedModules,
    hasAccess,
    requireAuth,
    applySidebarAndTopbarPermissions
  };
})();
