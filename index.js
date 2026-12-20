
let addForm = document.getElementById("addForm");
let btn = document.getElementsByClassName("btn");

let Product_Name = document.getElementById("Product_Name");
let Price = document.getElementById("Price");
let Product_Quantity = document.getElementById("Product_Quantity");
let totalBox = document.getElementById("totalBox");

let showName = document.getElementById("showName");
let showPrice = document.getElementById("showPrice");
let showQuantity = document.getElementById("showQuantity");
let showTotal = document.getElementById("showTotal");
const CheakoutForm = document.getElementById("CheakoutForm")
const PasswordForm = document.getElementById("PasswordForm")
const ContactForm = document.getElementById("ContactForm");
 
if (addForm) {

    for (let i = 0; i < 4; i++) {
        btn[i].addEventListener("click", function () {
            addForm.hidden = false;
        });
    }

    addForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!Product_Name.value || !Price.value || !Product_Quantity.value) {
            alert("Please Fill Out the Form");
            return;
        }
        
        addForm.addEventListener("input",function(e){
               e.preventDefault();
              
                if (Product_Quantity.value < 1) {
        Product_Quantity.value = 1;
    }


               else{
                Product_Quantity.value
               }

        })

       

        let total = Price.value * Product_Quantity.value;

        showName.innerHTML = Product_Name.value;
        showPrice.innerHTML = Price.value + " TK";
        showQuantity.innerHTML = Product_Quantity.value;
        showTotal.innerHTML = total + " TK";

        addForm.hidden = true;
        totalBox.hidden = false;
    });

    let removeBtn = document.getElementById("removeBtn");

    removeBtn.addEventListener("click", function () {
        totalBox.hidden = true;
    });
}


if(CheakoutForm){
    const FullName = document.getElementById("FullName")
const Address = document.getElementById("Address")
const Phone = document.getElementById("Phone")
const PlaceBTN =document.getElementById("PlaceBTN")
CheakoutForm.addEventListener("submit",function(event){
    event.preventDefault()
    if(!FullName.value || !Address.value ||! Phone.value){
        alert("Please Fill Out the Form")
    }
     else if (Phone.value.length !== 11) {
            alert("Please Enter Valid Phone Number");
        }
        // else if {
        //     alert("Checkout Successfully");
        // }
        PlaceBTN.addEventListener("click" ,function(){
    CheakoutForm.innerHTML="Order Successfull"
})
})

}


if(PasswordForm){
    const email = document.getElementById("email")
    const New_Password = document.getElementById("New_Password")
    const Confirm_Password = document.getElementById("Confirm_Password")
    PasswordForm.addEventListener("submit",function(event){
        event.preventDefault();
  if(!email.value||!New_Password.value||!Confirm_Password.value){
        alert("Please Fill Out the Form")
    }
     else if(New_Password.value!==Confirm_Password.value){
        alert("Password does not match")
    }
    else if(New_Password.value.length<4){
alert("Must Contain 4 letter")
    }
   
    else{
        alert("Password Changed Successfully")
    }
    })
  
}


if(ContactForm){
    const ContactName = document.getElementById("ContactName");
    const ContactEmail = document.getElementById("ContactEmail");
    const Subject = document.getElementById("Subject");
    const Message = document.getElementById("Message");

    ContactForm.addEventListener("submit",function(event){

        if(!ContactName.value || !ContactEmail.value || !Subject.value || !Message.value){
            event.preventDefault();
            alert("Please Fill Out the Form");
        }
        else if(ContactName.value.length < 3){
            event.preventDefault();
            alert("Name Must Contain 3 Characters");
        }
        else if(Message.value.length < 10){
            event.preventDefault();
            alert("Message Must Contain 10 Characters");
        }
        else{
            alert("Your Message Sent Successfully");
        }
    });
}