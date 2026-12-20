let faqQuestionToggleBox = document.querySelectorAll('.home_faq_toggle_question_div'); // Question Box
let faqAnswerToggleBox = document.querySelectorAll(".home_faq_toggle_answer_div"); // Answer Box
let faqToggleBoxIcon = document.querySelectorAll(".home_faq_inner_toggle_icon_box span"); // Toggle Icon 

faqAnswerToggleBox[0].style.height = "7rem";

/** First Toggle Question Box Icon */
faqToggleBoxIcon[0].style.transform = "rotate(-180deg) translateX(-35px)";
faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

faqToggleBoxIcon[1].style.transform = "rotate(180deg)";
faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

/** For Desktop and Tablet */
function wideAngleFaqToggleBoxFun(){

    faqQuestionToggleBox[0].addEventListener('click', () => {

        faqAnswerToggleBox[0].style.height = "7rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";
        
        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        // Toggle Box Icon
        faqToggleBoxIcon[0].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Second Question Answer
    faqQuestionToggleBox[1].addEventListener('click', () => {

        faqAnswerToggleBox[1].style.height = "7rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";
        
        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[2].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Third Question Answer
    faqQuestionToggleBox[2].addEventListener('click', () => {

        faqAnswerToggleBox[2].style.height = "7rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[4].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Fourth Question Answer
    faqQuestionToggleBox[3].addEventListener('click', () => {

        faqAnswerToggleBox[3].style.height = "7rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[6].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";
        
    });

    // Fifth Question Answer
    faqQuestionToggleBox[4].addEventListener('click', () => {

        faqAnswerToggleBox[4].style.height = "7rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";
        
        /** Toggle Box Icon */
        faqToggleBoxIcon[8].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

    });

}

/** For Mobile */
function smallerAngleFaqToggleBoxFun() {
    
    faqQuestionToggleBox[0].addEventListener('click', () => {

        faqAnswerToggleBox[0].style.height = "7rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";
        
        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        // Toggle Box Icon
        faqToggleBoxIcon[0].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(24px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(24px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(24px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(24px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Second Question Answer
    faqQuestionToggleBox[1].addEventListener('click', () => {

        faqAnswerToggleBox[1].style.height = "7rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";
        
        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[2].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(24px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(24px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(24px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(24px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Third Question Answer
    faqQuestionToggleBox[2].addEventListener('click', () => {

        faqAnswerToggleBox[2].style.height = "7rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[4].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(24px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(24px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(24px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(24px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

    });

    // Fourth Question Answer
    faqQuestionToggleBox[3].addEventListener('click', () => {

        faqAnswerToggleBox[3].style.height = "7rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[4].style.height = "0rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        /** Toggle Box Icon */
        faqToggleBoxIcon[6].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(24px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(24px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[8].style.transform = "translateX(24px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(24px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        
    });

    // Fifth Question Answer
    faqQuestionToggleBox[4].addEventListener('click', () => {

        faqAnswerToggleBox[4].style.height = "7rem";
        faqAnswerToggleBox[4].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[2].style.height = "0rem";
        faqAnswerToggleBox[2].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[1].style.height = "0rem";
        faqAnswerToggleBox[1].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[0].style.height = "0rem";
        faqAnswerToggleBox[0].style.transition = "all 0.8s ease";

        faqAnswerToggleBox[3].style.height = "0rem";
        faqAnswerToggleBox[3].style.transition = "all 0.8s ease";
        
        /** Toggle Box Icon */
        faqToggleBoxIcon[8].style.transform = "rotate(-180deg) translateX(-35px)";
        faqToggleBoxIcon[8].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[9].style.transform = "rotate(180deg)";
        faqToggleBoxIcon[9].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[2].style.transform = "translateX(24px)";
        faqToggleBoxIcon[2].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[3].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[3].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[0].style.transform = "translateX(24px)";
        faqToggleBoxIcon[0].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[1].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[1].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[4].style.transform = "translateX(24px)";
        faqToggleBoxIcon[4].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[5].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[5].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[6].style.transform = "translateX(24px)";
        faqToggleBoxIcon[6].style.transition = "all 0.8s ease";

        faqToggleBoxIcon[7].style.transform = "rotate(90deg)";
        faqToggleBoxIcon[7].style.transition = "all 0.8s ease";

    });

}

// First Question Asnwer 
if (window.innerWidth > 486) {
    
    wideAngleFaqToggleBoxFun();

} else {
    
    smallerAngleFaqToggleBoxFun();

}