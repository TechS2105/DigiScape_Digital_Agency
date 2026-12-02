let missionButtonInteraction = document.querySelector(".mission_card .inner_mission_card button"); // mission card button
let slideMissionInnerBox = document.querySelector('.mission_card .inner_mission_card'); // mission card inner box
let visionButtonInteraction = document.querySelector('.vision_card .inner_vision_card button'); // vision card button
let slideVisionInnerBox = document.querySelector('.vision_card .inner_vision_card'); // vision card inner box
let missionDetailsCard = document.querySelector(".mission_card_details"); // mission card details box
let visionDetailsCard = document.querySelector(".vision_card_details"); // vision card details box

/** ----------------Comment Out Code ------------- */
// let missionDetailsCardTitle = document.querySelector(".mission_card_details .inner_mission_card_details h4"); // mission card details title
// let missionDetailsCardParas = document.querySelectorAll(".mission_card_details .inner_mission_card_details p"); //mission card details para
// let missionDetailsCardKeyPillarsTitle = document.querySelector(".mission_card_details .inner_mission_key_pillars h4"); // mission key pillars title

/** Mission Card Animation */
missionDetailsCard.style.transform = "translateX(800px)";
missionDetailsCard.style.opacity = "0";

/** Vision Card Animation */
visionDetailsCard.style.transform = "translateX(800px)";
visionDetailsCard.style.opacity = "0";


/** ---------------- Comment Out Code ------------------ */

// missionDetailsCardTitle.style.transform = "translateX(-800px)";
// missionDetailsCardTitle.style.transition = "all 0.8s ease";
// missionDetailsCardTitle.style.opacity = "0";
// missionDetailsCardKeyPillarsTitle.style.transform = "translateX(-1000px)";
// missionDetailsCardKeyPillarsTitle.style.opacity = "0";

// missionDetailsCardParas.forEach((para, idx) => {

//     para.style.transform = "translateX(-1000px)";
//     para.style.transition = `all 5s ease 0.${idx}s`;
//     para.style.opacity = "0";

// });

missionButtonInteraction.addEventListener('click', () => {

    slideMissionInnerBox.style.transform = "translateX(-800px)";
    slideMissionInnerBox.style.transition = "all 0.8s ease";
    slideMissionInnerBox.style.opacity = "0";

    /** Vision Card Animation */
    slideVisionInnerBox.style.transform = "translateX(0px)";
    slideVisionInnerBox.style.transition = "all 0.8s ease";
    slideVisionInnerBox.style.opacity = "1";

    /** Mission Details Card  */
    missionDetailsCard.style.transform = "translateX(0px)";
    missionDetailsCard.style.transition = "all 1s ease";
    missionDetailsCard.style.opacity = "1";

    /** Vision Details Card */
    visionDetailsCard.style.transform = "translateX(1000px)";
    visionDetailsCard.style.transition = "all 0.8s ease";
    visionDetailsCard.style.opacity = "0";
    
    /**-------------------------Comment Out Code ----------------------------------- */

    // missionDetailsCardTitle.style.transform = "translateX(0px)";
    // missionDetailsCardTitle.style.transition = "all 1s ease 0.3s";
    // missionDetailsCardTitle.style.opacity = "1";

    // missionDetailsCardParas.forEach((para, idx) => {

    //     para.style.transform = "translateX(0px)";
    //     para.style.transition = `all 2s ease 0.${idx}s`;
    //     para.style.opacity = "1";

    // });

    // missionDetailsCardKeyPillarsTitle.style.transform = "translateX(0px)";
    // missionDetailsCardKeyPillarsTitle.style.transition = "all 1s ease 0.4s";
    // missionDetailsCardKeyPillarsTitle.style.opacity = "1";

});

visionButtonInteraction.addEventListener('click', () => {
    
    slideVisionInnerBox.style.transform = "translateX(-800px)";
    slideVisionInnerBox.style.transition = "all 0.8s ease";
    slideVisionInnerBox.style.opacity = "0";

    /** Mission Card Animation  */
    slideMissionInnerBox.style.transform = "translateX(0px)";
    slideMissionInnerBox.style.transition = "all 0.8s ease";
    slideMissionInnerBox.style.opacity = "1";

    /** Mission Card Details */
    missionDetailsCard.style.transform = "translateX(1000px)";
    missionDetailsCard.style.transition = "all 1s ease";
    missionDetailsCard.style.opacity = "0";

    /** Vision Card Details  */
    visionDetailsCard.style.transform = "translateX(0px)";
    visionDetailsCard.style.transition = "all 1s ease";
    visionDetailsCard.style.opacity = "1";

});

