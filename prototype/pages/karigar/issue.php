<?php
$basePath = '../../';
$activeRoute = 'karigar/issue';
$pageTitle = 'Issue to Karigar — SwarnaERP';
$paramId = isset($_GET['id']) ? trim($_GET['id']) : '';
$phpRoute = $activeRoute . ($paramId !== '' ? '/' . $paramId : '');
include __DIR__ . '/../../components/header.php';
?>
<main id="appContent" class="erp-content" data-php-route="<?php echo htmlspecialchars($phpRoute); ?>"></main>
<?php include __DIR__ . '/../../components/footer.php'; ?>
