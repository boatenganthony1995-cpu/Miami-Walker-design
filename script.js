
// const hamburger = document.querySelector(".hamburger");
// const navLink = document.querySelector(".nav-links");

// hamburger.addEventListener("click", () =>{
//     hamburger.classList.toggle("active");
//     navLink.classList.toggle("active");
// });


// document.querySelectorAll(".nav-links").forEach((link) => {
//     link.addEventListener("click", () => {
//         hamburger.classList.remove("active");
//         navLink.classList.remove("active");
//     });
// });


const hamburger = document.querySelector(".hamburger");

const navLink = document.querySelector(".menu-links");


// OPEN AND CLOSE MOBILE MENU
hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");

    navLink.classList.toggle("active");

});


// CLOSE MENU WHEN A LINK IS CLICKED
document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");

        navLink.classList.remove("active");

    });

});