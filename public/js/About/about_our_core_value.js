/** Core Values Image Effects */
const cardBox = document.querySelectorAll(
    ".our_core_values_card_section .our_core_values_card_box_details .card_info1, .our_core_values_card_section .our_core_values_card_box_details .card_info2"
);

const cardImage = document.querySelectorAll('.our_core_values_card_section .our_core_values_card_inner_image_box img');

function activateImage(activeIndex) {

    cardImage.forEach((image, idx) => {

        const isActive = idx === activeIndex;
        image.style.transform = isActive ? "scale(1)" : "scale(0)";
        image.style.opacity = isActive ? "1" : "0";
        image.style.filter = isActive ? "blur(0px)" : "blur(20px)";

    });

}

activateImage(0);

cardBox.forEach((card, idx) => {

    card.addEventListener('mouseenter', () => {

        if (cardImage[idx]) activateImage(idx);

    });

    card.addEventListener('mouseleave', () => {

        activateImage(0);
        
    });
});