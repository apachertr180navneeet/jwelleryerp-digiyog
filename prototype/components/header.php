<?php
if (!isset($basePath)) $basePath = './';
if (!isset($pageTitle)) $pageTitle = 'SwarnaERP — Jewellery ERP & Billing Management System';
if (!isset($activeRoute)) $activeRoute = 'dashboard';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#14243A" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title><?php echo htmlspecialchars($pageTitle); ?></title>

  <!-- Bootstrap 5.3 & Bootstrap Icons -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />

  <!-- Custom ERP Styles -->
  <link href="<?php echo $basePath; ?>assets/css/style.css?v=4" rel="stylesheet" />
  <link href="<?php echo $basePath; ?>assets/css/responsive.css?v=4" rel="stylesheet" />
  <script>
    window.ERP_BASE_PATH = <?php echo json_encode($basePath); ?>;
    window.ERP_PHP_MODE = true;
  </script>
</head>
<body>
  <div class="erp-wrapper">
    <!-- Mobile Sidebar Backdrop -->
    <div id="sidebarBackdrop" class="erp-sidebar-backdrop"></div>

    <?php include __DIR__ . '/sidebar.php'; ?>

    <!-- Main Workspace -->
    <div class="erp-main">
      <!-- Top Navigation Bar -->
      <header class="erp-topbar">
        <div class="topbar-left">
          <button type="button" class="btn btn-sm btn-light border" id="sidebarToggleBtn" title="Toggle Sidebar">
            <i class="bi bi-list fs-6"></i>
          </button>
          <div>
            <div class="topbar-company" id="topbarCompanyName">Shree Ganesh Jewellers Pvt. Ltd.</div>
          </div>
          <select id="topbarFYSelect" class="form-select form-select-sm w-auto d-none d-md-inline-block" title="Financial Year">
            <option value="2026-27" selected>FY 2026-27</option>
            <option value="2025-26">FY 2025-26</option>
            <option value="2024-25">FY 2024-25</option>
          </select>
          <div class="topbar-rates d-none d-xl-flex" id="topbarRatesBox" title="Click to update today's metal rates">
            <span class="rate-pill gold"><i class="bi bi-coin"></i> 24K: <span id="rate24kTop">₹7,850/g</span></span>
            <span class="rate-pill gold">22K: <span id="rate22kTop">₹7,195/g</span></span>
            <span class="rate-pill gold">18K: <span id="rate18kTop">₹5,890/g</span></span>
            <span class="rate-pill silver">Ag 999: <span id="rateSilverTop">₹94.50/g</span></span>
          </div>
        </div>

        <div class="topbar-right">
          <div class="input-group input-group-sm d-none d-md-flex" style="width: 220px;">
            <span class="input-group-text bg-light border-end-0"><i class="bi bi-upc-scan"></i></span>
            <input type="text" id="globalBarcodeInput" class="form-control border-start-0" placeholder="Scan Tag / Search (F2)" autocomplete="off" />
          </div>

          <button type="button" class="btn btn-sm btn-outline-secondary d-none d-md-inline-flex" id="btnShortcutsModal" title="Keyboard Shortcuts (?)">
            <i class="bi bi-keyboard"></i>
          </button>

          <!-- Notifications Dropdown -->
          <div class="dropdown">
            <button class="btn btn-sm btn-light border position-relative" type="button" data-bs-toggle="dropdown" aria-expanded="false" title="Notifications">
              <i class="bi bi-bell"></i>
              <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="notifCountBadge" style="font-size: 9px;">3</span>
            </button>
            <div class="dropdown-menu dropdown-menu-end erp-dropdown-menu p-0" style="width: 310px;">
              <div class="erp-dropdown-header d-flex justify-content-between align-items-center">
                <span class="fw-semibold small"><i class="bi bi-bell-fill text-warning me-2"></i>Notifications</span>
                <span class="badge" style="background: rgba(212,175,55,0.2); color: #FDE68A; font-size: 10px;">Live</span>
              </div>
              <div id="topbarNotificationsList" class="list-group list-group-flush small"></div>
            </div>
          </div>

          <!-- User Profile Dropdown -->
          <div class="dropdown">
            <button class="btn btn-sm erp-user-btn d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span class="erp-user-avatar"><i class="bi bi-person-fill"></i></span>
              <span class="d-none d-sm-inline fw-semibold" id="topbarUserName" style="font-size: 12px;">Rajesh Verma</span>
              <span class="badge badge-soft-warning d-none d-lg-inline" id="topbarUserRole" style="font-size: 10px;">Admin</span>
              <i class="bi bi-chevron-down opacity-75" style="font-size: 10px;"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end erp-dropdown-menu p-0" style="min-width: 260px;">
              <li class="erp-dropdown-header">
                <div class="d-flex align-items-center gap-2">
                  <span class="erp-user-avatar lg"><i class="bi bi-person-fill"></i></span>
                  <div class="min-width-0">
                    <div class="fw-bold text-white text-truncate" id="ddUserName">Rajesh Verma</div>
                    <div class="text-truncate" id="ddUserMeta" style="font-size: 11px; color: #E5C86B;">Admin • All Branches</div>
                  </div>
                </div>
              </li>
              <div class="p-2">
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>pages/settings/company.php"><i class="bi bi-building"></i>Company Profile</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>pages/settings/rates.php"><i class="bi bi-currency-rupee"></i>Metal Rate Settings</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>pages/settings/users.php"><i class="bi bi-shield-lock"></i>Users &amp; Permissions</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>pages/settings/backup.php"><i class="bi bi-database"></i>Backup &amp; Restore</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>mobile/index.php"><i class="bi bi-phone"></i>Android Mobile App</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>tablet/index.php"><i class="bi bi-tablet"></i>Tablet ERP Prototype</a></li>
                <li><a class="dropdown-item erp-dd-item" href="<?php echo $basePath; ?>ios/index.php"><i class="bi bi-apple"></i>iOS App (iPhone / iPad)</a></li>
                <li><hr class="dropdown-divider my-1" /></li>
                <li><a class="dropdown-item erp-dd-item fw-semibold" href="#" id="btnSwitchUser"><i class="bi bi-arrow-left-right"></i>Switch User / Logout</a></li>
                <li><a class="dropdown-item erp-dd-item danger" href="#" id="btnResetDemoData"><i class="bi bi-arrow-counterclockwise"></i>Reset Demo Data</a></li>
              </div>
            </ul>
          </div>
        </div>
      </header>
