const menuBtn = document.querySelector(".menu-outline");
const navLinks = document.querySelector(".links");

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('rotate');
    navLinks.classList.toggle('show');
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('show');
        menuBtn.classList.remove('rotate');
    }
});