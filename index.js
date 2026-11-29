let registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        let flag = true;

        let username = document.getElementById("username").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("pass").value;
        let confirmpass = document.getElementById("confirmpass").value;

        document.getElementById("usernameErr").innerHTML = "";
        document.getElementById("emailErr").innerHTML = "";
        document.getElementById("passErr").innerHTML = "";
        document.getElementById("confirmpassErr").innerHTML = "";

        if (username === "") {
            document.getElementById("usernameErr").innerHTML = "Username is required";
            flag = false;
        }

        if (email === "" || !email.includes("@")) {
            document.getElementById("emailErr").innerHTML = "Please enter a valid email";
            flag = false;
        }

        if (pass === "") {
            document.getElementById("passErr").innerHTML = "Password is required";
            flag = false;
        }
        else if (pass.length < 8) {
            document.getElementById("passErr").innerHTML = "Password must be at least 8 characters";
            flag = false;
        }

        if (confirmpass === "") {
            document.getElementById("confirmpassErr").innerHTML = "Please confirm your password";
            flag = false;
        }
        else if (confirmpass != pass) {
            document.getElementById("confirmpassErr").innerHTML = "Passwords do not match";
            flag = false;
        }

        if (flag == false) {
    event.preventDefault();
}
else {
    alert("Successfully Registered!");
}



})
registrationForm.addEventListener('reset',function(event){
       document.getElementById("usernameErr").innerHTML="";
       document.getElementById("emailErr").innerHTML="";
       document.getElementById("passErr").innerHTML="";
       document.getElementById("confirmpassErr").innerHTML="";
 
})}

let additemForm = document.getElementById("additemForm");

if (additemForm) {
    additemForm.addEventListener("submit", function(event) {
        let flag = true;

         let Pid = document.getElementById("Pid").value;
         let Pname = document.getElementById("Pname").value;
         let pcatagory = document.getElementById("pcatagory").value;
         let pquantity = document.getElementById("pquantity").value;
         let pstatus = document.getElementById("pstatus").value;
         let pprice = document.getElementById("pprice").value;

        document.getElementById("PidErr").innerHTML = "";
        document.getElementById("PnameErr").innerHTML = "";
        document.getElementById("pcataErr").innerHTML = "";
        document.getElementById("pquantityErr").innerHTML = "";
        document.getElementById("pstatusErr").innerHTML = "";
        document.getElementById("ppriceErr").innerHTML = "";

        if (Pid === "") {
            document.getElementById("PidErr").innerHTML = "Product ID is required";
            flag = false;
        }

        if (Pname === "") {
            document.getElementById("PnameErr").innerHTML = "Product name is required";
            flag = false;
        }

        if (pcatagory === "") {
            document.getElementById("pcataErr").innerHTML = "Product Catagory is required";
            flag = false;
        }

        if (pquantity === "") {
            document.getElementById("pquantityErr").innerHTML = "Product Quantity is required";
            flag = false;
        }

        if (pstatus === "") {
            document.getElementById("pstatusErr").innerHTML = "Product Status is required";
            flag = false;
        }

         if (pprice === "") {
            document.getElementById("ppriceErr").innerHTML = "Product Price is required";
            flag = false;
        }

        if (flag == false) {
    event.preventDefault();
}
else {
    alert("Successfully Added!");
}



})
additemForm.addEventListener('reset',function(event){
       document.getElementById("PidErr").innerHTML="";
       document.getElementById("PnameErr").innerHTML="";
       document.getElementById("pcataErr").innerHTML="";
       document.getElementById("pquantityErr").innerHTML="";
       document.getElementById("pstatusErr").innerHTML="";
       document.getElementById("ppriceErr").innerHTML="";
 
})}

   
let invenDashForm= document.getElementById("invenDashForm");
if(invenDashForm){
 document.getElementById("addbtn").addEventListener('click',function(event){
    window.location.href="addProduct.html";
 })

 document.querySelectorAll(".ebutton").forEach(function(button){
    button.addEventListener('click',function(event){
        window.location.href="updateProduct.html";
    })
 })

   document.querySelectorAll(".dbutton").forEach(function(button){
     button.addEventListener('click',function(event){
        let ask = confirm("Are you sure you want to delete this Product?");
        if(ask == true){
            let row = button.closest("tr");
            row.remove();
        }
     })   
    })
 

}



let addSupplierForm = document.getElementById("addSupplierForm");

