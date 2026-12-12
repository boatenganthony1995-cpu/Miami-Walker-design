const menuBtn = document.querySelector(".menu-btn");
const menuLinks = document.querySelector(".menu-links");

menuBtn.addEventListener("click", () => {

    menuLinks.classList.toggle("active");

    if(menuLinks.classList.contains("active")){
        menuBtn.innerHTML = "✕";
    }else{
        menuBtn.innerHTML = "☰";
    }

});