<?php
if (!isset($basePath)) $basePath = './';
if (!isset($activeRoute)) $activeRoute = 'dashboard';

$menuSections = [
  [
    'section' => 'Overview',
    'items' => [
      ['id' => 'dashboard', 'label' => 'Dashboard', 'icon' => 'bi-speedometer2', 'route' => 'dashboard', 'href' => 'pages/dashboard.php']
    ]
  ],
  [
    'section' => 'Masters',
    'items' => [
      [
        'id' => 'accounts', 'label' => 'Accounts & Parties', 'icon' => 'bi-people',
        'children' => [
          ['label' => 'Account List', 'route' => 'accounts/list', 'href' => 'pages/accounts/list.php'],
          ['label' => 'Account Group Master', 'route' => 'accounts/groups', 'href' => 'pages/accounts/groups.php'],
          ['label' => 'Account Ledger', 'route' => 'accounts/ledger', 'href' => 'pages/accounts/ledger.php'],
          ['label' => 'Opening Balances', 'route' => 'accounts/opening', 'href' => 'pages/accounts/opening.php']
        ]
      ],
      [
        'id' => 'items', 'label' => 'Item & Product Master', 'icon' => 'bi-gem',
        'children' => [
          ['label' => 'Item Master', 'route' => 'items/master', 'href' => 'pages/items/master.php'],
          ['label' => 'Categories & Metals', 'route' => 'items/categories', 'href' => 'pages/items/categories.php'],
          ['label' => 'Purity & Stone Master', 'route' => 'items/purity', 'href' => 'pages/items/purity.php'],
          ['label' => 'Labour & HUID Config', 'route' => 'items/labour', 'href' => 'pages/items/labour.php']
        ]
      ],
      [
        'id' => 'tagging', 'label' => 'Tagging & Barcode', 'icon' => 'bi-upc-scan',
        'children' => [
          ['label' => 'Tag List & Status', 'route' => 'tagging/list', 'href' => 'pages/tagging/list.php'],
          ['label' => 'Bulk Tag Generation', 'route' => 'tagging/bulk', 'href' => 'pages/tagging/bulk.php'],
          ['label' => 'Tag Transfer', 'route' => 'tagging/transfer', 'href' => 'pages/tagging/transfer.php']
        ]
      ]
    ]
  ],
  [
    'section' => 'Transactions',
    'items' => [
      [
        'id' => 'sales', 'label' => 'Retail Sales & Billing', 'icon' => 'bi-receipt',
        'children' => [
          ['label' => 'Sales List', 'route' => 'sales/list', 'href' => 'pages/sales/list.php'],
          ['label' => 'Sales Return', 'route' => 'sales/return', 'href' => 'pages/sales/return.php']
        ]
      ],
      [
        'id' => 'purchase', 'label' => 'Purchase Management', 'icon' => 'bi-bag-plus',
        'children' => [
          ['label' => 'Purchase List', 'route' => 'purchase/list', 'href' => 'pages/purchase/list.php'],
          ['label' => 'Purchase Return', 'route' => 'purchase/return', 'href' => 'pages/purchase/return.php']
        ]
      ],
      [
        'id' => 'karigar', 'label' => 'Karigar & Wholesaler', 'icon' => 'bi-hammer',
        'children' => [
          ['label' => 'Karigar List & Ledger', 'route' => 'karigar/list', 'href' => 'pages/karigar/list.php'],
          ['label' => 'Issue to Karigar', 'route' => 'karigar/issue', 'href' => 'pages/karigar/issue.php'],
          ['label' => 'Receive from Karigar', 'route' => 'karigar/receive', 'href' => 'pages/karigar/receive.php'],
          ['label' => 'Pending Job Work', 'route' => 'karigar/pending', 'href' => 'pages/karigar/pending.php'],
          ['label' => 'Wholesaler Receipt', 'route' => 'karigar/wholesaler', 'href' => 'pages/karigar/wholesaler.php']
        ]
      ],
      [
        'id' => 'receipts', 'label' => 'Receipt & Payment', 'icon' => 'bi-cash-coin',
        'children' => [
          ['label' => 'Receipt Vouchers', 'route' => 'receipts/receipts', 'href' => 'pages/receipts/receipts.php'],
          ['label' => 'Payment Vouchers', 'route' => 'receipts/payments', 'href' => 'pages/receipts/payments.php']
        ]
      ],
      [
        'id' => 'vouchers', 'label' => 'Other Vouchers', 'icon' => 'bi-journal-text',
        'children' => [
          ['label' => 'All Vouchers & Journal', 'route' => 'vouchers/all', 'href' => 'pages/vouchers/all.php'],
          ['label' => 'Repair Issue / Receive', 'route' => 'vouchers/repair', 'href' => 'pages/vouchers/repair.php'],
          ['label' => 'Customer Orders', 'route' => 'vouchers/orders', 'href' => 'pages/vouchers/orders.php'],
          ['label' => 'Stock Transfer & Opening', 'route' => 'vouchers/transfer', 'href' => 'pages/vouchers/transfer.php']
        ]
      ]
    ]
  ],
  [
    'section' => 'Stock & Finance',
    'items' => [
      [
        'id' => 'inventory', 'label' => 'Inventory & Stock', 'icon' => 'bi-boxes',
        'children' => [
          ['label' => 'Gold & Silver Stock', 'route' => 'inventory/stock', 'href' => 'pages/inventory/stock.php'],
          ['label' => 'Tag & Karigar Stock', 'route' => 'inventory/tagstock', 'href' => 'pages/inventory/tagstock.php'],
          ['label' => 'Stock Movement', 'route' => 'inventory/movement', 'href' => 'pages/inventory/movement.php'],
          ['label' => 'Stock Valuation', 'route' => 'inventory/valuation', 'href' => 'pages/inventory/valuation.php']
        ]
      ],
      [
        'id' => 'accounting', 'label' => 'Accounting & Ledger', 'icon' => 'bi-bank',
        'children' => [
          ['label' => 'Day Book', 'route' => 'accounting/daybook', 'href' => 'pages/accounting/daybook.php'],
          ['label' => 'Cash & Bank Book', 'route' => 'accounting/cashbook', 'href' => 'pages/accounting/cashbook.php'],
          ['label' => 'Trial Balance', 'route' => 'accounting/trialbalance', 'href' => 'pages/accounting/trialbalance.php'],
          ['label' => 'Profit & Loss / B.S.', 'route' => 'accounting/pnl', 'href' => 'pages/accounting/pnl.php'],
          ['label' => 'Outstanding Reports', 'route' => 'accounting/outstanding', 'href' => 'pages/accounting/outstanding.php']
        ]
      ],
      ['id' => 'reports', 'label' => 'Reports Center', 'icon' => 'bi-bar-chart-line', 'route' => 'reports/center', 'href' => 'pages/reports/center.php']
    ]
  ],
  [
    'section' => 'Administration',
    'items' => [
      [
        'id' => 'settings', 'label' => 'Settings & Utilities', 'icon' => 'bi-gear',
        'children' => [
          ['label' => 'Company & Branches', 'route' => 'settings/company', 'href' => 'pages/settings/company.php'],
          ['label' => 'Rates, GST & Series', 'route' => 'settings/rates', 'href' => 'pages/settings/rates.php'],
          ['label' => 'Users & Roles', 'route' => 'settings/users', 'href' => 'pages/settings/users.php'],
          ['label' => 'Backup & Restore', 'route' => 'settings/backup', 'href' => 'pages/settings/backup.php']
        ]
      ]
    ]
  ]
];
?>
<!-- Left Sidebar Navigation -->
<aside id="erpSidebar" class="erp-sidebar" aria-label="Main Navigation">
  <div class="erp-sidebar-brand justify-content-center">
    <div style="background:#F8F5ED;border-radius:8px;padding:4px 10px;display:flex;align-items:center;justify-content:center;max-width:100%;">
      <img src="<?php echo $basePath; ?>assets/images/shreem-logo.png" alt="Shreem Jewellery" style="height:30px;width:auto;object-fit:contain;" />
    </div>
  </div>

  <nav class="erp-sidebar-nav" id="sidebarNav">
    <?php foreach ($menuSections as $sec): ?>
      <div class="nav-section-label"><?php echo htmlspecialchars($sec['section']); ?></div>
      <?php foreach ($menuSectionsItemList = $sec['items'] as $item): ?>
        <?php if (isset($item['children'])): ?>
          <?php $isGroupActive = strpos($activeRoute, $item['id'] . '/') === 0; ?>
          <button type="button" class="erp-nav-item <?php echo $isGroupActive ? 'active' : ''; ?>" data-menu-toggle="<?php echo $item['id']; ?>" aria-expanded="<?php echo $isGroupActive ? 'true' : 'false'; ?>">
            <i class="bi <?php echo $item['icon']; ?> nav-icon"></i>
            <span class="nav-link-text"><?php echo htmlspecialchars($item['label']); ?></span>
            <i class="bi bi-chevron-right nav-chevron"></i>
          </button>
          <div class="erp-nav-sub <?php echo $isGroupActive ? 'open' : ''; ?>" id="submenu-<?php echo $item['id']; ?>">
            <?php foreach ($item['children'] as $ch): ?>
              <a href="<?php echo $basePath . $ch['href']; ?>" class="erp-nav-item <?php echo ($activeRoute === $ch['route']) ? 'active' : ''; ?>">
                <span class="nav-link-text"><?php echo htmlspecialchars($ch['label']); ?></span>
              </a>
            <?php endforeach; ?>
          </div>
        <?php else: ?>
          <a href="<?php echo $basePath . $item['href']; ?>" data-mod="<?php echo $item['id']; ?>" class="erp-nav-item <?php echo ($activeRoute === $item['route']) ? 'active' : ''; ?>">
            <i class="bi <?php echo $item['icon']; ?> nav-icon"></i>
            <span class="nav-link-text"><?php echo htmlspecialchars($item['label']); ?></span>
          </a>
        <?php endif; ?>
      <?php endforeach; ?>
    <?php endforeach; ?>
  </nav>
</aside>
