<?php
/**
 * SwarnaERP - Live Gold & Silver Market Rate API Proxy (INR / Gram)
 * Fetches live XAU & XAG spot rates in INR and converts Troy Ounce (31.1034768g) to per-gram rates.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$premiumPct = isset($_GET['premium']) ? floatval($_GET['premium']) : 0.0;
$customApiKey = isset($_GET['apikey']) ? trim($_GET['apikey']) : '';
$force = isset($_GET['force']) && $_GET['force'] === '1';

const TROY_OZ_TO_GRAMS = 31.1034768;

function httpGetJson($url, $headers = []) {
  if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    $hdrs = array_merge([
      'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) SwarnaERP/1.0',
      'Accept: application/json'
    ], $headers);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $hdrs);
    $resp = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($resp !== false && $code >= 200 && $code < 300) {
      return json_decode($resp, true);
    }
  }
  $ctx = stream_context_create([
    'http' => [
      'timeout' => 8,
      'header' => "User-Agent: SwarnaERP/1.0\r\nAccept: application/json\r\n"
    ]
  ]);
  $raw = @file_get_contents($url, false, $ctx);
  return $raw ? json_decode($raw, true) : null;
}

// 60-second cache to avoid excessive upstream calls
$cacheFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'swarna_live_rates_cache.json';
if (!$force && $customApiKey === '' && file_exists($cacheFile) && (time() - filemtime($cacheFile) < 60)) {
  $cached = json_decode(file_get_contents($cacheFile), true);
  if ($cached && isset($cached['xauInr'])) {
    $xauInr = $cached['xauInr'];
    $xagInr = $cached['xagInr'];
    $source = $cached['source'] . ' (cached)';
  }
}

if (!isset($xauInr)) {
  $source = '';
  // Option 1: Custom GoldAPI.io key if user configured one
  if ($customApiKey !== '') {
    $gData = httpGetJson('https://www.goldapi.io/api/XAU/INR', ["x-access-token: $customApiKey"]);
    $sData = httpGetJson('https://www.goldapi.io/api/XAG/INR', ["x-access-token: $customApiKey"]);
    if ($gData && isset($gData['price'])) {
      $xauInr = floatval($gData['price']);
      $xagInr = ($sData && isset($sData['price'])) ? floatval($sData['price']) : ($xauInr / 85);
      $source = 'goldapi.io';
    }
  }

  // Option 2: Free live spot feed from api.gold-api.com (XAU/USD & XAG/USD) + open.er-api.com (USD/INR)
  if (!isset($xauInr)) {
    $xauUsd = httpGetJson('https://api.gold-api.com/price/XAU');
    $xagUsd = httpGetJson('https://api.gold-api.com/price/XAG');
    $fx = httpGetJson('https://open.er-api.com/v6/latest/USD');
    if ($xauUsd && isset($xauUsd['price']) && $fx && isset($fx['rates']['INR'])) {
      $usdToInr = floatval($fx['rates']['INR']);
      $xauInr = floatval($xauUsd['price']) * $usdToInr;
      $xagInr = ($xagUsd && isset($xagUsd['price'])) ? (floatval($xagUsd['price']) * $usdToInr) : ($xauInr / 85);
      $source = 'gold-api.com + er-api.com';
      @file_put_contents($cacheFile, json_encode([
        'xauInr' => $xauInr,
        'xagInr' => $xagInr,
        'source' => $source,
        'ts' => time()
      ]));
    }
  }

  // Option 3: Fallback to goldprice.org
  if (!isset($xauInr)) {
    $gp = httpGetJson('https://data-asg.goldprice.org/dbXRates/INR');
    if ($gp && isset($gp['items'][0]['xauPrice'])) {
      $xauInr = floatval($gp['items'][0]['xauPrice']);
      $xagInr = floatval($gp['items'][0]['xagPrice'] ?? ($xauInr / 85));
      $source = 'goldprice.org';
      @file_put_contents($cacheFile, json_encode([
        'xauInr' => $xauInr,
        'xagInr' => $xagInr,
        'source' => $source,
        'ts' => time()
      ]));
    }
  }
}

if (!isset($xauInr) || $xauInr <= 0) {
  http_response_code(502);
  echo json_encode([
    'ok' => false,
    'message' => 'Unable to reach live gold rate API right now. Check internet connection or configure a GoldAPI key in Settings.'
  ]);
  exit;
}

$factor = 1 + ($premiumPct / 100.0);
$gold24k = round(($xauInr / TROY_OZ_TO_GRAMS) * $factor, 2);
$silver999 = round(($xagInr / TROY_OZ_TO_GRAMS) * $factor, 2);

echo json_encode([
  'ok' => true,
  'source' => $source,
  'premiumPercent' => $premiumPct,
  'updatedAt' => date('Y-m-d h:i:s A'),
  'rates' => [
    'gold24k' => $gold24k,
    'gold22k' => round($gold24k * 0.916, 2),
    'gold20k' => round($gold24k * 0.833, 2),
    'gold18k' => round($gold24k * 0.750, 2),
    'gold14k' => round($gold24k * 0.585, 2),
    'silver999' => $silver999,
    'silver925' => round($silver999 * 0.925, 2),
    'rawSpotXauInrOz' => round($xauInr, 2),
    'rawSpotXagInrOz' => round($xagInr, 2)
  ]
]);
