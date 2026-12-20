<?php
if (!isset($mActiveTab)) $mActiveTab = 'home';
if (!isset($mShowFab)) $mShowFab = true;
?>
    <?php if ($mShowFab): ?>
      <a href="pos.php" class="m-fab" title="Quick POS Bill"><i class="bi bi-plus-lg"></i></a>
    <?php endif; ?>

    <div class="m-sheet-backdrop" id="mSheetBackdrop">
      <div class="m-sheet" id="mSheetContent"></div>
    </div>

    <div class="m-toast" id="mToast"></div>

    <nav class="m-bottom-nav">
      <a href="index.php" class="m-nav-btn <?php echo $mActiveTab === 'home' ? 'active' : ''; ?>"><span class="m-nav-pill"><i class="bi bi-house-door-fill"></i></span><span>Home</span></a>
      <a href="sales.php" class="m-nav-btn <?php echo $mActiveTab === 'sales' ? 'active' : ''; ?>"><span class="m-nav-pill"><i class="bi bi-receipt"></i></span><span>Sales</span></a>
      <a href="stock.php" class="m-nav-btn <?php echo $mActiveTab === 'stock' ? 'active' : ''; ?>"><span class="m-nav-pill"><i class="bi bi-upc-scan"></i></span><span>Stock</span></a>
      <a href="karigar.php" class="m-nav-btn <?php echo $mActiveTab === 'karigar' ? 'active' : ''; ?>"><span class="m-nav-pill"><i class="bi bi-hammer"></i></span><span>Karigar</span></a>
      <a href="more.php" class="m-nav-btn <?php echo $mActiveTab === 'more' ? 'active' : ''; ?>"><span class="m-nav-pill"><i class="bi bi-grid-fill"></i></span><span>More</span></a>
    </nav>
    <div class="ios-home-indicator"></div>
  </div>

  <script src="../assets/js/data.js?v=6"></script>
  <script src="../assets/js/auth.js?v=6"></script>
  <script src="../assets/js/live-rates.js?v=6"></script>
  <script src="../assets/js/calculations.js?v=6"></script>
  <script src="assets/mobile-app.js?v=6"></script>
</body>
</html>
