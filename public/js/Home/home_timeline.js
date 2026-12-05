/** Timeline Section */
let timelineSection = document.querySelector('.timeline_section');

/** Timeline Section Background Image  */
let timelineSectionBackgroundImage = document.querySelectorAll(".timeline_section .timeline_background_image_section img");

/** First  */
let firstTimelineBox = document.querySelector(".first_timeline_box"); // First Timeline Box
let firstTimelineDetailsContentBox = document.querySelector(".first_timeline_box_details"); // First Timeline Details Content Box
let firstTimelineImage = document.querySelector(".first_timeline_image_section img"); // First Timeline Image Box 
let firstTimelineImageOverlay = document.querySelector(".first_timeline_box_details .first_timeline_image_overlay"); // First Timeline Image Overlay
let firstTimelineTitle = document.querySelector(".first_timeline_box_details .first_timeline_content_section .first_timeline_inner_content_section h3"); // First Tiemline Box Title
let firstTimelineOtherContentBox = document.querySelector('.first_timeline_other_content_box'); // First Timeline Other Content box

/** Second */
let secondTimelineBox = document.querySelector(".second_timeline_box"); // First Timeline Box 
let secondTimelineDetailsContentBox = document.querySelector(".second_timeline_box_details"); // First Timeline Details Content Box
let secondTimelineImage = document.querySelector(".second_timeline_image_section img"); // First Timeline Image Box 
let secondTimelineImageOverlay = document.querySelector(".second_timeline_box_details .second_timeline_image_overlay"); // First Timeline Image Overlay
let secondTimelineTitle = document.querySelector(".second_timeline_box_details .second_timeline_content_section .second_timeline_inner_content_section h3"); // First Tiemline Box Title
let secondTimelineOtherContentBox = document.querySelector('.second_timeline_other_content_box'); // First Timeline Other Content box

/** Third */
let thirdTimelineBox = document.querySelector(".third_timeline_box"); // First Timeline Box 
let thirdTimelineDetailsContentBox = document.querySelector(".third_timeline_box_details"); // First Timeline Details Content Box
let thirdTimelineImage = document.querySelector(".third_timeline_image_section img"); // First Timeline Image Box 
let thirdTimelineImageOverlay = document.querySelector(".third_timeline_box_details .third_timeline_image_overlay"); // First Timeline Image Overlay
let thirdTimelineTitle = document.querySelector(".third_timeline_box_details .third_timeline_content_section .third_timeline_inner_content_section h3"); // First Tiemline Box Title
let thirdTimelineOtherContentBox = document.querySelector('.third_timeline_other_content_box'); // First Timeline Other Content box

/** Fourth */
let fourthTimelineBox = document.querySelector(".fourth_timeline_box"); // First Timeline Box 
let fourthTimelineDetailsContentBox = document.querySelector(".fourth_timeline_box_details"); // First Timeline Details Content Box
let fourthTimelineImage = document.querySelector(".fourth_timeline_image_section img"); // First Timeline Image Box 
let fourthTimelineImageOverlay = document.querySelector(".fourth_timeline_box_details .fourth_timeline_image_overlay"); // First Timeline Image Overlay
let fourthTimelineTitle = document.querySelector(".fourth_timeline_box_details .fourth_timeline_content_section .fourth_timeline_inner_content_section h3"); // First Tiemline Box Title
let fourthTimelineOtherContentBox = document.querySelector('.fourth_timeline_other_content_box'); // First Timeline Other Content box

/** Fifth */
let fifthTimelineBox = document.querySelector(".fifth_timeline_box"); // First Timeline Box 
let fifthTimelineDetailsContentBox = document.querySelector(".fifth_timeline_box_details"); // First Timeline Details Content Box
let fifthTimelineImage = document.querySelector(".fifth_timeline_image_section img"); // First Timeline Image Box 
let fifthTimelineImageOverlay = document.querySelector(".fifth_timeline_box_details .fifth_timeline_image_overlay"); // First Timeline Image Overlay
let fifthTimelineTitle = document.querySelector(".fifth_timeline_box_details .fifth_timeline_content_section .fifth_timeline_inner_content_section h3"); // First Tiemline Box Title
let fifthTimelineOtherContentBox = document.querySelector('.fifth_timeline_other_content_box'); // First Timeline Other Content box

