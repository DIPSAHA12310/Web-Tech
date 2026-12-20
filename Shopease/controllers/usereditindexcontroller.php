<?php

session_start();

require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

$id = $_POST['id'];

$user = getUserById($id);

if (!$user) {
    die("User not found.");
}

require_once(__DIR__ . "/../views/edituser.php");

?>