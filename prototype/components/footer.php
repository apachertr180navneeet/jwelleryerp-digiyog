<?php
if (!isset($basePath)) $basePath = './';
?>
    </div><!-- /.erp-main -->
  </div><!-- /.erp-wrapper -->

  <!-- Mobile Floating Action Button (Quick New Bill) -->
  <?php if ($activeRoute !== 'sales/new'): ?>
  <a href="<?php echo $basePath; ?>pages/sales/new.php" class="erp-mobile-fab d-none" title="New Sales Bill" aria-label="New Sales Bill">
    <i class="bi bi-plus-lg"></i>
  </a>
  <?php endif; ?>

  <!-- Mobile Bottom Quick Navigation (visible on <= 767px) -->
  <nav class="erp-mobile-bottom-nav d-none" aria-label="Mobile Quick Navigation">
    <a href="<?php echo $basePath; ?>pages/dashboard.php" data-mod="dashboard" class="<?php echo ($activeRoute === 'dashboard') ? 'active' : ''; ?>">
      <span class="nav-pill-icon"><i class="bi bi-speedometer2"></i></span><span>Home</span>
    </a>
    <a href="<?php echo $basePath; ?>pages/sales/list.php" data-mod="sales" class="<?php echo (strpos($activeRoute, 'sales/') === 0) ? 'active' : ''; ?>">
      <span class="nav-pill-icon"><i class="bi bi-receipt"></i></span><span>Sales</span>
    </a>
    <a href="<?php echo $basePath; ?>pages/tagging/list.php" data-mod="tagging" class="<?php echo (strpos($activeRoute, 'tagging/') === 0) ? 'active' : ''; ?>">
      <span class="nav-pill-icon"><i class="bi bi-upc-scan"></i></span><span>Tags</span>
    </a>
    <a href="<?php echo $basePath; ?>pages/karigar/list.php" data-mod="karigar" class="<?php echo (strpos($activeRoute, 'karigar/') === 0) ? 'active' : ''; ?>">
      <span class="nav-pill-icon"><i class="bi bi-hammer"></i></span><span>Karigar</span>
    </a>
    <button type="button" id="mobileMenuTrigger">
      <span class="nav-pill-icon"><i class="bi bi-grid"></i></span><span>Menu</span>
    </button>
  </nav>

  <!-- Global Toast Container -->
  <div class="toast-container position-fixed bottom-0 end-0 p-3" id="erpToastContainer"></div>

  <!-- Global Print Preview Modal -->
  <div class="modal fade" id="printPreviewModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-xl modal-dialog-scrollable">
      <div class="modal-content">
        <div class="modal-header py-2 bg-light">
          <h6 class="modal-title fw-bold" id="printPreviewTitle"><i class="bi bi-printer me-2"></i>Print Preview</h6>
          <div class="d-flex align-items-center gap-2 ms-auto me-2" id="printPreviewActions"></div>
          <button type="button" class="btn btn-sm btn-erp-primary" onclick="window.print()">
            <i class="bi bi-printer me-1"></i>Print
          </button>
          <button type="button" class="btn-close ms-2" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body bg-secondary-subtle p-3" id="printPreviewBody"></div>
      </div>
    </div>
  </div>

  <!-- Global Delete / Action Confirmation Modal -->
  <div class="modal fade" id="confirmActionModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-sm modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header py-2">
          <h6 class="modal-title fw-bold" id="confirmModalTitle">Confirm Action</h6>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body small" id="confirmModalMessage">Are you sure?</div>
        <div class="modal-footer py-2">
          <button type="button" class="btn btn-sm btn-light border" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-sm btn-danger" id="confirmModalBtn">Confirm</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Global Quick Metal Rates Modal -->
  <div class="modal fade" id="quickRatesModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-sm modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header py-2 bg-light">
          <h6 class="modal-title fw-bold"><i class="bi bi-coin me-2 text-warning"></i>Today's Metal Rates (per g)</h6>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <form id="quickRatesForm">
          <div class="modal-body">
            <div class="mb-2">
              <label class="form-label">Gold 24K / 999 (₹/g)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="qr24k" required />
            </div>
            <div class="mb-2">
              <label class="form-label">Gold 22K / 916 (₹/g)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="qr22k" required />
            </div>
            <div class="mb-2">
              <label class="form-label">Gold 18K / 750 (₹/g)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="qr18k" required />
            </div>
            <div class="mb-2">
              <label class="form-label">Silver 999 (₹/g)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="qrSilver" required />
            </div>
            <div class="mb-0">
              <label class="form-label">Platinum 950 (₹/g)</label>
              <input type="number" step="0.01" class="form-control form-control-sm" id="qrPlatinum" required />
            </div>
          </div>
          <div class="modal-footer py-2 justify-content-between">
            <button type="button" class="btn btn-sm btn-outline-primary" id="btnSyncLiveRatesModal" title="Fetch live XAU/XAG rates from API">
              <i class="bi bi-cloud-download me-1"></i>Sync Live API
            </button>
            <div class="d-flex gap-1">
              <button type="button" class="btn btn-sm btn-light border" data-bs-dismiss="modal">Close</button>
              <button type="submit" class="btn btn-sm btn-erp-primary">Save</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- Keyboard Shortcuts Modal -->
  <div class="modal fade" id="shortcutsModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header py-2 bg-light">
          <h6 class="modal-title fw-bold"><i class="bi bi-keyboard me-2"></i>ERP Keyboard Shortcuts</h6>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body p-0">
          <table class="table table-sm erp-table mb-0">
            <tbody>
              <tr><td><kbd class="erp-kbd">F2</kbd> or <kbd class="erp-kbd">Ctrl+K</kbd></td><td>Focus Global Barcode / Tag Search</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+D</kbd></td><td>Go to Dashboard</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+S</kbd></td><td>New Retail Sales Invoice</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+P</kbd></td><td>New Purchase Voucher</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+T</kbd></td><td>Tagging &amp; Barcode Management</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+K</kbd></td><td>Karigar Issue / Receive</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+R</kbd></td><td>Receipt &amp; Payment Vouchers</td></tr>
              <tr><td><kbd class="erp-kbd">Alt+L</kbd></td><td>Account &amp; Party Master</td></tr>
              <tr><td><kbd class="erp-kbd">?</kbd></td><td>Open Keyboard Shortcuts Help</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>

  <!-- ERP Core -->
  <script src="<?php echo $basePath; ?>assets/js/data.js?v=6"></script>
  <script src="<?php echo $basePath; ?>assets/js/auth.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/live-rates.js?v=1"></script>
  <script src="<?php echo $basePath; ?>assets/js/calculations.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/navigation.js?v=5"></script>

  <!-- ERP Modules -->
  <script src="<?php echo $basePath; ?>assets/js/modules/dashboard.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/accounts.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/items.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/tagging.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/sales.js?v=6"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/purchase.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/karigar.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/receipts.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/vouchers.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/inventory.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/accounting.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/reports.js?v=5"></script>
  <script src="<?php echo $basePath; ?>assets/js/modules/settings.js?v=5"></script>

  <!-- App Bootstrap -->
  <script src="<?php echo $basePath; ?>assets/js/app.js?v=5"></script>
</body>
</html>
