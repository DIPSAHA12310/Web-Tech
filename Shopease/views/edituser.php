<!DOCTYPE html>
<html>
    <head>
     <link rel="stylesheet" href="../views/style.css">
     <script src="../views/validation.js" defer></script>
    </head>

    <body>
        <header class="header2">
        <h2>ShopEase</h2>

        <nav>
            <a>Profile</a>
            <a href="../controllers/dashboardindexcontroller.php">Dashboard</a>
            <a href="../controllers/userlistcontroller.php">Manage Users</a>
            <a href="../controllers/logoutcontroller.php">Logout</a>
            <a href="../controllers/announcementcontroller.php">Announcement</a>
        </nav>
        </header>
         <form class="edituser" id ="edituser"  action="../controllers/usereditcontroller.php" method="POST">
          <input type="hidden" name="id" id="userid" value="<?php echo htmlspecialchars($user['id']); ?>">
        <h1>Edit User</h1>
          <label for="role">Role</label>
         <select name="role" id="role">
                <option value="">Select Role</option>
                <option value="User">User</option>
                <option value="Manager">Manager</option>
                <option value="Inventory Manager">Inventory Manager</option>
               </select>
               <br>
               <span id="roleerror" class="error"></span>
               <span class="error"><?php echo $_SESSION['roleErrMsg'] ?? ""; ?></span>
               <br>
          
         <label for="uname">Username</label>
         <input type="text" id="uname"  name="username" value="<?php echo htmlspecialchars($user['username']); ?>">
         <br>
           <span id="usererror" class="error"></span>
           <span class="error"><?php echo $_SESSION['usernameErrMsg'] ?? ""; ?></span>
         <br>

         <label for="nemail">Email</label>
          <input type="email" id="nemail"  name="email" value="<?php echo htmlspecialchars($user['email'] ?? ''); ?>">
          <br>
          <span id="emailerror" class="error"></span>
          <span class="error"><?php echo $_SESSION['emailErrMsg'] ?? ""; ?></span>
          <br>

          <div class="buttoncon">
          <button class="mbutton" type="submit">Update</button>
          <button class="mbutton1" type="reset">Reset</button>
        </div>    

        </form>
        <footer class="Foot">
         <div>
         @ShopEase
         </div>
         <div>
         © 2026 ShopEase.Designed by (Mahmudul Hasan).
         </div>
         </footer>

    </body>
</html>