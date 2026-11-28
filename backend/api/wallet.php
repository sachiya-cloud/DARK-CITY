<?php
require_once __DIR__.'/../bootstrap.php';
$uid=verified_uid();
try {
  // Wallet endpoint intentionally remains unavailable until the real Owl schema
  // and verified website-to-game account linking are configured.
  json_out(['error'=>'Owl account linking and gamecoin column mapping must be configured before wallet access.'],501);
} catch(Throwable $e) { json_out(['error'=>'Unable to read wallet'],500); }
