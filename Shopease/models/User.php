
<?php

require_once(__DIR__ . "/Database.php");

function credentialsMatch($username, $password, $role) {

    $conn = getConnection();

    $sql = "SELECT password FROM users WHERE username = ? AND role = ?";

    $stmt = mysqli_prepare($conn, $sql);

    mysqli_stmt_bind_param($stmt, "ss", $username, $role);

    mysqli_stmt_execute($stmt);

    mysqli_stmt_store_result($stmt);

    if (mysqli_stmt_num_rows($stmt) === 1) {

        mysqli_stmt_bind_result($stmt, $storedPassword);

        mysqli_stmt_fetch($stmt);

        if ($password === $storedPassword) {

            mysqli_stmt_close($stmt);
            mysqli_close($conn);

            return true;
        }
    }

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return false;
}

function getusercount(){
    $conn =getConnection();

    $sql = "SELECT COUNT(*) AS total ,
    SUM(role = 'Admin') AS admins,
    SUM(role = 'User') AS users,
    SUM(role = 'Manager') + SUM(role = 'Inventory Manager') AS staff From users ";

    $result = mysqli_query($conn,$sql);
    $count = mysqli_fetch_assoc($result);
    mysqli_close($conn);

    return $count;
}

function getallusers() {

    $conn = getConnection();

    $sql = "SELECT id, username, role FROM users ORDER BY id ASC";

    $result = mysqli_query($conn, $sql);

    $users = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $users[] = $row;
    }

    mysqli_close($conn);

    return $users;
}

function addUser($username, $email, $password, $role) {
    $conn = getConnection();

    $sql = "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)";

    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, "ssss", $username, $email, $password, $role);

    $result = mysqli_stmt_execute($stmt);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return $result;
}

function deleteUser($id) {
    $conn = getConnection();

    $sql = "DELETE FROM users WHERE id = ?";
    $stmt = mysqli_prepare($conn, $sql);

    mysqli_stmt_bind_param($stmt, "i", $id);

    $result = mysqli_stmt_execute($stmt);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return $result;
}

function getUserById($id) {
    $conn = getConnection();

    $sql = "SELECT id, username, email, role FROM users WHERE id = ?";
    $stmt = mysqli_prepare($conn, $sql);

    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);

    $result = mysqli_stmt_get_result($stmt);
    $user = mysqli_fetch_assoc($result);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return $user;
}

function updateUser($id, $username, $email, $role) {
    $conn = getConnection();

    $sql = "UPDATE users SET username = ?, email = ?, role = ? WHERE id = ?";
    $stmt = mysqli_prepare($conn, $sql);

    mysqli_stmt_bind_param($stmt, "sssi", $username, $email, $role, $id);

    $result = mysqli_stmt_execute($stmt);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    return $result;
}
?>
