<?php

/*mysql_connect("localhost", "futurpqw_desifin", "")or die("cannot connect"); 
mysql_select_db("sri")or die("cannot select DB");

mysql_connect("localhost", "futurpqw_sri", "sri@123$")or die("cannot connect"); 
mysql_select_db("futurpqw_sri")or die("cannot select DB");
mysql_connect("localhost", "fpt_sri", "sri@123$")or die("cannot connect"); 
mysql_select_db("fpt_sri")or die("cannot select DB");*/
$servername = "localhost";
$username = "uponlcln_realestate_user";
$password = "Uponly@20252024";
$dbname = "uponlcln_realestate_UAT";


date_default_timezone_set('Asia/Kolkata');

// Create connection
$conn = mysqli_connect($servername, $username, $password, $dbname);
// Check connection
if (!$conn) {
  die("Connection failed: " . mysqli_connect_error());
}
//mysql_connect("localhost", "futurpqw_trans", "transport@123$")or die("cannot connect"); 
//mysql_select_db("futurpqw_transport")or die("cannot select DB");
?>
<?php
// session_start();
// if(!isset($_SESSION['adminusername']))
// {
// // echo "unset";
// }
// else
// {
// // echo "set";
// }
?>