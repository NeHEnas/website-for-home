<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';
requireAuth();
require_once __DIR__ . '/db.php';
$userId = (int)$_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

?>