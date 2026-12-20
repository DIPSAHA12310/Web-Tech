<?php

session_start();

require_once(__DIR__ . "/../views/Login.php");

$_SESSION['roleErrMsg'] = "";
$_SESSION['usernameErrMsg'] = "";
$_SESSION['passwordErrMsg'] = "";
$_SESSION['globalErrMsg'] = "";

?>