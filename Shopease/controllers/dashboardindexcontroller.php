<?php

session_start();
require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username'])) {
    header("Location: loginindexcontroller.php");
    exit();
}


$usercount = getusercount();
$allusers = getallusers();

require_once(__DIR__ . "/../views/admindashboard.php");


?>