// First Timeline Mouse Over
firstTimelineBox.addEventListener('mouseover', () => {

    firstTimelineDetailsContentBox.style.height = "25rem";
    firstTimelineDetailsContentBox.style.left = "2rem";
    firstTimelineDetailsContentBox.style.border = "2px dashed #FAF7F4";
    firstTimelineDetailsContentBox.style.transition - "all 0.8s ease";

    // Image 
    firstTimelineImage.style.opacity = "1";
    firstTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    firstTimelineImageOverlay.style.transform = "translateY(0px)";
    firstTimelineImageOverlay.style.transition = "all 0.8s ease";

    // Title
    firstTimelineTitle.style.color = "var(--color30)";
    firstTimelineTitle.style.transition = "all 0.8s ease";
    firstTimelineTitle.style.fontSize = "30px";
    firstTimelineTitle.style.textTransform = "Capitalize";
    firstTimelineTitle.style.transform = "translateY(0px)";

    // All Titles 
    secondTimelineTitle.style.color = "var(--color30)";
    thirdTimelineTitle.style.color = "var(--color30)";
    fourthTimelineTitle.style.color = "var(--color30)";
    fifthTimelineTitle.style.color = "var(--color30)";

    // Other Content Box 
    firstTimelineOtherContentBox.style.transform = "translateX(0px)";
    firstTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    firstTimelineOtherContentBox.style.opacity = "1";

    // First Timeline Background Image 
    timelineSectionBackgroundImage[0].style.opacity = "0.8";
    timelineSectionBackgroundImage[0].style.transform = "scale(1)";
    timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";

    // Second Timeline Background Image 
    timelineSectionBackgroundImage[1].style.opacity = "0";
    timelineSectionBackgroundImage[1].style.transform = "scale(0)";
    timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";

    // Third Timeline Background Image 
    timelineSectionBackgroundImage[2].style.opacity = "0";
    timelineSectionBackgroundImage[2].style.transform = "scale(0)";
    timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";

    // Fourth Timeline Background Image 
    timelineSectionBackgroundImage[3].style.opacity = "0";
    timelineSectionBackgroundImage[3].style.transform = "scale(0)";
    timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";

    // Fifth Timeline Background Image 
    timelineSectionBackgroundImage[4].style.opacity = "0";
    timelineSectionBackgroundImage[4].style.transform = "scale(0)";
    timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";

});

// First Timeline Mouse Out
firstTimelineBox.addEventListener('mouseout', () => {

    firstTimelineDetailsContentBox.style.height = "5rem";
    firstTimelineDetailsContentBox.style.left = "4rem";
    firstTimelineDetailsContentBox.style.border = "none";
    firstTimelineDetailsContentBox.style.transition = "all 0.8s ease";

    // Image 
    firstTimelineImage.style.opacity = "0";
    firstTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    firstTimelineImageOverlay.style.transform = "translateY(500px)";
    firstTimelineImageOverlay.style.transition = "all 0.8s ease";

    
    // Title
    firstTimelineTitle.style.color = "var(--color30)";
    firstTimelineTitle.style.fontSize = "50px";
    firstTimelineTitle.style.textTransform = "uppercase";
    firstTimelineTitle.style.transform = "translateY(130px)";
    firstTimelineTitle.style.transition = "all 0.8s ease";

    // Other Content Box
    firstTimelineOtherContentBox.style.transform = "translateX(1000px)";
    firstTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    firstTimelineOtherContentBox.style.opacity = "0";

    // // First Timeline Background Image 
    // timelineSectionBackgroundImage[0].style.opacity = "0";
    // timelineSectionBackgroundImage[0].style.transform = "scale(0)";
    // timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";
    
});

