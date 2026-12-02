let swiper = new Swiper(".main_banner_section", {

    slidesPerView: 1,
    loop: true,
    speed: 2000,
    autoplay: {

        delay: 3000,
        pauseOnMouseEnter: true

    },
    navigation: {
        
        nextEl: ".next",
        prevEl: ".prev"

    }

});