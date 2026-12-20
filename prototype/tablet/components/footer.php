<?php
if (!isset($tActiveTab)) $tActiveTab = 'home';
?>
    <?php if ($tActiveTab !== 'pos'): ?>
      <a href="pos.php" class="t-fab" title="Quick POS Bill"><i class="bi bi-plus-lg"></i></a>
    <?php endif; ?>

    <div class="t-toast" id="tToast"></div>

    <!-- Tablet Bottom Navigation Bar (Mobile-inspired Material 3) -->
    <nav class="t-bottom-nav" aria-label="Tablet Navigation">
      <a href="index.php" class="t-nav-btn <?php echo $tActiveTab === 'home' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-house-door-fill"></i></span><span>Home</span></a>
      <a href="pos.php" class="t-nav-btn <?php echo $tActiveTab === 'pos' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-calculator"></i></span><span>POS</span></a>
      <a href="sales.php" class="t-nav-btn <?php echo $tActiveTab === 'sales' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-receipt"></i></span><span>Sales</span></a>
      <a href="stock.php" class="t-nav-btn <?php echo ($tActiveTab === 'stock' || $tActiveTab === 'new-tag') ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-upc-scan"></i></span><span>Tags</span></a>
      <a href="karigar.php" class="t-nav-btn <?php echo $tActiveTab === 'karigar' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-hammer"></i></span><span>Karigar</span></a>
      <a href="accounts.php" class="t-nav-btn <?php echo $tActiveTab === 'accounts' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-people"></i></span><span>Parties</span></a>
      <a href="purchase.php" class="t-nav-btn <?php echo $tActiveTab === 'purchase' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-bag-plus"></i></span><span>Purchase</span></a>
      <a href="receipts.php" class="t-nav-btn <?php echo $tActiveTab === 'receipts' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-cash-coin"></i></span><span>Receipts</span></a>
      <a href="reports.php" class="t-nav-btn <?php echo $tActiveTab === 'reports' ? 'active' : ''; ?>"><span class="t-nav-pill"><i class="bi bi-bar-chart"></i></span><span>Reports</span></a>
    </nav>
    <div class="ios-home-indicator"></div>
  </div><!-- /.tablet-shell -->

  <!-- Tablet Modal -->
  <div class="modal fade" id="tModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content" id="tModalContent"></div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/auth.js"></script>
  <script src="../assets/js/live-rates.js?v=1"></script>
  <script src="../assets/js/calculations.js"></script>
  <script src="assets/tablet-app.js"></script>
</body>
</html>
