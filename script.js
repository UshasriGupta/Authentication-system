function register() {

let username =
document.getElementById("username").value;

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let user = {
username,
email,
password
};

localStorage.setItem("user",
JSON.stringify(user));

alert("Registration Successful!");

window.location.href = "login.html";
}

function login() {

let username =
document.getElementById("loginUser").value;

let password =
document.getElementById("loginPass").value;

let storedUser =
JSON.parse(localStorage.getItem("user"));

if(
storedUser.username === username &&
storedUser.password === password
){
alert("Login Successful!");
window.location.href="dashboard.html";
}
else{
alert("Invalid Credentials");
}
}

function logout(){

alert("Logged Out");

window.location.href="login.html";
}