<!DOCTYPE html>
<html>
    <head>
        <title>add user</title>
        <link rel="stylesheet" href="../views/style.css">
        <script src="../views/validation.js" defer></script>
    </head>

    <body>
         <header class="header2">
         <h2>ShopEase</h2>

         <nav>
            <a >Profile</a>
            <a href="../controllers/dashboardindexcontroller.php">Dashboard</a>
            <a href="../controllers/userlistcontroller.php">Manage Users</a>
            <a href="../controllers/logoutcontroller.php">Logout</a>
            <a href="../controllers/announcementcontroller.php">Announcement</a>
         </nav>

         </header>
              <h1 style="text-align: center; margin-top: 60px;">Add New User</h1>
        
               <form class="adduser" id="newuser" action="../controllers/useraddcontroller.php" method="POST">
                <h3>Enter the details to create a new user account</h3>
               <label for="role">Select Role:</label>
               <br>
               <select name="role" id="role">
                <option value="">Select Role</option>
                <option value="User">User</option>
                <option value="Manager">Manager</option>
                <option value="Inventory Manager">Inventory Manager</option>
               </select>
               <br>
               <span id="roleerror" class="error"><?php echo $_SESSION['roleErrMsg'] ?? ""; ?></span><br>
               <label for="username">Username </label> <br>
               <input type="text"  name="username" id="username">
               <br>
               <span id="usererror" class="error"><?php echo $_SESSION['usernameErrMsg'] ?? ""; ?></span>
               <br>

               <label for="email">Email Address </label> <br>
               <input type="email"  name="email" id="email">
               <br>
               <span id="emailerror" class="error"><?php echo $_SESSION['emailErrMsg'] ?? ""; ?></span>
               <br>

               <label for="pass">Password :</label> <br>
               <input type="password" placeholder="Create your password" name="pass" id="pass">
            
               <br>
               <span id="passerror" class="error"><?php echo $_SESSION['passwordErrMsg'] ?? ""; ?></span>
               <br>
                <label for="npass">Confirm Password :</label> <br>
                <input type="password" placeholder="Re-enter your password" name="npass" id="npass">
                 <br>
                <span id="npasserror" class="error"><?php echo $_SESSION['npasswordErrMsg'] ?? ""; ?></span>
                 
                <br>
                <button class="mbutton" type="submit" >Add user</button>
                <button class="mbutton1" type="reset">Cancel</button>

                        </form>

        </form>

          <footer class="Foot">
          <div>
          @ShopEase
         </div>
         <div>
          © 2026 ShopEase. Designed by (Mahmudul Hasan).
          </div>
        </footer>

    </body>
</html>