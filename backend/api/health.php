<?php
require_once __DIR__.'/../bootstrap.php';
try { db()->query('SELECT 1'); json_out(['ok'=>true,'service'=>'DARK CITY API']); }
catch(Throwable $e) { json_out(['error'=>'Database connection failed'],500); }
