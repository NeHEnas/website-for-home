<?php
session_set_cookie_params(0);
session_start();
header("Content-Type: application/json");
require_once("db.php");



$stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?");
$stmt -> bind_param("s", $username);
$stmt -> execute();
$result = $stmt -> get_result();
$user = $result -> fetch_assoc();

if ($user && password_verify($password, $user["password"])) {$_SESSION["user_id"] = $user["id"]; http_response_code(200);}
else {http_response_code(401);}
?>