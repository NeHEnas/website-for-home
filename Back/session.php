<?php
session_start();
header("Content-Type: application/json");
require_once("db.php");

$data = json_decode(file_get_contents("php://input"), true);
$username = trim ($data["username"]);
$password = $data["password"];

if(!$username || !$password){http_response_code(400); exit;}

$stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?");
$stmt -> bind_param("s", $username);
$stmt -> execute();
$result = $stmt -> get_result();
$user = $result -> fetch_assoc();

if ($user && password_verify($password, $user["password"])) {$_SESSION["user_id"] = $user["id"]; http_response_code(200);}
else {http_response_code(401);}
?>