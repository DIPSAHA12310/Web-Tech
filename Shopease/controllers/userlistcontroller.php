<?php

session_start();

require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

$allusers = getallusers();

require_once(__DIR__ . "/../views/muser.php");

?>