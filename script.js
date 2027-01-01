
const hamburger = document.querySelector(".hamburger");
const navLink = document.querySelector(".menu-links");

hamburger.addEventListener("click", () =>{
    hamburger.classList.toggle("active");
    navLink.classList.toggle("active");
});


document.querySelectorAll(".nav-links").forEach((link) => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLink.classList.remove("active");
    });
});


