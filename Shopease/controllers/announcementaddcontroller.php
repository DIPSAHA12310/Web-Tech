<?php

session_start();
$_SESSION['titleErrMsg'] = "";
$_SESSION['typeErrMsg'] = "";
$_SESSION['messageErrMsg'] = "";
$_SESSION['dateErrMsg'] = "";


require_once(__DIR__ . "/../models/Announcement.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $title = trim($_POST['anntitle'] ?? "");
    $type = $_POST['anntype'] ?? "";
    $message = trim($_POST['annmessage'] ?? "");
    $date = $_POST['date'] ?? "";

    if (empty($title)) {
        $_SESSION['titleErrMsg'] = "Please enter announcement title";
    }

    if (empty($type)) {
        $_SESSION['typeErrMsg'] = "Please select announcement type";
    }

    if (empty($message)) {
        $_SESSION['messageErrMsg'] = "Please enter announcement message";
    }

    if (empty($date)) {
        $_SESSION['dateErrMsg'] = "Please select publish date";
    }

    if (
        !empty($_SESSION['titleErrMsg']) ||
        !empty($_SESSION['typeErrMsg']) ||
        !empty($_SESSION['messageErrMsg']) ||
        !empty($_SESSION['dateErrMsg'])
    ) {

        header("Location: announcementcontroller.php");
        exit();

    } else {

        if (addAnnouncement($title, $type, $message, $date)) {
            header("Location: dashboardindexcontroller.php");
            exit();
        } 
    }

} else {

    header("Location: announcementcontroller.php");
    exit();

}

?>
