
<?php

session_start();

$_SESSION['roleErrMsg'] = "";
$_SESSION['usernameErrMsg'] = "";
$_SESSION['emailErrMsg'] = "";
require_once(__DIR__ . "/../models/User.php");



if ($_SERVER['REQUEST_METHOD'] === "POST") {

    $id = $_POST['id'];
    $role = $_POST['role'] ?? "";
    $username = trim($_POST['username'] ?? "");
    $email = trim($_POST['email'] ?? "");

    if (empty($role)) {
        $_SESSION['roleErrMsg'] = "Please select a role";
    }

    if (empty($username)) {
        $_SESSION['usernameErrMsg'] = "Please enter your username";
    }

    if (empty($email)) {
        $_SESSION['emailErrMsg'] = "Please enter your email";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION['emailErrMsg'] = "Please enter a valid email";
    }

    if (
        !empty($_SESSION['roleErrMsg']) ||
        !empty($_SESSION['usernameErrMsg']) ||
        !empty($_SESSION['emailErrMsg'])
    ) {

        header("Location: usereditindexcontroller.php?id=" . $id);
        exit();

    } else {

        $isUpdated = updateUser($id, $username, $email, $role);

        if ($isUpdated) {
            header("Location: userlistcontroller.php");
            exit();
        } 
    }

} else {

    header("Location: userlistcontroller.php");
    exit();

}

?>
