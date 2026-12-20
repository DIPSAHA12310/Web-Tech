<?php

session_start();

require_once(__DIR__ . "/../models/Announcement.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

require_once(__DIR__ . "/../views/announce.php");

?>