// Second Timeline Mouse Over
secondTimelineBox.addEventListener('mouseover', () => {

    secondTimelineDetailsContentBox.style.height = "25rem";
    secondTimelineDetailsContentBox.style.right = "2rem";
    secondTimelineDetailsContentBox.style.border = "2px dashed #FAF7F4";
    secondTimelineDetailsContentBox.style.transition - "all 0.8s ease";

    // Image 
    secondTimelineImage.style.opacity = "1";
    secondTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    secondTimelineImageOverlay.style.transform = "translateY(0px)";
    secondTimelineImageOverlay.style.transition = "all 0.8s ease";

    // Title
    secondTimelineTitle.style.color = "var(--color30)";
    secondTimelineTitle.style.transition = "all 0.8s ease";
    secondTimelineTitle.style.fontSize = "30px";
    secondTimelineTitle.style.textTransform = "Capitalize";
    secondTimelineTitle.style.transform = "translateY(0px)";

    // Other Content Box 
    secondTimelineOtherContentBox.style.transform = "translateX(0px)";
    secondTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    secondTimelineOtherContentBox.style.opacity = "1";

    // First Timeline Background Image 
    timelineSectionBackgroundImage[0].style.opacity = "0";
    timelineSectionBackgroundImage[0].style.transform = "scale(0)";
    timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";

    // Second Timeline Background Image 
    timelineSectionBackgroundImage[1].style.opacity = "0.8";
    timelineSectionBackgroundImage[1].style.transform = "scale(1)";
    timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";

    // Third Timeline Background Image 
    timelineSectionBackgroundImage[2].style.opacity = "0";
    timelineSectionBackgroundImage[2].style.transform = "scale(0)";
    timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";

    // Fourth Timeline Background Image 
    timelineSectionBackgroundImage[3].style.opacity = "0";
    timelineSectionBackgroundImage[3].style.transform = "scale(0)";
    timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";

    // Fifth Timeline Background Image 
    timelineSectionBackgroundImage[4].style.opacity = "0";
    timelineSectionBackgroundImage[4].style.transform = "scale(0)";
    timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";

});

// Second Timeline Mouse Out
secondTimelineBox.addEventListener('mouseout', () => {

    secondTimelineDetailsContentBox.style.height = "5rem";
    secondTimelineDetailsContentBox.style.right = "4rem";
    secondTimelineDetailsContentBox.style.border = "none";
    secondTimelineDetailsContentBox.style.transition = "all 0.8s ease";

    // Image 
    secondTimelineImage.style.opacity = "0";
    secondTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    secondTimelineImageOverlay.style.transform = "translateY(500px)";
    secondTimelineImageOverlay.style.transition = "all 0.8s ease";

    
    // Title
    secondTimelineTitle.style.color = "var(--color30)";
    secondTimelineTitle.style.fontSize = "50px";
    secondTimelineTitle.style.textTransform = "uppercase";
    secondTimelineTitle.style.transform = "translateY(130px)";
    secondTimelineTitle.style.transition = "all 0.8s ease";

    // Other Content Box
    secondTimelineOtherContentBox.style.transform = "translateX(-1000px)";
    secondTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    secondTimelineOtherContentBox.style.opacity = "0";

    // // Second Timeline Background Image 
    // timelineSectionBackgroundImage[1].style.opacity = "0";
    // timelineSectionBackgroundImage[1].style.transform = "scale(0)";
    // timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";
    
});

