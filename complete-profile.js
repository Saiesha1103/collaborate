function saveProfile(event){

// stop form from refreshing page
if(event) event.preventDefault();

let users = JSON.parse(localStorage.getItem("users")) || [];
let loggedUser = localStorage.getItem("loggedUser");

// find logged user
let userIndex = users.findIndex(u => u.username === loggedUser);

if(userIndex === -1){
alert("User not found. Please login again.");
window.location.href = "login.html";
return;
}

// get text values
let occupation = document.getElementById("occupation").value;
let experience = document.getElementById("experience").value;
let bio = document.getElementById("bio").value;
let skills = document.getElementById("skills").value;

// save text
users[userIndex].occupation = occupation;
users[userIndex].experience = experience;
users[userIndex].bio = bio;
users[userIndex].skills = skills;

// get image file
let fileInput = document.getElementById("profilePic");
let file = fileInput.files[0];

// ---------- IF IMAGE UPLOADED ----------
if(file){

let reader = new FileReader();

reader.onload = function(e){

users[userIndex].profilePic = e.target.result; // SAVE IMAGE
users[userIndex].profileCompleted = true;

localStorage.setItem("users", JSON.stringify(users));

window.location.href = "dashboard.html";
};

reader.readAsDataURL(file);

}

// ---------- IF NO IMAGE ----------
else{

// keep old image if exists
if(!users[userIndex].profilePic){
users[userIndex].profilePic = "heroimg.jpg";
}

users[userIndex].profileCompleted = true;

localStorage.setItem("users", JSON.stringify(users));
window.location.href = "dashboard.html";
}

}