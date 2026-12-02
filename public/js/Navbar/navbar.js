let closeMenu = document.querySelector('.mobile_nav_close_icon'); // Mobile Menu Close Button
let navMenu = document.querySelector(".mobile_nav_menu"); // Mobile Nav Menu
let headerNavIcon = document.querySelector(".inner_nav_box"); // Navbar Icon
let mainNavMenuBox = document.querySelector(".inner_nav_menus_box"); // Main Nav Box
let navIconSpan = document.querySelectorAll(".inner_nav_box span"); // Span Bar
let menuTitles = document.querySelectorAll(".inner_nav_menus_box nav ul li"); // Menu Titles

navMenu.style.transform = "translateX(-800px) rotate(100deg)";
navMenu.style.opacity = "0";
mainNavMenuBox.classList.add("toggle_desktop_nav");

menuTitles.forEach((title, idx) => { 

    title.style.transform = `translateY(200px)`;
    title.style.opacity = "0";
    title.style.transition = `all 1s ease 0.${idx}s`;

});

/** Open Button For Mobile Nav */
headerNavIcon.addEventListener('click', () => {

    navMenu.style.transform = "translateX(0px) rotate(0deg)";
    navMenu.style.opacity = "1";
    navMenu.style.transition = "all 2s ease";

});

/** Close Button For Mobile Nav */
closeMenu.addEventListener('click', () => {

    navMenu.style.transform = "translateX(-800px) rotate(100deg)";
    navMenu.style.opacity = "0";
    navMenu.style.transition = "all 2s ease 0.2s";

});

/** Open Nav For Desktop */
headerNavIcon.addEventListener('click', () => {

    mainNavMenuBox.classList.toggle("toggle_desktop_nav");

});

/** Animate Nav Icon  */
headerNavIcon.addEventListener("click", () => {

    if (window.innerWidth > 480) {
        
        navIconSpan[0].classList.toggle("first_span");
        navIconSpan[1].classList.toggle("second_span");
        navIconSpan[2].classList.toggle("third_span");

    }
    
});

/** Animate Menu Titles */
let openMenu = false;

function animateMenuTitles(visible) {
    
    menuTitles.forEach((title, idx) => {

        title.style.transform = visible ? "translateX(0px)" : 'translateX(300px)';
        title.style.opacity = visible ? "1" : '0';
        title.style.transition = `all 1s ease 0.${idx}s`;

    });

}

headerNavIcon.addEventListener('click', () => {

    openMenu = !openMenu;
    animateMenuTitles(openMenu);

})