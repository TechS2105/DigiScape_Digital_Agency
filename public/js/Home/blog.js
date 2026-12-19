/** Blog Swiper */
let blogSwiper = new Swiper('.blog_swiper', {

    slidesPerView: 1,
    spaceBetween: 10,
    speed: 1000,
    loop: true,
    autoplay: {
        delay: 3000,
        pauseOnMouseEnter: true
    },
    navigation:{

        nextEl: ".next",
        prevEl: ".previous"

    },
    pagination:{

        el: ".swiper-paggination",
        dynamicBullets: true,
        clickable: true

    },
    breakpoints: {
        768: {
            slidesPerView: 2
        },
        1200: {
            slidesPerView: 3
        }
    }
});