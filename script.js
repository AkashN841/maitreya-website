// dropdown

const servicesBtn = document.querySelector(".services-btn");
const dropdown = document.querySelector(".dropdown");

servicesBtn.addEventListener("click",()=>{
dropdown.style.display =
dropdown.style.display === "block" ? "none" : "block";
});


// blog carousel

const carousel = document.querySelector(".carousel");

document.querySelector(".next").onclick = ()=>{
carousel.scrollLeft += 200;
};

document.querySelector(".prev").onclick = ()=>{
carousel.scrollLeft -= 200;
};


// selectable services

const options = document.querySelectorAll(".option");

options.forEach(opt=>{
opt.addEventListener("click",()=>{
opt.classList.toggle("active");
});
});