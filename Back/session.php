<?php
declare(strict_types=1);
$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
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
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function respond(int $status, array $data = []): never
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') {
    if (isset($_SESSION['user_id'])) {
        respond(200, ['authenticated' => true]);
    }
    respond(401, ['authenticated' => false]);
}
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) {
        respond(400);
    }
    $username = trim((string)($input['username'] ?? ''));
    $password = (string)($input['password'] ?? '');
    if ($username === '' || $password === '') {
        respond(401);
    }
    require_once __DIR__ . '/db.php';
    $stmt = $conn->prepare(
        'SELECT id, password FROM users WHERE username = ? LIMIT 1'
    );
    if (!$stmt) {
        respond(500);
    }
    $stmt->bind_param('s', $username);
    if (!$stmt->execute()) {
        $stmt->close();
        respond(500);
    }
    $stmt->bind_result($userId, $passwordHash);
    $found = $stmt->fetch();
    $stmt->close();
    if (!$found || !password_verify($password, $passwordHash)) {
        respond(401);
    }
    session_regenerate_id(true);
    $_SESSION['user_id'] = (int)$userId;
    respond(200, ['authenticated' => true]);
}
if ($method === 'DELETE') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $params['path'],
            'domain' => $params['domain'],
            'secure' => $params['secure'],
            'httponly' => $params['httponly'],
            'samesite' => $params['samesite'] ?? 'Lax'
        ]);
    }
    session_destroy();
    respond(200, ['authenticated' => false]);
}
header('Allow: GET, POST, DELETE');
respond(405);
?>