// Third Timeline Mouse Over
thirdTimelineBox.addEventListener('mouseover', () => {

    thirdTimelineDetailsContentBox.style.height = "25rem";
    thirdTimelineDetailsContentBox.style.left = "2rem";
    thirdTimelineDetailsContentBox.style.border = "2px dashed #FAF7F4";
    thirdTimelineDetailsContentBox.style.transition - "all 0.8s ease";

    // Image 
    thirdTimelineImage.style.opacity = "1";
    thirdTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    thirdTimelineImageOverlay.style.transform = "translateY(0px)";
    thirdTimelineImageOverlay.style.transition = "all 0.8s ease";

    // Title
    thirdTimelineTitle.style.color = "var(--color30)";
    thirdTimelineTitle.style.transition = "all 0.8s ease";
    thirdTimelineTitle.style.fontSize = "30px";
    thirdTimelineTitle.style.textTransform = "Capitalize";
    thirdTimelineTitle.style.transform = "translateY(0px)";

    // Other Content Box 
    thirdTimelineOtherContentBox.style.transform = "translateX(0px)";
    thirdTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    thirdTimelineOtherContentBox.style.opacity = "1";

    // First Timeline Background Image 
    timelineSectionBackgroundImage[0].style.opacity = "0";
    timelineSectionBackgroundImage[0].style.transform = "scale(0)";
    timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";

    // Second Timeline Background Image 
    timelineSectionBackgroundImage[1].style.opacity = "0";
    timelineSectionBackgroundImage[1].style.transform = "scale(0)";
    timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";

    // Third Timeline Background Image 
    timelineSectionBackgroundImage[2].style.opacity = "0.8";
    timelineSectionBackgroundImage[2].style.transform = "scale(1)";
    timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";

    // Fourth Timeline Background Image 
    timelineSectionBackgroundImage[3].style.opacity = "0";
    timelineSectionBackgroundImage[3].style.transform = "scale(0)";
    timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";

    // Fifth Timeline Background Image 
    timelineSectionBackgroundImage[4].style.opacity = "0";
    timelineSectionBackgroundImage[4].style.transform = "scale(0)";
    timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";

});

// Third Timeline Mouse Out
thirdTimelineBox.addEventListener('mouseout', () => {

    thirdTimelineDetailsContentBox.style.height = "5rem";
    thirdTimelineDetailsContentBox.style.left = "4rem";
    thirdTimelineDetailsContentBox.style.border = "none";
    thirdTimelineDetailsContentBox.style.transition = "all 0.8s ease";

    // Image 
    thirdTimelineImage.style.opacity = "0";
    thirdTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    thirdTimelineImageOverlay.style.transform = "translateY(500px)";
    thirdTimelineImageOverlay.style.transition = "all 0.8s ease";

    
    // Title
    thirdTimelineTitle.style.color = "var(--color30)";
    thirdTimelineTitle.style.fontSize = "50px";
    thirdTimelineTitle.style.textTransform = "uppercase";
    thirdTimelineTitle.style.transform = "translateY(130px)";
    thirdTimelineTitle.style.transition = "all 0.8s ease";

    // Other Content Box
    thirdTimelineOtherContentBox.style.transform = "translateX(1000px)";
    thirdTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    thirdTimelineOtherContentBox.style.opacity = "0";

    // // Third Timeline Background Image 
    // timelineSectionBackgroundImage[2].style.opacity = "0";
    // timelineSectionBackgroundImage[2].style.transform = "scale(0)";
    // timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";
    
});

// Fourth Timeline Mouse Over
fourthTimelineBox.addEventListener('mouseover', () => {

    fourthTimelineDetailsContentBox.style.height = "25rem";
    fourthTimelineDetailsContentBox.style.right = "2rem";
    fourthTimelineDetailsContentBox.style.border = "2px dashed #FAF7F4";
    fourthTimelineDetailsContentBox.style.transition - "all 0.8s ease";

    // Image 
    fourthTimelineImage.style.opacity = "1";
    fourthTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    fourthTimelineImageOverlay.style.transform = "translateY(0px)";
    fourthTimelineImageOverlay.style.transition = "all 0.8s ease";

    // Title
    fourthTimelineTitle.style.color = "var(--color30)";
    fourthTimelineTitle.style.transition = "all 0.8s ease";
    fourthTimelineTitle.style.fontSize = "30px";
    fourthTimelineTitle.style.textTransform = "Capitalize";
    fourthTimelineTitle.style.transform = "translateY(0px)";

    // Other Content Box 
    fourthTimelineOtherContentBox.style.transform = "translateX(0px)";
    fourthTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    fourthTimelineOtherContentBox.style.opacity = "1";

    // First Timeline Background Image 
    timelineSectionBackgroundImage[0].style.opacity = "0";
    timelineSectionBackgroundImage[0].style.transform = "scale(0)";
    timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";

    // Second Timeline Background Image 
    timelineSectionBackgroundImage[1].style.opacity = "0";
    timelineSectionBackgroundImage[1].style.transform = "scale(0)";
    timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";

    // Third Timeline Background Image 
    timelineSectionBackgroundImage[2].style.opacity = "0";
    timelineSectionBackgroundImage[2].style.transform = "scale(0)";
    timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";

    // Fourth Timeline Background Image 
    timelineSectionBackgroundImage[3].style.opacity = "0.8";
    timelineSectionBackgroundImage[3].style.transform = "scale(1)";
    timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";

    // Fifth Timeline Background Image 
    timelineSectionBackgroundImage[4].style.opacity = "0";
    timelineSectionBackgroundImage[4].style.transform = "scale(0)";
    timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";
    

});

