<?php
require_once __DIR__.'/../bootstrap.php';
$uid=verified_uid();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['error'=>'POST required'],405);
$body=json_decode(file_get_contents('php://input'),true) ?? [];
$name=trim((string)($body['newName'] ?? ''));
if (!preg_match('/^[A-Za-z]{2,16}_[A-Za-z]{2,16}$/',$name)) json_out(['error'=>'Use Firstname_Lastname format'],422);
json_out(['error'=>'Name changes are disabled until character ownership, gamecoin wallet and Owl name columns are configured.'],501);
