const msg1 = document.querySelector("#msg1");
const msg2 = document.querySelector("#msg2");
const msg3 = document.querySelector('#msg3');

msg1.innerHTML = "Make sure email is more than 3 characters and has @ and a .";
msg2.innerHTML = "Make sure password is more than 8 characters.";

const email = document.getElementById("email");
const password = document.getElementById("pass");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let flag1=false;
// Live validation for email
email.addEventListener("input", () => {
    if(email.value.length > 3 && emailRegex.test(email.value)){
        msg1.style.display = "none";
        flag1=true;
    } else {
        msg1.style.display = "block";
        flag1=false;
    }
    showMessage();
})

let flag2=false;
password.addEventListener("input", () => {
  // validate email live
  if(password.value.length>=8){
    msg2.style.display="none";
    flag2=true;
  }
  else{
     msg2.style.display = "block";
     flag2=false;
  }
  showMessage()
});
function showMessage() {
    if(flag1 && flag2){
        msg3.innerHTML = "All good to go!!";
    } else {
        msg3.innerHTML = "";
    }
}

function submitDetails(){
    let isConfirm = confirm("Are you sure want to submit Details?")
    if(isConfirm){
        alert("Signup Suceess");
    }
}