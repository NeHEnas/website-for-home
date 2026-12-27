<?php
 $host = "localhost";
 $username = "username";
 $password = "password";
 $database = "database";

$conn = mysqli_connect($host, $username, $password, $database);

mysql_set_charset($conn, "utf8mb4")
?> 