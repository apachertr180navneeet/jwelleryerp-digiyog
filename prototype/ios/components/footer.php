<?php
if (!isset($iosActiveTab)) $iosActiveTab = 'home';
if (!isset($iosShowFab)) $iosShowFab = true;
?>
    <?php if ($iosShowFab): ?>
      <a href="pos.php" class="ios-fab" title="Quick POS Bill"><i class="bi bi-plus-lg"></i></a>
    <?php endif; ?>

    <div class="ios-sheet-backdrop" id="iosSheetBackdrop">
      <div class="ios-sheet" id="iosSheetContent"></div>
    </div>

    <div class="ios-toast" id="iosToast"></div>

    <nav class="ios-tabbar" aria-label="iOS Tab Navigation">
      <a href="index.php" class="ios-tab-btn <?php echo $iosActiveTab === 'home' ? 'active' : ''; ?>"><i class="bi bi-house-door-fill"></i><span>Home</span></a>
      <a href="sales.php" class="ios-tab-btn <?php echo $iosActiveTab === 'sales' ? 'active' : ''; ?>"><i class="bi bi-receipt"></i><span>Sales</span></a>
      <a href="stock.php" class="ios-tab-btn <?php echo $iosActiveTab === 'stock' ? 'active' : ''; ?>"><i class="bi bi-upc-scan"></i><span>Tags</span></a>
      <a href="karigar.php" class="ios-tab-btn <?php echo $iosActiveTab === 'karigar' ? 'active' : ''; ?>"><i class="bi bi-hammer"></i><span>Karigar</span></a>
      <a href="more.php" class="ios-tab-btn <?php echo $iosActiveTab === 'more' ? 'active' : ''; ?>"><i class="bi bi-grid-fill"></i><span>More</span></a>
    </nav>
    <div class="ios-home-bar"></div>
  </div>

  <script src="../assets/js/data.js?v=6"></script>
  <script src="../assets/js/auth.js?v=6"></script>
  <script src="../assets/js/live-rates.js?v=6"></script>
  <script src="../assets/js/calculations.js?v=6"></script>
  <script src="assets/ios-app.js?v=6"></script>
</body>
</html>
