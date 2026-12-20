<!DOCTYPE html>
<head>
    <title>ShopEase</title>
    <link rel="stylesheet" href="../views/style.css">
    <script src="../views/validation.js" defer></script>
</head>
<body>
      <header class="header1">
           <h1>ShopEase</h1>
      </header>
    
        
    <form id="login"  class="abc" method = "Post" action ="../controllers/logincontroller.php" >
     
               <label for="role">Select Role:</label>
               <br>
               <select name="role" id="role">
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
                <option value="Manager">Manager</option>
                <option value="Inventory Manager">Inventory Manager</option>
               </select>
               <br>
                 <span id="roleerror" class="error"></span>
                 <br><br>

                   <span class="error">
                  <?php echo $_SESSION['roleErrMsg'] ?? ""; ?></span>
                  

               <label for="username">Username :</label> <br>
               <input type="text" name="username" id="username" value="<?php echo $_COOKIE['remember_username'] ?? ''; ?>">
               <br>
               <input type="checkbox" name="remember" id="remember" value="yes">
               <label>Remember my username </label>
               <br>
               <span id="usererror" class="error"></span>
               <br>
               <span id="usererror" class="error"><?php echo $_SESSION['usernameErrMsg'] ?? "";?>
               </span>


               <label for="pass">Password :</label> <br>
               <input type="password" name="pass" id="pass">
               <br>
               <span id="passerror" class="error"></span>
               <br>
                <span class="error">
               <?php echo $_SESSION['passwordErrMsg'] ?? "";?>
               </span>

               <button type="button">Forgot password?</button>
                   
               <br><br>

               <button type="submit" class="mbutton">Log in</button>
               <br>
              <p >Don't have an account?</p><a href="registration.html"> 
                <p style="color: blue;">Register Now</p>  </a>

                <p class="error">
               <?php echo $_SESSION['globalErrMsg'] ?? ""; ?>
              </p>
              
              <footer class="Foot">
              Designed by (Mahmudul Hasan).
              </footer>

</form>
    
</body>