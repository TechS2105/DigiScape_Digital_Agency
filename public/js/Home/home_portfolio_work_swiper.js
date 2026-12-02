/** Portfolio Swiper Functionality */
const portfolioSwiper = new Swiper(".portfolio_swiper_section", {

    slidesPerView: 1,
    loop: true,
    spaceBetween: 5,
    speed: 2500,
    autoplay: {

        delay: 2500,
        pauseOnMouseEnter: true

    },
    navigation: {

        nextEl: '.next_arrow',
        prevEl: '.previous_arrow'

    }

});