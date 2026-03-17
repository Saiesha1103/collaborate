const form = document.getElementById("signupForm");

let users = JSON.parse(localStorage.getItem("users")) || [];

form.addEventListener("submit",function(e){
e.preventDefault();

const username = document.getElementById("username").value.trim();
const password = document.getElementById("pass").value;
const confirm = document.getElementById("confirm").value;

if(users.some(u=>u.username===username)){
alert("Username already taken");
return;
}

if(password!==confirm){
alert("Passwords do not match");
return;
}

/* NEW STRUCTURE */
users.push({
username:username,
password:password,
profileCompleted:false,
occupation:"",
experience:"",
bio:"",
skills:"",
photo:""
});

localStorage.setItem("users", JSON.stringify(users));

/* auto login */
localStorage.setItem("loggedUser", username);

/* go to profile completion */
window.location.href="complete-profile.html";
});