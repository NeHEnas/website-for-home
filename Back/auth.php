<?php
declare(strict_types=1);
function startAppSession(): void {if (session_status() === PHP_SESSION_NONE) {return;}
$IsHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

}
?>