<?php
require_once __DIR__.'/../bootstrap.php';
$uid=verified_uid();
json_out(['error'=>'Character listing is not enabled. Configure the exact Owl account/character schema and a secure account-linking flow first.'],501);
