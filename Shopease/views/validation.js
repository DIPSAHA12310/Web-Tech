
//for login

const loginForm = document.getElementById("login");

if (loginForm) {

    loginForm.addEventListener('submit', function(event) {

        const role = event.target.elements.role.value;
        const username = event.target.elements.username.value;
        const password = event.target.elements.pass.value;

        document.getElementById("roleerror").innerHTML = "";
        document.getElementById("usererror").innerHTML = "";
        document.getElementById("passerror").innerHTML = "";

        let flag = true;

        if (role === "") {
            document.getElementById("roleerror").innerHTML =
                "Please select a role";
            flag = false;
        }

        if (username.trim() === "") {
            document.getElementById("usererror").innerHTML =
                "Please fill up the username";
            flag = false;
        }

        if (password === "") {
            document.getElementById("passerror").innerHTML =
                "Please fill up the password";
            flag = false;
        }

        if (flag === false) {
            event.preventDefault();
        }

    });

}


// for adduser

const adduser=document.getElementById("newuser");

if(adduser){

    adduser.addEventListener('submit',function(event){
    event.preventDefault();
    const role= event.target.elements.role.value;
    const username= event.target.elements.username.value;
    const email =event.target.elements.email.value;
    const password= event.target.elements.pass.value;
    const npassword= event.target.elements.npass.value;

    document.getElementById("roleerror").innerHTML="";
    document.getElementById("emailerror").innerHTML="";
    document.getElementById("usererror").innerHTML="";
    document.getElementById("passerror").innerHTML="";
    document.getElementById("npasserror").innerHTML="";

    let flag = true;

    if (role === ""){
         
        document.getElementById("roleerror").innerHTML="Please select a role";
        flag = false;
}

   if (email === ""){
         
        document.getElementById("emailerror").innerHTML="Please fill up the email";
        flag = false;
}

if (username === ""){
    document.getElementById("usererror").innerHTML="Please fill up the username";
    flag = false;
}


if (password === ""){
    document.getElementById("passerror").innerHTML="Please fill up the password";
    flag = false;
}


if (npassword === ""){
    document.getElementById("npasserror").innerHTML="Please fill up the password again";
    flag = false;
}
 else if (password !== npassword) {
            document.getElementById("npasserror").innerHTML = "Passwords do not match";
            flag = false;
        }



if(flag === true){
document.getElementById("newuser").submit();
alert("New user created Sucessfully")
}

}
)

       adduser.addEventListener('reset',function(event){
       document.getElementById("roleerror").innerHTML="";
       document.getElementById("emailerror").innerHTML="";
       document.getElementById("usererror").innerHTML=""; 
       document.getElementById("passerror").innerHTML="";
       document.getElementById("npasserror").innerHTML="";

    })
}



//for editing user info 

const edituser= document.getElementById("edituser");

if(edituser){
    
    edituser.addEventListener('submit',function(event){
    event.preventDefault();
    const role= event.target.elements.role.value;
    const username= event.target.elements.uname.value;
    const email =event.target.elements.nemail.value;

    document.getElementById("roleerror").innerHTML="";
    document.getElementById("emailerror").innerHTML="";
    document.getElementById("usererror").innerHTML="";

    let flag= true;

        if (role === ""){
         
        document.getElementById("roleerror").innerHTML="Please select a role";
        flag = false;
}

if (email === ""){
         
        document.getElementById("emailerror").innerHTML="Please fill up the email properly";
        flag = false;
}

if (username === ""){
    document.getElementById("usererror").innerHTML="Please fill up the username";
    flag = false;
}

if (flag=== true){
    document.getElementById("edituser").submit();
    alert("Info Updated");
}


    }
)
edituser.addEventListener('reset',function(event){
    document.getElementById("roleerror").innerHTML="";
    document.getElementById("emailerror").innerHTML="";
    document.getElementById("usererror").innerHTML=""; 
})

}


//for managing user

const muser= document.getElementById("muser");
if(muser){
 document.getElementById("addbutton").addEventListener('click',function(event){
    window.location.href="../controllers/useraddindexcontroller.php";
 })

 document.querySelectorAll(".ebutton").forEach(function(button){
    button.addEventListener('click',function(event){
        window.location.href="edituser.html";
    })
 })

   document.querySelectorAll(".dbutton").forEach(function(button){
     button.addEventListener('click',function(event){
        let ask = confirm("Are you sure you want to delete this user?");
        if(ask == true){
            let row = button.closest("tr");
            row.remove();
        }
     })   
    })
 

}

//announcement 

const announcement=document.getElementById("announce")

if(announcement){
    announcement.addEventListener('submit',function(event){
        event.preventDefault();
        const anntitle=document.getElementById("anntitle").value;
        const anntype=document.getElementById("anntype").value;
        const annmessage=document.getElementById("annmessage").value;
        const date=document.getElementById("date").value;
        
        document.getElementById("titleerror").innerHTML="";
        document.getElementById("typeerror").innerHTML="";
        document.getElementById("messageerror").innerHTML="";
        document.getElementById("dateerror").innerHTML="";

        let flag= true;

        if (anntitle === ""){
         
        document.getElementById("titleerror").innerHTML="Please fill up the title";
        flag = false;
        }

        if (anntype === ""){
         
        document.getElementById("typeerror").innerHTML="Please select the type of announcement";
        flag = false;
        }

        if (annmessage === ""){
         
        document.getElementById("messageerror").innerHTML="Please write the message";
        flag = false;
        }
        if (date === ""){
         
        document.getElementById("dateerror").innerHTML="Please select the date";
        flag = false;
        }

        if(flag===true){
            document.getElementById("announce").submit();
            alert("New announcement published")
        }


        
    })
    announcement.addEventListener('reset',function(event){
        document.getElementById("titleerror").innerHTML="";
        document.getElementById("typeerror").innerHTML="";
        document.getElementById("messageerror").innerHTML="";
        document.getElementById("dateerror").innerHTML="";
    })
}

