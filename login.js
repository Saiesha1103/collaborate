const form = document.getElementById("loginForm");
const error = document.getElementById("errorMsg");

form.addEventListener("submit", function(e){
e.preventDefault();

const username = document.getElementById("user").value.trim();
const password = document.getElementById("pass").value;

/* get users from storage */
const users = JSON.parse(localStorage.getItem("users")) || [];

/* find user */
const foundUser = users.find(u => u.username === username);

/* user not found */
if(!foundUser){
error.style.display="block";
error.textContent="Account not found. Please create account first.";
return;
}

/* wrong password */
if(foundUser.password !== password){
error.style.display="block";
error.textContent="Incorrect password.";
return;
}

/* SUCCESS LOGIN */
localStorage.setItem("loggedUser", username);

/* check profile completion */
if(!foundUser.profileCompleted){
window.location.href="complete-profile.html";
}else{
window.location.href="dashboard.html";
}

});