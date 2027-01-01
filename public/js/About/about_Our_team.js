/** Our Team Swiper */
document.querySelectorAll('.team_member_expertise_infinite_scroller_section').forEach((section) => {

    const copies = Array.from(section.children).filter((child) =>
        child.classList.contains('team_member_expertise_inner_infinite_scroller')
    );

    if (copies.length < 2) {
        throw new Error('Each team expertise scroller needs at least two list copies.');
    }

    const track = document.createElement('div');
    track.className = 'team_member_expertise_scroller_track';

    const firstCopy = copies[1].cloneNode(true);
    const secondCopy = firstCopy.cloneNode(true);
    secondCopy.setAttribute('aria-hidden', 'true');

    track.append(firstCopy, secondCopy);
    section.replaceChildren(track);

});

const ourTeamSwiper = new Swiper('.about_us_our_team_member_swiper_section', {

    slidesPerView: 1.1,
    speed: 3000,
    autoplay: true,
    spaceBetween: 10,
    loop: true,
    autoplay: {

        delay: 2000,
        pauseOnMouseEnter: true,

    },
    breakpoints: {

        640: {
            
            slidesPerView: 1.5,
            spaceBetween: 10

        },
        1024: {
            
            slidesPerView: 2.5,
            spaceBetween: 10

        }

    }

});