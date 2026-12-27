<?php
session start();
header("Content-Type: application/json");
require_once("db.php");

$data = json_decode(file_get_contents("php://input"), true);
$username = trim ($data["username"]);
$password = $data["password"];

if(!$username || !$password){http_response_code(400); exit;}

$stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?")
$stmt ->
$stmt ->
$result =
$user =

if
else
?>