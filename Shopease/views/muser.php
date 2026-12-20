<!DOCTYPE html>
<html>
    <head>
        <title>Manage Users</title>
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
        <div id="muser">
        <h1>Manage Users</h1>
        <p style="display: inline-block;">Add User :</p>
            <button class="mbutton" type="button" id="addbutton">+ Add User</button>

            <table border="1" id="utable">
                <tr>
                    <th>Id</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
              
              <?php foreach ($allusers as $user) { ?>

                <tr>

                    <td><?php echo htmlspecialchars($user['id']); ?> </td>
                    <td><?php echo htmlspecialchars($user['username']); ?> </td>
                    <td><?php echo htmlspecialchars($user['role']); ?></td>
                    
                    <td>
                    <div style="display: flex;">
                    <form action="../controllers/usereditindexcontroller.php" style="margin: 0;" method="POST">
                    <input type="hidden" name="id" value="<?php echo $user['id']; ?>"> 
                    <button class="mbutton ebutton" type="submit">Edit </button> </form>
                    
                    <form  action="../controllers/userdeletecontroller.php" style="margin: 0;" method="POST"
                     onsubmit="return confirm('Are you sure you want to delete this user?');">
                    <input type="hidden" name="id" value="<?php echo $user['id']; ?>">
                    <button class="mbutton1 dbutton" type="submit">Delete </button>
                    </form>
                    </div>
                    </td>
                    </tr>

                    <?php } ?>
            </table>
       </div>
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