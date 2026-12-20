<!DOCTYPE html>
<html>
    <head>
        <title>Admin Dashboard</title>
          <link rel="stylesheet" href="../views/style.css">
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

      <form>
           <h1 >Admin Dashboard</h1>
           <p >Welcome Admin</p>


         <div class="boxs">

            <div class="box">
                <h2><?php echo $usercount['total']; ?></h2>
                <h3 >Total Users</h3>
      
            </div>

            <div class="box">
                 <h2><?php echo $usercount['users'] ?? 0; ?></h2>
                <h3>Customers</h3>
            </div>

            <div class="box">
                <h2><?php echo $usercount['staff'] ?? 0; ?></h2>
                <h3>Staff Members</h3>
            </div>
         
            <h2>All Users</h2>
         <table border="1">
            <tr>
                <th>Id</th>
                <th>Username</th>
                <th>Role</th>
            </tr>
           
             <?php foreach ($allusers as $user) { ?>

            <tr>
                <td><?php echo htmlspecialchars($user['id']); ?></td>
                <td><?php echo htmlspecialchars($user['username']); ?></td>
                <td><?php echo htmlspecialchars($user['role']); ?></td>
            </tr>

        <?php } ?>

         </table>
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