// Fourth Timeline Mouse Out
fourthTimelineBox.addEventListener('mouseout', () => {

    fourthTimelineDetailsContentBox.style.height = "5rem";
    fourthTimelineDetailsContentBox.style.right = "4rem";
    fourthTimelineDetailsContentBox.style.border = "none";
    fourthTimelineDetailsContentBox.style.transition = "all 0.8s ease";

    // Image 
    fourthTimelineImage.style.opacity = "0";
    fourthTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    fourthTimelineImageOverlay.style.transform = "translateY(500px)";
    fourthTimelineImageOverlay.style.transition = "all 0.8s ease";

    
    // Title
    fourthTimelineTitle.style.color = "var(--color30)";
    fourthTimelineTitle.style.fontSize = "50px";
    fourthTimelineTitle.style.textTransform = "uppercase";
    fourthTimelineTitle.style.transform = "translateY(130px)";
    fourthTimelineTitle.style.transition = "all 0.8s ease";

    // Other Content Box
    fourthTimelineOtherContentBox.style.transform = "translateX(-1000px)";
    fourthTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    fourthTimelineOtherContentBox.style.opacity = "0";

    // // Fourth Timeline Background Image 
    // timelineSectionBackgroundImage[3].style.opacity = "0";
    // timelineSectionBackgroundImage[3].style.transform = "scale(0)";
    // timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";
    
});

// Fifth Timeline Mouse Over
fifthTimelineBox.addEventListener('mouseover', () => {

    fifthTimelineDetailsContentBox.style.height = "25rem";
    fifthTimelineDetailsContentBox.style.left = "2rem";
    fifthTimelineDetailsContentBox.style.border = "2px dashed #FAF7F4";
    fifthTimelineDetailsContentBox.style.transition - "all 0.8s ease";

    // Image 
    fifthTimelineImage.style.opacity = "1";
    fifthTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    fifthTimelineImageOverlay.style.transform = "translateY(0px)";
    fifthTimelineImageOverlay.style.transition = "all 0.8s ease";

    // Title
    fifthTimelineTitle.style.color = "var(--color30)";
    fifthTimelineTitle.style.transition = "all 0.8s ease";
    fifthTimelineTitle.style.fontSize = "30px";
    fifthTimelineTitle.style.textTransform = "Capitalize";
    fifthTimelineTitle.style.transform = "translateY(0px)";

    // Other Content Box 
    fifthTimelineOtherContentBox.style.transform = "translateX(0px)";
    fifthTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    fifthTimelineOtherContentBox.style.opacity = "1";

    // First Timeline Background Image 
    timelineSectionBackgroundImage[0].style.opacity = "0";
    timelineSectionBackgroundImage[0].style.transform = "scale(0)";
    timelineSectionBackgroundImage[0].style.transition = "all 0.8s ease";

    // Second Timeline Background Image 
    timelineSectionBackgroundImage[1].style.opacity = "0";
    timelineSectionBackgroundImage[1].style.transform = "scale(0)";
    timelineSectionBackgroundImage[1].style.transition = "all 0.8s ease";

    // Third Timeline Background Image 
    timelineSectionBackgroundImage[2].style.opacity = "0";
    timelineSectionBackgroundImage[2].style.transform = "scale(0)";
    timelineSectionBackgroundImage[2].style.transition = "all 0.8s ease";

    // Fourth Timeline Background Image 
    timelineSectionBackgroundImage[3].style.opacity = "0";
    timelineSectionBackgroundImage[3].style.transform = "scale(0)";
    timelineSectionBackgroundImage[3].style.transition = "all 0.8s ease";

    // Fifth Timeline Background Image 
    timelineSectionBackgroundImage[4].style.opacity = "0.8";
    timelineSectionBackgroundImage[4].style.transform = "scale(1)";
    timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";

    // Timeline Section 
    timelineSection.style.height = "130rem";
    timelineSection.style.transition = "all 0.8s ease";

});

