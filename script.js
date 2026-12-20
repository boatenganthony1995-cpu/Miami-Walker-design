

const menuBtn = document.getElementById('menuBtn');
const menuLinks = document.querySelector('.menu-links');

menuBtn.addEventListener('click', () => {

    menuLinks.classList.toggle('active');

    if(menuLinks.classList.contains('active')){
        menuBtn.innerHTML = '✕';
    } else {
        menuBtn.innerHTML = '☰';
    }

});