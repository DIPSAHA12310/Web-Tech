<?php
session_start();

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

require_once(__DIR__ . "/../views/adduser.php");
?>
