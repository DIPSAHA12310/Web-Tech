<?php

session_start();

require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $id = $_POST['id'];
    $username = trim($_POST['username']);
    $email = trim($_POST['email']);
    $role = $_POST['role'];

    if (empty($username) || empty($email) || empty($role)) {
        die("All fields are required.");
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Invalid email address.");
    }

    if (updateUser($id, $username, $email, $role)) {
        header("Location: userlistcontroller.php");
        exit();
    }
}

?>