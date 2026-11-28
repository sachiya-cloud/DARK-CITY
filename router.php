<?php
declare(strict_types=1);

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if (str_starts_with($uri, '/api/')) {
    $relative = substr($uri, strlen('/api/'));
    if ($relative === '' || str_contains($relative, '..') || !preg_match('/^[A-Za-z0-9_\/-]+\.php$/', $relative)) {
        http_response_code(404);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'Not found']);
        return true;
    }
    $target = __DIR__ . '/backend/api/' . $relative;
    if (!is_file($target)) {
        http_response_code(404);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'API endpoint not found']);
        return true;
    }
    require $target;
    return true;
}

$file = __DIR__ . '/frontend' . $uri;
if ($uri === '/' || ($uri !== '/' && is_file($file))) {
    return false;
}
http_response_code(404);
echo 'Not Found';
return true;
