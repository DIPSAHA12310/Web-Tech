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

        <form class="announcement" id="announce" action="../controllers/announcementaddcontroller.php" method="POST">
         <h1>Add Announcement</h1>
         <br>
         <label for="anntitle">Announcement Title</label>
         <br>
         <input type="text" id="anntitle" name="anntitle">
         <br>
         <span id="titleerror" class="error"> <?php echo $_SESSION['titleErrMsg'] ?? ""; ?></span>
         <br>
         <label for="anntype" >Announcement Type</label>
         <br>
         <select name="anntype" id="anntype">
            <option value="">Select Announcement Type</option>
            <option value="gn">General Notice</option>
            <option value="mn">Maintenance Notice</option>
            <option value="off">Offer Notice</option>
         </select>
         <br>
         <span id="typeerror" class="error"><?php echo $_SESSION['typeErrMsg'] ?? ""; ?></span>
         <br>
         <label for="annmessage">Announcement Message</label>
         <br>
         <textarea name="annmessage" id="annmessage"></textarea>
         <br>
         <span id="messageerror" class="error"> <?php echo $_SESSION['messageErrMsg'] ?? ""; ?></span>
         <br>
         <label for="date">Publish Date</label><br>
         <input type="date" id="date" name= "date"><br>
         <span id="dateerror" class="error">  <?php echo $_SESSION['dateErrMsg'] ?? ""; ?></span>
         <br>

         <button class="mbutton" type="submit">Publish</button>
         <button class="mbutton1" type="reset">Cancel</button>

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