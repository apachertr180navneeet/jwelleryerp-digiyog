/**
 * SwarnaERP - Main Application Bootstrap & Global UI Helpers
 */
window.ERP = window.ERP || {};
window.ERP.Modules = window.ERP.Modules || {};

(function () {
  function saveState() {
    window.ERP.Store.save(window.ERP.Data);
    updateTopbarMeta();
  }

  function toast(message, type = 'success') {
    const container = document.getElementById('erpToastContainer');
    if (!container) return;
    const bgMap = {
      success: 'text-bg-success',
      danger: 'text-bg-danger',
      warning: 'text-bg-warning',
      info: 'text-bg-primary'
    };
    const iconMap = {
      success: 'bi-check-circle-fill',
      danger: 'bi-exclamation-triangle-fill',
      warning: 'bi-exclamation-circle-fill',
      info: 'bi-info-circle-fill'
    };
    const el = document.createElement('div');
    el.className = `toast align-items-center ${bgMap[type] || 'text-bg-dark'} border-0 show`;
    el.setAttribute('role', 'alert');
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body small fw-medium">
          <i class="bi ${iconMap[type] || 'bi-info-circle'} me-2"></i>${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3500);
  }

  function confirmAction(title, message, onConfirm) {
    const modalEl = document.getElementById('confirmActionModal');
    if (!modalEl) return;
    document.getElementById('confirmModalTitle').textContent = title || 'Confirm Action';
    document.getElementById('confirmModalMessage').innerHTML = message || 'Are you sure?';
    const btn = document.getElementById('confirmModalBtn');
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    newBtn.addEventListener('click', () => {
      modal.hide();
      if (typeof onConfirm === 'function') onConfirm();
    });
    modal.show();
  }

  function openPrintPreview(title, htmlContent, extraActionsHtml = '') {
    const modalEl = document.getElementById('printPreviewModal');
    if (!modalEl) return;
    document.getElementById('printPreviewTitle').innerHTML = `<i class="bi bi-printer me-2"></i>${title}`;
    document.getElementById('printPreviewBody').innerHTML = htmlContent;
    document.getElementById('printPreviewActions').innerHTML = extraActionsHtml;
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function updateTopbarMeta() {
    const d = window.ERP.Data;
    const compEl = document.getElementById('topbarCompanyName');
    if (compEl) compEl.textContent = d.company.name;

    const r24 = document.getElementById('rate24kTop');
    const r22 = document.getElementById('rate22kTop');
    const r18 = document.getElementById('rate18kTop');
    const rAg = document.getElementById('rateSilverTop');
    if (r24) r24.textContent = `₹${Number(d.rates.gold24k).toLocaleString('en-IN')}/g`;
    if (r22) r22.textContent = `₹${Number(d.rates.gold22k).toLocaleString('en-IN')}/g`;
    if (r18) r18.textContent = `₹${Number(d.rates.gold18k).toLocaleString('en-IN')}/g`;
    if (rAg) rAg.textContent = `₹${Number(d.rates.silver999).toFixed(2)}/g`;

    // Notifications
    const pendingKarigar = (d.karigarIssues || []).filter(k => k.status === 'Pending').length;
    const repairTags = (d.tags || []).filter(t => t.status === 'Under Repair').length;
    const pendingOrders = (d.otherVouchers || []).filter(v => v.type === 'Customer Order' && v.status === 'Pending').length;
    const totalNotif = pendingKarigar + repairTags + pendingOrders;

    const badge = document.getElementById('notifCountBadge');
    if (badge) badge.textContent = totalNotif;

    const notifList = document.getElementById('topbarNotificationsList');
    if (notifList) {
      notifList.innerHTML = `
        <a href="#karigar/pending" class="list-group-item list-group-item-action py-2">
          <div class="fw-semibold text-warning"><i class="bi bi-hammer me-1"></i>${pendingKarigar} Pending Karigar Receipt(s)</div>
          <div class="text-muted" style="font-size:11px;">Gold issued to karigar awaiting finish</div>
        </a>
        <a href="#tagging/list" class="list-group-item list-group-item-action py-2">
          <div class="fw-semibold text-primary"><i class="bi bi-tools me-1"></i>${repairTags} Tag(s) Under Repair</div>
          <div class="text-muted" style="font-size:11px;">Track repair &amp; polishing items</div>
        </a>
        <a href="#vouchers/orders" class="list-group-item list-group-item-action py-2">
          <div class="fw-semibold text-success"><i class="bi bi-bag-check me-1"></i>${pendingOrders} Pending Customer Order(s)</div>
          <div class="text-muted" style="font-size:11px;">Custom bridal orders in progress</div>
        </a>
      `;
    }
  }

  function renderRoute(rawRoute) {
    const route = (rawRoute || 'dashboard').replace(/^#/, '');
    const [mod, sub = 'index', param = ''] = route.split('/');

    window.ERP.Nav.renderSidebar(route);

    const container = document.getElementById('appContent');
    if (!container) return;

    if (window.ERP.Auth && !window.ERP.Auth.hasAccess(mod)) {
      const sess = window.ERP.Auth.getSession();
      container.innerHTML = `
        <div class="erp-card p-4 text-center my-4">
          <i class="bi bi-shield-lock text-danger fs-1"></i>
          <h5 class="mt-2 fw-bold">Access Restricted (Role: ${sess?.role || 'Guest'})</h5>
          <p class="text-muted small mb-3">Your role does not have permission to access the <code>${mod}</code> module.</p>
          <div class="d-flex justify-content-center gap-2">
            <button class="btn btn-sm btn-erp-primary" onclick="ERP.Nav.navigate('dashboard')">Back to Dashboard</button>
            <button class="btn btn-sm btn-outline-secondary" onclick="ERP.Auth.logout()">Switch User</button>
          </div>
        </div>
      `;
      return;
    }

    const moduleObj = window.ERP.Modules[mod];
    if (moduleObj && typeof moduleObj.render === 'function') {
      try {
        moduleObj.render(container, sub, param);
        if (mod !== 'dashboard') {
          const bc = document.createElement('nav');
          bc.setAttribute('aria-label', 'breadcrumb');
          bc.className = 'mb-2';
          bc.innerHTML = `
            <ol class="breadcrumb mb-0 small" style="font-size:11.5px;">
              <li class="breadcrumb-item"><a href="#dashboard" class="text-decoration-none">Dashboard</a></li>
              <li class="breadcrumb-item text-capitalize">${mod}</li>
              <li class="breadcrumb-item active text-capitalize" aria-current="page">${sub}${param ? ' (' + param + ')' : ''}</li>
            </ol>
          `;
          container.prepend(bc);
        }
        // Auto-focus first editable field on entry forms
        if (sub === 'new' || sub === 'edit' || sub === 'issue' || sub === 'receive') {
          const firstField = container.querySelector('input:not([readonly]):not([type="hidden"]), select');
          setTimeout(() => firstField?.focus(), 60);
        }
      } catch (err) {
        console.error('Module render error:', err);
        container.innerHTML = `
          <div class="alert alert-danger">
            <h6 class="fw-bold"><i class="bi bi-exclamation-octagon me-2"></i>Error rendering module: ${route}</h6>
            <pre class="small mb-0">${err.message}</pre>
          </div>
        `;
      }
    } else {
      container.innerHTML = `
        <div class="erp-card p-4 text-center">
          <i class="bi bi-compass fs-1 text-muted"></i>
          <h5 class="mt-2">Module not found: <code>${route}</code></h5>
          <button class="btn btn-sm btn-erp-primary mt-2" onclick="ERP.Nav.navigate('dashboard')">Back to Dashboard</button>
        </div>
      `;
    }
  }

  function initGlobalEvents() {
    // Sidebar Toggle
    document.getElementById('sidebarToggleBtn')?.addEventListener('click', () => {
      const sb = document.getElementById('erpSidebar');
      const bd = document.getElementById('sidebarBackdrop');
      if (window.innerWidth < 992) {
        sb?.classList.toggle('mobile-open');
        bd?.classList.toggle('show');
      } else {
        sb?.classList.toggle('collapsed');
      }
    });

    document.getElementById('sidebarBackdrop')?.addEventListener('click', () => {
      document.getElementById('erpSidebar')?.classList.remove('mobile-open');
      document.getElementById('sidebarBackdrop')?.classList.remove('show');
    });

    document.getElementById('mobileMenuTrigger')?.addEventListener('click', () => {
      document.getElementById('erpSidebar')?.classList.toggle('mobile-open');
      document.getElementById('sidebarBackdrop')?.classList.toggle('show');
    });

    // Quick Metal Rates Modal
    document.getElementById('topbarRatesBox')?.addEventListener('click', () => {
      const r = window.ERP.Data.rates;
      document.getElementById('qr24k').value = r.gold24k;
      document.getElementById('qr22k').value = r.gold22k;
      document.getElementById('qr18k').value = r.gold18k;
      document.getElementById('qrSilver').value = r.silver999;
      document.getElementById('qrPlatinum').value = r.platinum950;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('quickRatesModal')).show();
    });

    document.getElementById('btnSyncLiveRatesModal')?.addEventListener('click', async () => {
      const btn = document.getElementById('btnSyncLiveRatesModal');
      if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Syncing...'; }
      const res = await window.ERP.LiveRates?.fetchAndApply({ force: true, silent: false });
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="bi bi-cloud-download me-1"></i>Sync Live API'; }
      if (res && res.ok) {
        const r = window.ERP.Data.rates;
        document.getElementById('qr24k').value = r.gold24k;
        document.getElementById('qr22k').value = r.gold22k;
        document.getElementById('qr18k').value = r.gold18k;
        document.getElementById('qrSilver').value = r.silver999;
      }
    });

    document.getElementById('quickRatesForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const r = window.ERP.Data.rates;
      r.gold24k = Number(document.getElementById('qr24k').value);
      r.gold22k = Number(document.getElementById('qr22k').value);
      r.gold18k = Number(document.getElementById('qr18k').value);
      r.silver999 = Number(document.getElementById('qrSilver').value);
      r.platinum950 = Number(document.getElementById('qrPlatinum').value);
      r.updatedAt = new Date().toLocaleString('en-IN');
      saveState();
      bootstrap.Modal.getInstance(document.getElementById('quickRatesModal'))?.hide();
      toast('Today\'s metal rates updated!', 'success');
      renderRoute(window.location.hash || 'dashboard');
    });

    // Shortcuts Modal
    document.getElementById('btnShortcutsModal')?.addEventListener('click', () => {
      bootstrap.Modal.getOrCreateInstance(document.getElementById('shortcutsModal')).show();
    });

    // Switch User / Logout
    document.getElementById('btnSwitchUser')?.addEventListener('click', e => {
      e.preventDefault();
      window.ERP.Auth?.logout();
    });

    // Reset Demo Data
    document.getElementById('btnResetDemoData')?.addEventListener('click', e => {
      e.preventDefault();
      confirmAction('Reset Demo Data', 'This will restore all sample customers, tags, invoices, and ledgers to their initial state. Continue?', () => {
        window.ERP.Data = window.ERP.Store.reset();
        updateTopbarMeta();
        toast('Demo data restored to default state.', 'info');
        renderRoute('dashboard');
      });
    });

    // Global Barcode / Quick Jump Search with Instant Results Dropdown
    const barcodeInput = document.getElementById('globalBarcodeInput');
    if (barcodeInput) {
      const parentGroup = barcodeInput.closest('.input-group');
      if (parentGroup) {
        parentGroup.style.position = 'relative';
        const drop = document.createElement('div');
        drop.id = 'globalSearchDropdown';
        drop.className = 'list-group shadow position-absolute w-100 d-none';
        drop.style.cssText = 'top:100%;left:0;z-index:1060;max-height:320px;overflow-y:auto;margin-top:4px;min-width:290px;';
        parentGroup.appendChild(drop);

        const renderSearchResults = (raw) => {
          const q = (raw || '').trim().toLowerCase();
          if (!q) { drop.classList.add('d-none'); return; }
          const d = window.ERP.Data;
          const items = [];

          (d.tags || []).filter(t => [t.id, t.barcode, t.itemName, t.huid].some(v => (v || '').toLowerCase().includes(q))).slice(0, 4).forEach(t => {
            items.push({ label: `${t.id} — ${t.itemName}`, sub: `${t.netWeight}g • ${t.status}`, route: `tagging/list/${t.id}`, icon: 'bi-upc-scan' });
          });
          (d.accounts || []).filter(a => [a.name, a.code, a.mobile].some(v => (v || '').toLowerCase().includes(q))).slice(0, 4).forEach(a => {
            items.push({ label: a.name, sub: `${a.group} • ${a.mobile || a.code}`, route: `accounts/view/${a.id}`, icon: 'bi-person' });
          });
          (d.sales || []).filter(s => [s.id, s.customerName].some(v => (v || '').toLowerCase().includes(q))).slice(0, 3).forEach(s => {
            items.push({ label: s.id, sub: `Invoice • ${s.customerName}`, route: `sales/view/${s.id}`, icon: 'bi-receipt' });
          });

          if (!items.length) {
            drop.innerHTML = `<div class="list-group-item small text-muted py-2">No matches for "${raw}"</div>`;
          } else {
            drop.innerHTML = items.map(it => `
              <button type="button" class="list-group-item list-group-item-action py-2 px-2 small text-start" data-jump="${it.route}">
                <div class="fw-semibold text-truncate"><i class="bi ${it.icon} me-1 text-warning"></i>${it.label}</div>
                <div class="text-muted" style="font-size:10.5px;">${it.sub}</div>
              </button>
            `).join('');
            drop.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
              drop.classList.add('d-none');
              barcodeInput.value = '';
              window.ERP.Nav.navigate(b.dataset.jump);
            }));
          }
          drop.classList.remove('d-none');
        };

        barcodeInput.addEventListener('input', () => renderSearchResults(barcodeInput.value));
        document.addEventListener('click', e => {
          if (!parentGroup.contains(e.target)) drop.classList.add('d-none');
        });
      }

      barcodeInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const firstBtn = document.querySelector('#globalSearchDropdown [data-jump]');
          if (firstBtn) { firstBtn.click(); return; }
          const q = barcodeInput.value.trim().toLowerCase();
          if (!q) return;
          const tags = window.ERP.Data.tags || [];
          const match = tags.find(t => t.id.toLowerCase() === q || t.barcode.toLowerCase() === q || t.huid.toLowerCase() === q);
          if (match) {
            toast(`Found ${match.id}: ${match.itemName} (${match.netWeight}g, ${match.status})`, 'info');
            window.ERP.Nav.navigate(`tagging/list/${match.id}`);
          } else {
            window.ERP.Nav.navigate(`tagging/list`);
            toast(`No exact tag match for "${barcodeInput.value}". Opened Tag List.`, 'warning');
          }
          barcodeInput.value = '';
        }
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', e => {
      const tag = (e.target.tagName || '').toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey && e.key.toLowerCase() === 'k') || e.key === 'F2') {
        e.preventDefault();
        barcodeInput?.focus();
        barcodeInput?.select();
        return;
      }

      if (e.key === '?' && !isInput) {
        e.preventDefault();
        bootstrap.Modal.getOrCreateInstance(document.getElementById('shortcutsModal')).show();
        return;
      }

      if (e.altKey) {
        const k = e.key.toLowerCase();
        if (k === 'd') { e.preventDefault(); window.ERP.Nav.navigate('dashboard'); }
        if (k === 's') { e.preventDefault(); window.ERP.Nav.navigate('sales/new'); }
        if (k === 'p') { e.preventDefault(); window.ERP.Nav.navigate('purchase/new'); }
        if (k === 't') { e.preventDefault(); window.ERP.Nav.navigate('tagging/list'); }
        if (k === 'k') { e.preventDefault(); window.ERP.Nav.navigate('karigar/issue'); }
        if (k === 'r') { e.preventDefault(); window.ERP.Nav.navigate('receipts/receipts'); }
        if (k === 'l') { e.preventDefault(); window.ERP.Nav.navigate('accounts/list'); }
      }
    });

    // Hash change listener (for SPA mode)
    window.addEventListener('hashchange', () => {
      if (!window.ERP_PHP_MODE) {
        renderRoute(window.location.hash || 'dashboard');
      }
    });

    // In PHP mode, intercept internal #route links and navigate to .php pages
    if (window.ERP_PHP_MODE) {
      document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const href = a.getAttribute('href');
        if (href && href.length > 1) {
          e.preventDefault();
          window.ERP.Nav.navigate(href.substring(1));
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.ERP.Data = window.ERP.Store.load();
    const sess = window.ERP.Auth ? window.ERP.Auth.requireAuth() : null;
    if (window.ERP.Auth && !sess) return;
    if (window.ERP.Auth && sess) {
      window.ERP.Auth.applySidebarAndTopbarPermissions(sess);
    }
    updateTopbarMeta();
    initGlobalEvents();
    const phpRoute = document.getElementById('appContent')?.getAttribute('data-php-route');
    renderRoute(phpRoute || window.location.hash || 'dashboard');
  });

  window.ERP.App = {
    saveState,
    renderRoute,
    updateTopbarMeta
  };

  window.ERP.UI = {
    toast,
    confirm: confirmAction,
    openPrintPreview
  };
})();
