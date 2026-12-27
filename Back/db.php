<?php
 $host = "localhost";
 $username = "username";
 $password = "password";
 $database = "database";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {http_response_code(500); exit;}

mysql_set_charset($conn, "utf8mb4")
?> 