
<?php
session_start();

require_once(__DIR__ . "/../models/User.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $username = trim($_POST['username']);
    $email = trim($_POST['email']);
    $password = $_POST['pass'];
    $npassword = $_POST['npass'];
    $role = $_POST['role'];

    $error = "";

if (empty($username) || empty($email) || empty($password) || empty($npassword) || empty($role)) {
    die("All fields are required.");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("Invalid email address.");
}

if ($password !== $npassword) {
    die("Passwords do not match.");
}

if (addUser($username, $email, $password, $role)) {
    header("Location: userlistcontroller.php");
    exit();
} 
}
?>
