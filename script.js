function openModal(id){
closeModal();
document.getElementById(id).style.display="flex";
}

function closeModal(){
document.querySelectorAll(".modal").forEach(m=>{
m.style.display="none";
});
}

window.onclick = e=>{
if(e.target.classList.contains("modal")){
closeModal();
}
};

/* SCROLL REVEAL ANIMATION */

const reveals=document.querySelectorAll(".reveal");

function revealOnScroll(){
reveals.forEach(el=>{
const top=el.getBoundingClientRect().top;
if(top < window.innerHeight - 100){
el.classList.add("active");
}
});
}

window.addEventListener("scroll", revealOnScroll);

/* trigger once on load */
revealOnScroll();


/* LOGIN REDIRECT */

document.addEventListener("DOMContentLoaded",()=>{

const loginBtn=document.querySelector(".blue");

if(loginBtn){
loginBtn.addEventListener("click",()=>{
window.location.href="dashboard.html";
});
}

});