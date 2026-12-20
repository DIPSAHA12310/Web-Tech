<?php
session_start();

require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $id = $_POST['id'];

    if (deleteUser($id)) {
        header("Location: userlistcontroller.php");
        exit();
    }
}
?>