if (addSupplierForm) {
    addSupplierForm.addEventListener("submit", function(event) {
        let flag = true;

        let sid = document.getElementById("sid").value;
        let sname = document.getElementById("sname").value;
        let scname = document.getElementById("scname").value;
        let semail = document.getElementById("semail").value;
        let snum = document.getElementById("snum").value;
        let spcatagory = document.getElementById("spcatagory").value;

        document.getElementById("sidErr").innerHTML = "";
        document.getElementById("snameErr").innerHTML = "";
        document.getElementById("scnameErr").innerHTML = "";
        document.getElementById("semailErr").innerHTML = "";
        document.getElementById("snumErr").innerHTML = "";
        document.getElementById("spcataErr").innerHTML = "";

        if (sid === "") {
            document.getElementById("sidErr").innerHTML = "Supplier ID is required";
            flag = false;
        }

        if (sname === "") {
            document.getElementById("snameErr").innerHTML = "Supplier name is required";
            flag = false;
        }

        if (scname === "") {
            document.getElementById("scnameErr").innerHTML = "Supplier Company name is required";
            flag = false;
        }

        if (semail === "" || !semail.includes("@")) {
            document.getElementById("semailErr").innerHTML = "Please enter a valid email";
            flag = false;
        }

        if (snum === "") {
            document.getElementById("snumErr").innerHTML = "Supplier Contact Number is required";
            flag = false;
        }

        if (spcatagory === "") {
            document.getElementById("spcataErr").innerHTML = "Product Catagory is required";
            flag = false;
        }

        if (flag == false) {
    event.preventDefault();
}
else {
    alert("Successfully Added!");
}

})
addSupplierForm.addEventListener('reset',function(event){
       document.getElementById("sidErr").innerHTML="";
       document.getElementById("snameErr").innerHTML="";
       document.getElementById("scnameErr").innerHTML="";
       document.getElementById("semailErr").innerHTML="";
       document.getElementById("snumErr").innerHTML="";
       document.getElementById("spcataErr").innerHTML="";
 
})}


    let suppDashForm= document.getElementById("suppDashForm");
if(suppDashForm){
 document.getElementById("addbtn").addEventListener('click',function(event){
    window.location.href="addSupplier.html";
 })


 document.querySelectorAll(".ebutton").forEach(function(button){
    button.addEventListener('click',function(event){
        window.location.href="updateSupplier.html";
    })
 })}


let updateSupplierForm = document.getElementById("updateSupplierForm");

if (updateSupplierForm) {
    updateSupplierForm.addEventListener("submit", function(event) {
        let flag = true;

        let usname = document.getElementById("usname").value;
        let uscname = document.getElementById("uscname").value;
        let usemail = document.getElementById("usemail").value;
        let usnum = document.getElementById("usnum").value;
        let uscatagory = document.getElementById("uscatagory").value;

        document.getElementById("usnameErr").innerHTML = "";
        document.getElementById("uscnameErr").innerHTML = "";
        document.getElementById("usemailErr").innerHTML = "";
        document.getElementById("usnumErr").innerHTML = "";
        document.getElementById("uscataErr").innerHTML = "";

        if (usname === "") {
            document.getElementById("usnameErr").innerHTML = "Supplier name is required";
            flag = false;
        }

        if (uscname === "") {
            document.getElementById("uscnameErr").innerHTML = "Supplier Company name is required";
            flag = false;
        }

        if (usemail === "" || !usemail.includes("@")) {
            document.getElementById("usemailErr").innerHTML = "Please enter a valid email";
            flag = false;
        }

        if (usnum === "") {
            document.getElementById("usnumErr").innerHTML = "Supplier Contact Number is required";
            flag = false;
        }

        if (uscatagory === "") {
            document.getElementById("uscataErr").innerHTML = "Product Catagory is required";
            flag = false;
        }

        if (flag == false) {
    event.preventDefault();
}
else {
    alert("Successfully Updated!");
}

})
updateSupplierForm.addEventListener('reset',function(event){
       document.getElementById("usnameErr").innerHTML="";
       document.getElementById("uscnameErr").innerHTML="";
       document.getElementById("usemailErr").innerHTML="";
       document.getElementById("usnumErr").innerHTML="";
       document.getElementById("uscataErr").innerHTML="";
 
})}


let updateProductForm = document.getElementById("updateProductForm");

if (updateProductForm) {
    updateProductForm.addEventListener("submit", function(event) {
        let flag = true;

         let uPname = document.getElementById("uPname").value;
         let upcatagory = document.getElementById("upcatagory").value;
         let uPquantity = document.getElementById("uPquantity").value;
         let upstatus = document.getElementById("upstatus").value;
         let uprice = document.getElementById("uprice").value;

        document.getElementById("uPnameErr").innerHTML = "";
        document.getElementById("upcataErr").innerHTML = "";
        document.getElementById("uPquantityErr").innerHTML = "";
        document.getElementById("upstatusErr").innerHTML = "";
        document.getElementById("upriceErr").innerHTML = "";


        if (uPname === "") {
            document.getElementById("uPnameErr").innerHTML = "Product name is required";
            flag = false;
        }

        if (upcatagory === "") {
            document.getElementById("upcataErr").innerHTML = "Product Catagory is required";
            flag = false;
        }

        if (uPquantity === "") {
            document.getElementById("uPquantityErr").innerHTML = "Product Quantity is required";
            flag = false;
        }

        if (upstatus === "") {
            document.getElementById("upstatusErr").innerHTML = "Product Status is required";
            flag = false;
        }

         if (uprice === "") {
            document.getElementById("upriceErr").innerHTML = "Product Price is required";
            flag = false;
        }

        if (flag == false) {
    event.preventDefault();
}
else {
    alert("Successfully Added!");
}



})
updateProductForm.addEventListener('reset',function(event){
       document.getElementById("uPnameErr").innerHTML="";
       document.getElementById("upcataErr").innerHTML="";
       document.getElementById("uPquantityErr").innerHTML="";
       document.getElementById("upstatusErr").innerHTML="";
       document.getElementById("upriceErr").innerHTML="";
 
})}


