/**
 * SwarnaERP Tablet - Shared Core & Auth Guard
 */
window.ERP = window.ERP || {};
window.ERP.TabletPages = window.ERP.TabletPages || {};

(function () {
  function toast(msg) {
    const el = document.getElementById('tToast');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 2800);
  }

  function renderRates() {
    const r = window.ERP.Data.rates;
    const box = document.getElementById('tRatesBox');
    if (!box) return;
    box.innerHTML = `
      <span class="t-rate-pill">24K: ₹${Number(r.gold24k).toLocaleString('en-IN')}/g</span>
      <span class="t-rate-pill">22K: ₹${Number(r.gold22k).toLocaleString('en-IN')}/g</span>
      <span class="t-rate-pill">18K: ₹${Number(r.gold18k).toLocaleString('en-IN')}/g</span>
      <span class="t-rate-pill">Silver 999: ₹${Number(r.silver999).toFixed(2)}/g</span>
    `;
  }

  function applyOsMode() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('os')) localStorage.setItem('swarna_ui_os', params.get('os'));
    const isIos = (localStorage.getItem('swarna_ui_os') || 'android') === 'ios';
    document.body.classList.toggle('ios-mode', isIos);
    const btn = document.getElementById('tBtnOsToggle');
    if (btn) btn.innerHTML = isIos ? '<i class="bi bi-android2 me-1"></i>Android' : '<i class="bi bi-apple me-1"></i>iOS';
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyOsMode();
    window.ERP.Data = window.ERP.Store.load();
    const sess = window.ERP.Auth.getSession();
    if (!sess) {
      window.location.href = '../login.php';
      return;
    }
    document.getElementById('tCompanyName').textContent = window.ERP.Data.company.name;
    document.getElementById('tUserBadge').textContent = `${sess.name} (${sess.role})`;
    renderRates();

    document.getElementById('tBtnOsToggle')?.addEventListener('click', () => {
      const cur = localStorage.getItem('swarna_ui_os') || 'ios';
      localStorage.setItem('swarna_ui_os', cur === 'ios' ? 'android' : 'ios');
      applyOsMode();
      toast(`Switched to ${cur === 'ios' ? 'Android Tablet' : 'Apple iPadOS'} UI`);
    });

    document.getElementById('tLogoutBtn')?.addEventListener('click', () => {
      localStorage.removeItem(window.ERP.Auth.AUTH_KEY);
      window.location.href = '../login.php';
    });

    const content = document.getElementById('tContent');
    const page = content?.dataset.tabletPage;
    if (page && typeof window.ERP.TabletPages[page] === 'function') {
      window.ERP.TabletPages[page](content, sess);
    }
  });

  window.ERP.TabletUI = { toast, renderRates };
})();
