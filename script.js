console.log("Web AMPA cargada correctamente");


document.querySelectorAll('a[href^="#"]:not(.dropdown > a)').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
});

});

});


const activityButtons = document.querySelectorAll(".activity-toggle");

activityButtons.forEach(button => {

button.addEventListener("click", () => {

const content = button.nextElementSibling;

if(content.style.display === "block"){
content.style.display = "none";
}else{
content.style.display = "block";
}

});

});
const dropdownLink = document.querySelector(".dropdown > a");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropdownLink.addEventListener("click", function(e){
    e.preventDefault();
    dropdownMenu.classList.toggle("show");
});
document.addEventListener("click", function(e){

if(!e.target.closest(".dropdown")){
dropdownMenu.classList.remove("show");
}

});