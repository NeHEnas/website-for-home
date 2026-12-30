<?php
declare(strict_types=1);
function startAppSession(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {return;}
    $isHttps = !empty($_SERVER['HTTPS'])
        && $_SERVER['HTTPS'] !== 'off';
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}
function jsonResponse(
    int $status,
    array $data = []
): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE
    );
    exit;
}
function requireAuth(): void
{
startAppSession();
    if (!isset($_SESSION['user_id'])) {jsonResponse(401, ['authenticated' => false]);}
}
?>