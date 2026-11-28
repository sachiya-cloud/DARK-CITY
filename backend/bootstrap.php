<?php
declare(strict_types=1);
$configPath = __DIR__ . '/config/config.php';
if (!is_file($configPath)) { http_response_code(500); header('Content-Type: application/json'); echo json_encode(['error'=>'Backend config missing. Copy config.example.php to config.php.']); exit; }
$config = require $configPath;
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $config['cors_origins'], true)) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
}
header('Access-Control-Allow-Headers: Authorization, Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
function json_out(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_SLASHES); exit; }
function db(): PDO {
  global $config;
  static $pdo=null;
  if ($pdo) return $pdo;
  $m=$config['mysql'];
  $dsn="mysql:host={$m['host']};port={$m['port']};dbname={$m['database']};charset={$m['charset']}";
  $pdo=new PDO($dsn,$m['username'],$m['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
  return $pdo;
}
function verified_uid(): string {
  global $config;
  $header=$_SERVER['HTTP_AUTHORIZATION'] ?? '';
  if (!preg_match('/^Bearer\\s+(.+)$/i',$header,$m)) json_out(['error'=>'Missing sign-in token'],401);
  try {
    require_once dirname(__DIR__) . '/backend/vendor/autoload.php';
    $factory=(new \Kreait\Firebase\Factory)->withServiceAccount($config['firebase_service_account']);
    $token=$factory->createAuth()->verifyIdToken($m[1]);
    return (string)$token->claims()->get('sub');
  } catch (Throwable $e) { json_out(['error'=>'Invalid or expired sign-in token'],401); }
}
function safe_ident(string $s): string {
  if (!preg_match('/^[A-Za-z0-9_]+$/',$s)) json_out(['error'=>'Invalid database mapping'],500);
  return "`$s`";
}
