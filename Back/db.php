<?php
declare(strict_types=1);
mysqli_report(MYSQLI_REPORT_OFF);
$host = getenv('DB_HOST') ?: 'db';
$username = getenv('DB_USER') ?: 'website_user';
$password = getenv('DB_PASSWORD') ?: '';
$database = getenv('DB_NAME') ?: 'website_home';
$port = (int)(getenv('DB_PORT') ?: 3306);
$conn = new mysqli(
    $host,
    $username,
    $password,
    $database,
    $port
);
if ($conn->connect_errno) {error_log('Database connection failed: ' . $conn->connect_error);  http_response_code(500); exit;}
$conn->set_charset('utf8mb4');
?> 