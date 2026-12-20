<?php

session_start();

require_once(__DIR__ . "/../models/Announcement.php");

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'Admin') {
    header("Location: loginindexcontroller.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $title = trim($_POST['anntitle']);
    $type = $_POST['anntype'];
    $message = trim($_POST['annmessage']);
    $publish_date = $_POST['date'];

    if (empty($title) || empty($type) || empty($message) || empty($publish_date)) {
        die("All fields are required.");
    }

    if (addAnnouncement($title, $type, $message, $publish_date)) {
    header("Location: dashboardindexcontroller.php");
    exit();
} 
}

?>