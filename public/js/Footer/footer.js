let siteLogo = document.querySelector('.site_logo_div span'); // Footer Logo Text
let footerBackImage = document.querySelector('.footer_image_section img'); // Footer Background Image 

/** Hover Anime */
function hoveAnime() {
    
    footerBackImage.style.transform = "scale(1.2)";
    footerBackImage.style.filter = "blur(5px) brightness(50%)";
    footerBackImage.style.transition = "all 0.8s ease"

}

/** Unhover Anime */
function unHoverAnime() {
    
    footerBackImage.style.transform = "scale(1)";
    footerBackImage.style.filter = "blur(0px) brightness(50%)";
    footerBackImage.style.transition = "all 0.8s ease";

}

/** Mouse Over */
siteLogo.addEventListener('mouseover', () => {

    hoveAnime();

});

/** Mouse Out */
siteLogo.addEventListener('mouseout', () => {

    unHoverAnime();

});