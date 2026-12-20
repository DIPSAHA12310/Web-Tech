<?php

require_once(__DIR__ . "/Database.php");

function addAnnouncement($title, $type, $message, $publish_date) {

    $conn = getConnection();

    $sql = "INSERT INTO announcements (title, type, message, publish_date)
            VALUES (?, ?, ?, ?)";

    $stmt = mysqli_prepare($conn, $sql);

    mysqli_stmt_bind_param($stmt, "ssss", $title, $type, $message, $publish_date);

    $result = mysqli_stmt_execute($stmt);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return $result;
}

?>