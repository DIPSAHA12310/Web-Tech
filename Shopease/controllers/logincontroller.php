<?php

require_once(__DIR__ . "/../models/User.php");

session_start();

$_SESSION['roleErrMsg'] = "";
$_SESSION['usernameErrMsg'] = "";
$_SESSION['passwordErrMsg'] = "";
$_SESSION['globalErrMsg'] = "";

if ($_SERVER['REQUEST_METHOD'] === "POST") {
    unset($_SESSION['username']);
    unset($_SESSION['role']);
    $role = $_POST['role'] ?? "";
    $username = trim($_POST['username'] ?? "");
    $password = $_POST['pass'] ?? "";

 
    if (empty($role)) {
        $_SESSION['roleErrMsg'] = "Please select a role";
    }

    if (empty($username)) {
        $_SESSION['usernameErrMsg'] = "Please enter your username";
    }

    if (empty($password)) {
        $_SESSION['passwordErrMsg'] = "Please enter your password";
    }

   
    if (
        !empty($_SESSION['roleErrMsg']) ||
        !empty($_SESSION['usernameErrMsg']) ||
        !empty($_SESSION['passwordErrMsg'])
    ) {

        header("Location: loginindexcontroller.php");
        exit();

    } else {

    
        $isValidUser = credentialsMatch($username, $password, $role);

        if ($isValidUser) {

            $_SESSION['username'] = $username;
            $_SESSION['role'] = $role;

                if (isset($_POST['remember'])) {
                setcookie("remember_username", $username, time() + (86400 * 30), "/");
                 }
                  else {
                 setcookie("remember_username", "", time() - 3600, "/");
                }

            header("Location: dashboardindexcontroller.php");
            exit();

        } else {

            $_SESSION['globalErrMsg'] = "Username or password does not match";

            header("Location: loginindexcontroller.php");
            exit();
        }
    }

} else {

    $_SESSION['globalErrMsg'] = "Something went wrong";

    header("Location: loginindexcontroller.php");
    exit();
}

?>