// Fifth Timeline Mouse Out
fifthTimelineBox.addEventListener('mouseout', () => {

    fifthTimelineDetailsContentBox.style.height = "5rem";
    fifthTimelineDetailsContentBox.style.left = "4rem";
    fifthTimelineDetailsContentBox.style.border = "none";
    fifthTimelineDetailsContentBox.style.transition = "all 0.8s ease";

    // Image 
    fifthTimelineImage.style.opacity = "0";
    fifthTimelineImage.style.transition = "all 0.8s ease";

    // Overlay
    fifthTimelineImageOverlay.style.transform = "translateY(500px)";
    fifthTimelineImageOverlay.style.transition = "all 0.8s ease";

    
    // Title
    fifthTimelineTitle.style.color = "var(--color30)";
    fifthTimelineTitle.style.fontSize = "50px";
    fifthTimelineTitle.style.textTransform = "uppercase";
    fifthTimelineTitle.style.transform = "translateY(130px)";
    fifthTimelineTitle.style.transition = "all 0.8s ease";

    // Other Content Box
    fifthTimelineOtherContentBox.style.transform = "translateX(1000px)";
    fifthTimelineDetailsContentBox.style.transition = "all 0.8s ease";
    fifthTimelineOtherContentBox.style.opacity = "0";
    
    // // Fifth Timeline Background Image 
    // timelineSectionBackgroundImage[4].style.opacity = "0";
    // timelineSectionBackgroundImage[4].style.transform = "scale(0)";
    // timelineSectionBackgroundImage[4].style.transition = "all 0.8s ease";

    // Timeline Section 
    timelineSection.style.height = "110rem";
    timelineSection.style.transition = "all 0.8s ease";
    
});

/** ------------------------------------------------------------------------- */
/** Mobile View Functionality */

let mobielViewFirstTimelineImage = document.querySelector('.responsive_first_timeline_box .title_section img'); // First Timeline Image
let mobielViewFirstTimelineTitle = document.querySelector('.responsive_first_timeline_box .title_section h2'); // First Timeline Title
let mobileViewFirstTimelineBox = document.querySelector('.responsive_first_timeline_box'); // First Timeline Main Box
let mobileViewFirstTimelineDetailsBox = document.querySelector(".responsive_first_timeline_box .details_box"); // First Timeline Details Box
let mobileViewFirstTimelineIcon = document.querySelector('.responsive_first_timeline_box .title_section .timeline_icon_box i'); // First Timeline Icon

let mobielViewSecondTimelineImage = document.querySelector('.responsive_second_timeline_box .title_section img'); // Second Timeline Image
let mobielViewSecondTimelineTitle = document.querySelector('.responsive_second_timeline_box .title_section h2'); // Second Timeline Title
let mobileViewSecondTimelineBox = document.querySelector('.responsive_second_timeline_box'); // Second Timeline Main Box
let mobileViewSecondTimelineDetailsBox = document.querySelector(".responsive_second_timeline_box .details_box"); // Second Timeline Details Box
let mobileViewSecondTimelineIcon = document.querySelector('.responsive_second_timeline_box .title_section .timeline_icon_box i'); // Second Timeline Icon

let mobielViewThirdTimelineImage = document.querySelector('.responsive_third_timeline_box .title_section img'); // Third Timeline Image
let mobielViewThirdTimelineTitle = document.querySelector('.responsive_third_timeline_box .title_section h2'); // Third Timeline Title
let mobileViewThirdTimelineBox = document.querySelector('.responsive_third_timeline_box'); // Third Timeline Main Box
let mobileViewThirdTimelineDetailsBox = document.querySelector(".responsive_third_timeline_box .details_box"); // Third Timeline Details Box
let mobileViewThirdTimelineIcon = document.querySelector('.responsive_third_timeline_box .title_section .timeline_icon_box i'); // Second Timeline Icon

