let scrollToTopButton = document.querySelector('.back_to_top_main_section');

/** Window Scroll Event */
window.addEventListener('scroll', () => {

    if (window.scrollY > 800) {
        
        scrollToTopButton.style.transform = "scale(1)"

    } else {
        
        scrollToTopButton.style.transform = "scale(0)"

    }

});

/** Button Click Event */
scrollToTopButton.addEventListener('click', () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    })

});