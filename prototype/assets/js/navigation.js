/**
 * SwarnaERP - Sidebar & Hash Router Navigation
 */
window.ERP = window.ERP || {};

(function () {
  const MENU_CONFIG = [
    {
      section: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2', route: 'dashboard' }
      ]
    },
    {
      section: 'Masters',
      items: [
        {
          id: 'accounts',
          label: 'Accounts & Parties',
          icon: 'bi-people',
          children: [
            { label: 'Account List', route: 'accounts/list' },
            { label: 'Account Group Master', route: 'accounts/groups' },
            { label: 'Account Ledger', route: 'accounts/ledger' },
            { label: 'Opening Balances', route: 'accounts/opening' }
          ]
        },
        {
          id: 'items',
          label: 'Item & Product Master',
          icon: 'bi-gem',
          children: [
            { label: 'Item Master', route: 'items/master' },
            { label: 'Categories & Metals', route: 'items/categories' },
            { label: 'Purity & Stone Master', route: 'items/purity' },
            { label: 'Labour & HUID Config', route: 'items/labour' }
          ]
        },
        {
          id: 'tagging',
          label: 'Tagging & Barcode',
          icon: 'bi-upc-scan',
          children: [
            { label: 'Tag List & Status', route: 'tagging/list' },
            { label: 'Bulk Tag Generation', route: 'tagging/bulk' },
            { label: 'Tag Transfer', route: 'tagging/transfer' }
          ]
        }
      ]
    },
    {
      section: 'Transactions',
      items: [
        {
          id: 'sales',
          label: 'Retail Sales & Billing',
          icon: 'bi-receipt',
          children: [
            { label: 'Sales List', route: 'sales/list' },
            { label: 'Sales Return', route: 'sales/return' }
          ]
        },
        {
          id: 'purchase',
          label: 'Purchase Management',
          icon: 'bi-bag-plus',
          children: [
            { label: 'Purchase List', route: 'purchase/list' },
            { label: 'Purchase Return', route: 'purchase/return' }
          ]
        },
        {
          id: 'karigar',
          label: 'Karigar & Wholesaler',
          icon: 'bi-hammer',
          children: [
            { label: 'Karigar List & Ledger', route: 'karigar/list' },
            { label: 'Issue to Karigar', route: 'karigar/issue' },
            { label: 'Receive from Karigar', route: 'karigar/receive' },
            { label: 'Pending Job Work', route: 'karigar/pending' },
            { label: 'Wholesaler Receipt', route: 'karigar/wholesaler' }
          ]
        },
        {
          id: 'receipts',
          label: 'Receipt & Payment',
          icon: 'bi-cash-coin',
          children: [
            { label: 'Receipt Vouchers', route: 'receipts/receipts' },
            { label: 'Payment Vouchers', route: 'receipts/payments' }
          ]
        },
        {
          id: 'vouchers',
          label: 'Other Vouchers',
          icon: 'bi-journal-text',
          children: [
            { label: 'All Vouchers & Journal', route: 'vouchers/all' },
            { label: 'Repair Issue / Receive', route: 'vouchers/repair' },
            { label: 'Customer Orders', route: 'vouchers/orders' },
            { label: 'Stock Transfer & Opening', route: 'vouchers/transfer' }
          ]
        }
      ]
    },
    {
      section: 'Stock & Finance',
      items: [
        {
          id: 'inventory',
          label: 'Inventory & Stock',
          icon: 'bi-boxes',
          children: [
            { label: 'Gold & Silver Stock', route: 'inventory/stock' },
            { label: 'Tag & Karigar Stock', route: 'inventory/tagstock' },
            { label: 'Stock Movement', route: 'inventory/movement' },
            { label: 'Stock Valuation', route: 'inventory/valuation' }
          ]
        },
        {
          id: 'accounting',
          label: 'Accounting & Ledger',
          icon: 'bi-bank',
          children: [
            { label: 'Day Book', route: 'accounting/daybook' },
            { label: 'Cash & Bank Book', route: 'accounting/cashbook' },
            { label: 'Trial Balance', route: 'accounting/trialbalance' },
            { label: 'Profit & Loss / B.S.', route: 'accounting/pnl' },
            { label: 'Outstanding Reports', route: 'accounting/outstanding' }
          ]
        },
        {
          id: 'reports',
          label: 'Reports Center',
          icon: 'bi-bar-chart-line',
          route: 'reports/center'
        }
      ]
    },
    {
      section: 'Administration',
      items: [
        {
          id: 'settings',
          label: 'Settings & Utilities',
          icon: 'bi-gear',
          children: [
            { label: 'Company & Branches', route: 'settings/company' },
            { label: 'Rates, GST & Series', route: 'settings/rates' },
            { label: 'Users & Roles', route: 'settings/users' },
            { label: 'Backup & Restore', route: 'settings/backup' }
          ]
        }
      ]
    }
  ];

  function renderSidebar(currentRoute) {
    const nav = document.getElementById('sidebarNav');
    if (!nav) return;

    // In PHP multi-page mode, sidebar HTML is rendered server-side by components/sidebar.php
    if (window.ERP_PHP_MODE) {
      if (!nav.dataset.bound) {
        nav.dataset.bound = '1';
        nav.querySelectorAll('[data-menu-toggle]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-menu-toggle');
            const sub = document.getElementById('submenu-' + id);
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            if (sub) sub.classList.toggle('open', !expanded);
          });
        });
      }
      return;
    }

    let html = '';
    MENU_CONFIG.forEach(sec => {
      html += `<div class="nav-section-label">${sec.section}</div>`;
      sec.items.forEach(item => {
        if (item.children) {
          const isChildActive = item.children.some(c => c.route === currentRoute || currentRoute.startsWith(item.id + '/'));
          html += `
            <button type="button" class="erp-nav-item ${isChildActive ? 'active' : ''}" data-menu-toggle="${item.id}" aria-expanded="${isChildActive ? 'true' : 'false'}">
              <i class="bi ${item.icon} nav-icon"></i>
              <span class="nav-link-text">${item.label}</span>
              <i class="bi bi-chevron-right nav-chevron"></i>
            </button>
            <div class="erp-nav-sub ${isChildActive ? 'open' : ''}" id="submenu-${item.id}">
              ${item.children.map(ch => `
                <a href="#${ch.route}" class="erp-nav-item ${currentRoute === ch.route ? 'active' : ''}" data-route="${ch.route}">
                  <span class="nav-link-text">${ch.label}</span>
                </a>
              `).join('')}
            </div>
          `;
        } else {
          const isActive = currentRoute === item.route;
          html += `
            <a href="#${item.route}" class="erp-nav-item ${isActive ? 'active' : ''}" data-route="${item.route}">
              <i class="bi ${item.icon} nav-icon"></i>
              <span class="nav-link-text">${item.label}</span>
            </a>
          `;
        }
      });
    });

    nav.innerHTML = html;

    // Bind submenu toggles
    nav.querySelectorAll('[data-menu-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-menu-toggle');
        const sub = document.getElementById('submenu-' + id);
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (sub) sub.classList.toggle('open', !expanded);
      });
    });

    // Close mobile sidebar on route click
    nav.querySelectorAll('[data-route]').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          document.getElementById('erpSidebar')?.classList.remove('mobile-open');
          document.getElementById('sidebarBackdrop')?.classList.remove('show');
        }
      });
    });
  }

  function navigate(route) {
    if (!route) route = 'dashboard';
    route = route.replace(/^#/, '');

    if (window.ERP_PHP_MODE) {
      const base = window.ERP_BASE_PATH || './';
      const parts = route.split('/');
      const mod = parts[0] || 'dashboard';
      const sub = parts[1];
      const param = parts[2];
      let target = '';
      if (mod === 'dashboard') {
        target = base + 'pages/dashboard.php';
      } else {
        target = base + 'pages/' + mod + '/' + (sub || 'list') + '.php' + (param ? '?id=' + encodeURIComponent(param) : '');
      }
      window.location.href = target;
      return;
    }

    if (window.location.hash !== '#' + route) {
      window.location.hash = '#' + route;
    } else {
      window.ERP.App.renderRoute(route);
    }
  }

  window.ERP.Nav = {
    MENU_CONFIG,
    renderSidebar,
    navigate
  };
})();