let mobielViewFourthTimelineImage = document.querySelector('.responsive_fourth_timeline_box .title_section img'); // Fourth Timeline Image
let mobielViewFourthTimelineTitle = document.querySelector('.responsive_fourth_timeline_box .title_section h2'); // Fourth Timeline Title
let mobileViewFourthTimelineBox = document.querySelector('.responsive_fourth_timeline_box'); // Fourth Timeline Main Box
let mobileViewFourthTimelineDetailsBox = document.querySelector(".responsive_fourth_timeline_box .details_box"); // Fourth Timeline Details Box
let mobileViewFourthTimelineIcon = document.querySelector('.responsive_fourth_timeline_box .title_section .timeline_icon_box i'); // Fourth Timeline Icon

let mobielViewFifthTimelineImage = document.querySelector('.responsive_fifth_timeline_box .title_section img'); // Fifth Timeline Image
let mobielViewFifthTimelineTitle = document.querySelector('.responsive_fifth_timeline_box .title_section h2'); // Fifth Timeline Title
let mobileViewFifthTimelineBox = document.querySelector('.responsive_fifth_timeline_box'); // Fifth Timeline Main Box
let mobileViewFifthTimelineDetailsBox = document.querySelector(".responsive_fifth_timeline_box .details_box"); // Fifth Timeline Details Box
let mobileViewFifthTimelineIcon = document.querySelector('.responsive_fifth_timeline_box .title_section .timeline_icon_box i'); // Fifth Timeline Icon

/** First Timeline  */
mobileViewFirstTimelineBox.addEventListener('click', () => {

    mobileViewFirstTimelineDetailsBox.style.height = "250px";
    mobielViewFirstTimelineImage.style.width = "100px";
    mobielViewFirstTimelineTitle.style.fontSize = "1rem";
    mobileViewFirstTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFirstTimelineIcon.style.transform = "rotate(-50deg)";

    mobileViewSecondTimelineDetailsBox.style.height = "0px";
    mobielViewSecondTimelineImage.style.width = "0px";
    mobielViewSecondTimelineTitle.style.fontSize = "1.3rem";
    mobileViewSecondTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewSecondTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewThirdTimelineDetailsBox.style.height = "0px";
    mobielViewThirdTimelineImage.style.width = "0px";
    mobielViewThirdTimelineTitle.style.fontSize = "1.3rem";
    mobileViewThirdTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewThirdTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFourthTimelineDetailsBox.style.height = "0px";
    mobielViewFourthTimelineImage.style.width = "0px";
    mobielViewFourthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFourthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFourthTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFifthTimelineDetailsBox.style.height = "0px";
    mobielViewFifthTimelineImage.style.width = "0px";
    mobielViewFifthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFifthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFifthTimelineIcon.style.transform = "rotate(50deg)";

});

/** Second Timeline */
mobileViewSecondTimelineBox.addEventListener('click', () => {

    mobileViewSecondTimelineDetailsBox.style.height = "250px";
    mobielViewSecondTimelineImage.style.width = "100px";
    mobielViewSecondTimelineTitle.style.fontSize = "1rem";
    mobileViewSecondTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewSecondTimelineIcon.style.transform = "rotate(-50deg)";

    mobileViewFirstTimelineDetailsBox.style.height = "0px";
    mobielViewFirstTimelineImage.style.width = "0px";
    mobielViewFirstTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFirstTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFirstTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewThirdTimelineDetailsBox.style.height = "0px";
    mobielViewThirdTimelineImage.style.width = "0px";
    mobielViewThirdTimelineTitle.style.fontSize = "1.3rem";
    mobileViewThirdTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewThirdTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFourthTimelineDetailsBox.style.height = "0px";
    mobielViewFourthTimelineImage.style.width = "0px";
    mobielViewFourthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFourthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFourthTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFifthTimelineDetailsBox.style.height = "0px";
    mobielViewFifthTimelineImage.style.width = "0px";
    mobielViewFifthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFifthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFifthTimelineIcon.style.transform = "rotate(50deg)";


});

