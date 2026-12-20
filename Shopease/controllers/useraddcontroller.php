
<?php

session_start();
$_SESSION['roleErrMsg'] = "";
$_SESSION['usernameErrMsg'] = "";
$_SESSION['emailErrMsg'] = "";
$_SESSION['passwordErrMsg'] = "";
$_SESSION['npasswordErrMsg'] = "";

require_once(__DIR__ . "/../models/User.php");

if ($_SERVER['REQUEST_METHOD'] === "POST") {

    $role = $_POST['role'] ?? "";
    $username = trim($_POST['username'] ?? "");
    $email = trim($_POST['email'] ?? "");
    $password = $_POST['pass'] ?? "";
    $npassword = $_POST['npass'] ?? "";

    if (empty($role)) {
        $_SESSION['roleErrMsg'] = "Please select a role";
    }

    if (empty($username)) {
        $_SESSION['usernameErrMsg'] = "Please enter username";
    }

    if (empty($email)) {
        $_SESSION['emailErrMsg'] = "Please enter email";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION['emailErrMsg'] = "Please enter a valid email";
    }

    if (empty($password)) {
        $_SESSION['passwordErrMsg'] = "Please enter password";
    }

    if (empty($npassword)) {
        $_SESSION['npasswordErrMsg'] = "Please confirm your password";
    } elseif ($password !== $npassword) {
        $_SESSION['npasswordErrMsg'] = "Passwords do not match";
    }

    if (
        !empty($_SESSION['roleErrMsg']) ||
        !empty($_SESSION['usernameErrMsg']) ||
        !empty($_SESSION['emailErrMsg']) ||
        !empty($_SESSION['passwordErrMsg']) ||
        !empty($_SESSION['npasswordErrMsg'])
    ) {

        header("Location: useraddindexcontroller.php");
        exit();

    } else {

        if (addUser($username, $email, $password, $role)) {
            header("Location: userlistcontroller.php");
            exit();
        } 
    }

} else {

    header("Location: useraddindexcontroller.php");
    exit();

}

?>
