<?php
declare(strict_types=1);
function startAppSession(): void {if (session_status() === PHP_SESSION_NONE) {return;}
$IsHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
init_set('session.use_strict_mode', '1');
init_set('session.use_only_cookies', '1');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax'
]);
session_start();
}
function requireAuth(): void {
    startAppSession();
    if 
    }

?>