/** Third Timeline */
mobileViewThirdTimelineBox.addEventListener('click', () =>{

    mobileViewThirdTimelineDetailsBox.style.height = "250px";
    mobielViewThirdTimelineImage.style.width = "100px";
    mobielViewThirdTimelineTitle.style.fontSize = "1rem";
    mobileViewThirdTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewThirdTimelineIcon.style.transform = "rotate(-50deg)";

    mobileViewFirstTimelineDetailsBox.style.height = "0px";
    mobielViewFirstTimelineImage.style.width = "0px";
    mobielViewFirstTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFirstTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFirstTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewSecondTimelineDetailsBox.style.height = "0px";
    mobielViewSecondTimelineImage.style.width = "0px";
    mobielViewSecondTimelineTitle.style.fontSize = "1.3rem";
    mobileViewSecondTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewSecondTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFourthTimelineDetailsBox.style.height = "0px";
    mobielViewFourthTimelineImage.style.width = "0px";
    mobielViewFourthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFourthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFourthTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFifthTimelineDetailsBox.style.height = "0px";
    mobielViewFifthTimelineImage.style.width = "0px";
    mobielViewFifthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFifthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFifthTimelineIcon.style.transform = "rotate(50deg)";


});

/** Fourth Timeline */
mobileViewFourthTimelineBox.addEventListener('click', () => {

    mobileViewFourthTimelineDetailsBox.style.height = "250px";
    mobielViewFourthTimelineImage.style.width = "100px";
    mobielViewFourthTimelineTitle.style.fontSize = "1rem";
    mobileViewFourthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFourthTimelineIcon.style.transform = "rotate(-50deg)";

    mobileViewFirstTimelineDetailsBox.style.height = "0px";
    mobielViewFirstTimelineImage.style.width = "0px";
    mobielViewFirstTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFirstTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFirstTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewSecondTimelineDetailsBox.style.height = "0px";
    mobielViewSecondTimelineImage.style.width = "0px";
    mobielViewSecondTimelineTitle.style.fontSize = "1.3rem";
    mobileViewSecondTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewSecondTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewThirdTimelineDetailsBox.style.height = "0px";
    mobielViewThirdTimelineImage.style.width = "0px";
    mobielViewThirdTimelineTitle.style.fontSize = "1.3rem";
    mobileViewThirdTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewThirdTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFifthTimelineDetailsBox.style.height = "0px";
    mobielViewFifthTimelineImage.style.width = "0px";
    mobielViewFifthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFifthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFifthTimelineIcon.style.transform = "rotate(50deg)";


});

/** Fifth Timeline */
mobileViewFifthTimelineBox.addEventListener('click', () => {

    mobileViewFifthTimelineDetailsBox.style.height = "250px";
    mobielViewFifthTimelineImage.style.width = "100px";
    mobielViewFifthTimelineTitle.style.fontSize = "1rem";
    mobileViewFifthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFifthTimelineIcon.style.transform = "rotate(-50deg)";

    mobileViewFirstTimelineDetailsBox.style.height = "0px";
    mobielViewFirstTimelineImage.style.width = "0px";
    mobielViewFirstTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFirstTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFirstTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewSecondTimelineDetailsBox.style.height = "0px";
    mobielViewSecondTimelineImage.style.width = "0px";
    mobielViewSecondTimelineTitle.style.fontSize = "1.3rem";
    mobileViewSecondTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewSecondTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewThirdTimelineDetailsBox.style.height = "0px";
    mobielViewThirdTimelineImage.style.width = "0px";
    mobielViewThirdTimelineTitle.style.fontSize = "1.3rem";
    mobileViewThirdTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewThirdTimelineIcon.style.transform = "rotate(50deg)";

    mobileViewFourthTimelineDetailsBox.style.height = "0px";
    mobielViewFourthTimelineImage.style.width = "0px";
    mobielViewFourthTimelineTitle.style.fontSize = "1.3rem";
    mobileViewFourthTimelineDetailsBox.style.transition = "all 0.8s ease";
    mobileViewFourthTimelineIcon.style.transform = "rotate(50deg)";


});
