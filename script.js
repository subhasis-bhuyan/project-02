// SIGNUP

const signupForm = document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();
let confirm = document.getElementById("confirmPassword").value.trim();

let valid = true;

document.getElementById("nameError").innerText="";
document.getElementById("emailError").innerText="";
document.getElementById("passwordError").innerText="";
document.getElementById("confirmError").innerText="";

if(name.length < 3){
document.getElementById("nameError").innerText="Name must be at least 3 characters";
valid=false;
}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
document.getElementById("emailError").innerText="Enter valid email";
valid=false;
}

if(password.length < 6){
document.getElementById("passwordError").innerText="Password must be at least 6 characters";
valid=false;
}

if(password !== confirm){
document.getElementById("confirmError").innerText="Passwords do not match";
valid=false;
}

if(valid){

let user = {
name:name,
email:email,
password:password
};

localStorage.setItem("user", JSON.stringify(user));

alert("Signup successful!");

window.location.href="login.html";

}

});

}


// LOGIN

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", function(e){

e.preventDefault();

let email = document.getElementById("loginEmail").value.trim();
let password = document.getElementById("loginPassword").value.trim();

let storedUser = JSON.parse(localStorage.getItem("user"));

let message = document.getElementById("loginMessage");

if(storedUser && email === storedUser.email && password === storedUser.password){

message.style.color="green";
message.innerText="Login Successful!";

}else{

message.style.color="red";
message.innerText="Invalid Email or Password";

}

});

}