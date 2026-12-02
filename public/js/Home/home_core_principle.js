let firstCard = document.querySelector('.card_1'); // first card
let firstCardContentSection = document.querySelector('.card_1 .card_content_section'); // first card content section
let firstCardSpan = document.querySelector('.card_1 .card_content_section .inner_card_content_section span'); // first card content section span 
let firstCardTitle = document.querySelector(".card_1 .card_content_section .inner_card_content_section h4"); // first card content section title
let firstCardPara = document.querySelector('.card_1 .card_content_section .inner_card_content_section p'); // first card content section para
let firstCardInnerContentSection = document.querySelector('.card_1 .card_content_section .inner_card_content_section'); // first card content inner section 

let secondCard = document.querySelector('.card_2'); // second card
let secondCardContentSection = document.querySelector('.card_2 .card_content_section'); // second card content section
let secondCardSpan = document.querySelector('.card_2 .card_content_section .inner_card_content_section span'); // second card content section span 
let secondCardTitle = document.querySelector(".card_2 .card_content_section .inner_card_content_section h4"); // second card content section title
let secondCardPara = document.querySelector('.card_2 .card_content_section .inner_card_content_section p'); // second card content section para
let secondCardInnerContentSection = document.querySelector('.card_2 .card_content_section .inner_card_content_section'); // second card content inner section 

let thirdCard = document.querySelector('.card_3'); // third card
let thirdCardContentSection = document.querySelector('.card_3 .card_content_section'); // third card content section
let thirdCardSpan = document.querySelector('.card_3 .card_content_section .inner_card_content_section span'); // third card content section span 
let thirdCardTitle = document.querySelector(".card_3 .card_content_section .inner_card_content_section h4"); //third card content section title
let thirdCardPara = document.querySelector('.card_3 .card_content_section .inner_card_content_section p'); // third card content section para
let thirdCardInnerContentSection = document.querySelector('.card_3 .card_content_section .inner_card_content_section'); // third card content inner section 

let fourthCard = document.querySelector(".card_4"); // fourth card 
let fourthCardContentSection = document.querySelector('.card_4 .card_content_section'); // foruth card content section
let fourthCardSpan = document.querySelector('.card_4 .card_content_section .inner_card_content_section span'); // fourth card content section span 
let fourthCardTitle = document.querySelector(".card_4 .card_content_section .inner_card_content_section h4"); // foruth card content section title
let fourthCardPara = document.querySelector('.card_4 .card_content_section .inner_card_content_section p'); // foruth card content section para
let fourthCardInnerContentSection = document.querySelector('.card_4 .card_content_section .inner_card_content_section'); // foruth card content inner section

/** For Desktop View */
if (window.innerWidth > 480) {
    
// Second Card Pre Functionality
secondCardContentSection.style.transform = "rotate(-90deg)";
secondCardContentSection.style.transition = "all 0.8s ease";

secondCardInnerContentSection.style.marginTop = "40px";
secondCardInnerContentSection.style.gap = "5px";
secondCardInnerContentSection.style.transition = "all 0.8s ease";

secondCardPara.style.transform = "translateY(500px)";
secondCardPara.style.transition = "all 0.8s ease";
secondCardPara.style.opacity = "0";

secondCardTitle.style.fontSize = "50px";
secondCardTitle.style.width = "600px";
secondCardTitle.style.lineHeight = "50px";
secondCardTitle.style.transition = "all 0.8s ease";

// Third Card Pre Functionality 
thirdCardContentSection.style.transform = "rotate(-90deg)";
thirdCardContentSection.style.transition = "all 0.8s ease";

thirdCardInnerContentSection.style.marginTop = "40px";
thirdCardInnerContentSection.style.gap = "5px";
thirdCardInnerContentSection.style.transition = "all 0.8s ease";

thirdCardPara.style.transform = "translateY(500px)";
thirdCardPara.style.transition = "all 0.8s ease";
thirdCardPara.style.opacity = "0";

thirdCardTitle.style.fontSize = "50px";
thirdCardTitle.style.width = "600px";
thirdCardTitle.style.lineHeight = "50px";
thirdCardTitle.style.transition = "all 0.8s ease";

// Fourth Card Pre Functionality
fourthCardContentSection.style.transform = "rotate(-90deg)";
fourthCardContentSection.style.transition = "all 0.8s ease";

fourthCardInnerContentSection.style.marginTop = "40px";
fourthCardInnerContentSection.style.gap = "5px";
fourthCardInnerContentSection.style.transition = "all 0.8s ease";

fourthCardPara.style.transform = "translateY(500px)";
fourthCardPara.style.transition = "all 0.8s ease";
fourthCardPara.style.opacity = "0";

fourthCardTitle.style.fontSize = "50px";
fourthCardTitle.style.width = "600px";
fourthCardTitle.style.lineHeight = "50px";
fourthCardTitle.style.transition = "all 0.8s ease";


// First Card Function 
firstCard.addEventListener('click', () => {

    // Second Card 
    secondCard.style.width = "13%";
    secondCard.style.transition = "all 0.8s ease";

    secondCardContentSection.style.transform = "rotate(-90deg)";
    secondCardContentSection.style.transition = "all 0.8s ease";

    secondCardInnerContentSection.style.marginTop = "40px";
    secondCardInnerContentSection.style.gap = "5px";
    secondCardInnerContentSection.style.transition = "all 0.8s ease";

    secondCardPara.style.transform = "translateY(500px)";
    secondCardPara.style.transition = "all 1s ease";
    secondCardPara.style.opacity = "0";

    secondCardTitle.style.fontSize = "50px";
    secondCardTitle.style.width = "600px";
    secondCardTitle.style.lineHeight = "70px";
    secondCardTitle.style.transition = "all 2s ease";

    // First Card
    firstCard.style.width = "63%";
    firstCard.style.transition = "all 0.8s ease";

    firstCardContentSection.style.transform = "rotate(0deg)";
    firstCardContentSection.style.transition = "all 0.8s ease";

    firstCardTitle.style.fontSize = "80px";
    firstCardTitle.style.textTransform = "none";
    firstCardTitle.style.lineHeight = "80px"
    firstCardTitle.style.transition = "all 1s ease";
    firstCardTitle.style.width = "800px";

    firstCardPara.style.transform = "translateY(0px)";
    firstCardPara.style.transition = "all 1s ease";
    firstCardPara.style.opacity = "1";

    firstCardInnerContentSection.style.marginTop = "0px";
    firstCardInnerContentSection.style.transition = "all 0.8s ease";

    // Third Card
    thirdCard.style.width = "13%";
    thirdCard.style.transition = "all 0.8s ease";

    thirdCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    thirdCardInnerContentSection.style.marginTop = "40px";
    thirdCardInnerContentSection.style.gap = "5px";
    thirdCardInnerContentSection.style.transition = "all 0.8s ease";

    thirdCardPara.style.transform = "translateY(500px)";
    thirdCardPara.style.transition = "all 1s ease";
    thirdCardPara.style.opacity = "0";

    thirdCardTitle.style.fontSize = "50px";
    thirdCardTitle.style.width = "600px";
    thirdCardTitle.style.lineHeight = "70px";
    thirdCardTitle.style.transition = "all 2s ease";

    // Fourth Card 
    fourthCard.style.width = "13%";
    fourthCard.style.transition = "all 0.8s ease";

    fourthCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    fourthCardInnerContentSection.style.marginTop = "40px";
    fourthCardInnerContentSection.style.gap = "5px";
    fourthCardInnerContentSection.style.transition = "all 0.8s ease";

    fourthCardPara.style.transform = "translateY(500px)";
    fourthCardPara.style.transition = "all 1s ease";
    fourthCardPara.style.opacity = "0";

    fourthCardTitle.style.fontSize = "50px";
    fourthCardTitle.style.width = "600px";
    fourthCardTitle.style.lineHeight = "50px";
    fourthCardTitle.style.transition = "all 2s ease";

});

// Second Card Function
secondCard.addEventListener('click', () => {

    // First Card 
    firstCard.style.width = "13%";
    firstCard.style.transition = "all 0.8s ease";
    
    firstCardContentSection.style.transform = "rotate(-90deg)";
    firstCardContentSection.style.transition = "all 0.8s ease";

    firstCardInnerContentSection.style.marginTop = "40px";
    firstCardInnerContentSection.style.gap = "5px";
    firstCardInnerContentSection.style.transition = "all 0.8s ease";

    firstCardPara.style.transform = "translateY(500px)";
    firstCardPara.style.transition = "all 1s ease";
    firstCardPara.style.opacity = "0";

    firstCardTitle.style.fontSize = "50px";
    firstCardTitle.style.width = "600px";
    firstCardTitle.style.lineHeight = "50px";
    firstCardTitle.style.transition = "all 2s ease";


    // Second Card
    secondCard.style.width = "63%";
    secondCard.style.transition = "all 0.8s ease";

    secondCardContentSection.style.transform = "rotate(0deg)";
    secondCardContentSection.style.transition = "all 0.8s ease";

    secondCardTitle.style.fontSize = "80px";
    secondCardTitle.style.textTransform = "none";
    secondCardTitle.style.lineHeight = "80px";
    secondCardTitle.style.transition = "all 1s ease";
    secondCardTitle.style.width = "800px";

    secondCardPara.style.transform = "translateY(0px)";
    secondCardPara.style.transition = "all 1s ease";
    secondCardPara.style.opacity = "1";

    secondCardInnerContentSection.style.marginTop = "0px";
    secondCardInnerContentSection.style.transition = "all 0.8s ease";

    // Third Card 
    thirdCard.style.width = "13%";
    thirdCard.style.transition = "all 0.8s ease";

    thirdCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    thirdCardInnerContentSection.style.marginTop = "40px";
    thirdCardInnerContentSection.style.gap = "5px";
    thirdCardInnerContentSection.style.transition = "all 0.8s ease";

    thirdCardPara.style.transform = "translateY(500px)";
    thirdCardPara.style.transition = "all 1s ease";
    thirdCardPara.style.opacity = "0";

    thirdCardTitle.style.fontSize = "50px";
    thirdCardTitle.style.width = "600px";
    thirdCardTitle.style.lineHeight = "50px";
    thirdCardTitle.style.transition = "all 2s ease";

    // Fourth Card
    fourthCard.style.width = "13%";
    fourthCard.style.transition = "all 0.8s ease";

    fourthCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    fourthCardInnerContentSection.style.marginTop = "40px";
    fourthCardInnerContentSection.style.gap = "5px";
    fourthCardInnerContentSection.style.transition = "all 0.8s ease";

    fourthCardPara.style.transform = "translateY(500px)";
    fourthCardPara.style.transition = "all 1s ease";
    fourthCardPara.style.opacity = "0";

    fourthCardTitle.style.fontSize = "50px";
    fourthCardTitle.style.width = "600px";
    fourthCardTitle.style.lineHeight = "50px";
    fourthCardTitle.style.transition = "all 2s ease";

});

// Third Card Function 
thirdCard.addEventListener('click', () => {

    //Third Card
    thirdCard.style.width = "63%";
    thirdCard.style.transition = "all 0.8s ease";

    thirdCardContentSection.style.transform = "rotate(0deg)";
    firstCardContentSection.style.transition = "all 0.8s ease";

    thirdCardTitle.style.fontSize = "80px";
    thirdCardTitle.style.textTransform = "none";
    thirdCardTitle.style.lineHeight = "80px";
    thirdCardTitle.style.transition = "all 2s ease";
    thirdCardTitle.style.width = "800px";

    thirdCardPara.style.transform = "translateY(0px)";
    thirdCardPara.style.transition = "all 1s ease";
    thirdCardPara.style.opacity = "1";

    thirdCardInnerContentSection.style.marginTop = "0px";
    thirdCardInnerContentSection.style.transition = "all 0.8s ease";

    // Second Card
    secondCard.style.width = "13%";
    secondCard.style.transition = "all 0.8s ease";

    secondCardContentSection.style.transform = "rotate(-90deg)";
    secondCardContentSection.style.transition = "all 0.8s ease";

    secondCardInnerContentSection.style.marginTop = "40px";
    secondCardInnerContentSection.style.gap = "5px";
    secondCardInnerContentSection.style.transition = "all 0.8s ease";

    secondCardPara.style.transform = "translateY(500px)";
    secondCardPara.style.transition = "all 1s ease";
    secondCardPara.style.opacity = "0";

    secondCardTitle.style.fontSize = "50px";
    secondCardTitle.style.width = "600px";
    secondCardTitle.style.lineHeight = "50px";
    secondCardTitle.style.transition = "all 2s ease";

    // First Card
    firstCard.style.width = "13%";
    firstCard.style.transition = "all 0.8s ease";

    firstCardContentSection.style.transform = "rotate(-90deg)";
    firstCardContentSection.style.transition = "all 0.8s ease";

    firstCardInnerContentSection.style.marginTop = "40px";
    firstCardInnerContentSection.style.gap = "5px";
    firstCardInnerContentSection.style.transition = "all 0.8s ease";

    firstCardPara.style.transform = "translateY(500px)";
    firstCardPara.style.transition = "all 1s ease";
    firstCardPara.style.opacity = "0";

    firstCardTitle.style.fontSize = "50px";
    firstCardTitle.style.width = "600px";
    firstCardTitle.style.lineHeight = "50px";
    firstCardTitle.style.transition = "all 2s ease";

    // Fourth Card
    fourthCard.style.width = "13%";
    fourthCard.style.transition = "all 0.8s ease";

    fourthCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    fourthCardInnerContentSection.style.marginTop = "40px";
    fourthCardInnerContentSection.style.gap = "5px";
    fourthCardInnerContentSection.style.transition = "all 0.8s ease";

    fourthCardPara.style.transform = "translateY(500px)";
    fourthCardPara.style.transition = "all 1s ease";
    fourthCardPara.style.opacity = "0";

    fourthCardTitle.style.fontSize = "50px";
    fourthCardTitle.style.width = "600px";
    fourthCardTitle.style.lineHeight = "50px";
    fourthCardTitle.style.transition = "all 2s ease";

});

// Fourth Card Function
fourthCard.addEventListener('click', () => {

    // Foruth Card
    fourthCard.style.width = "63%";
    fourthCard.style.transition = "all 0.8s ease";

    fourthCardContentSection.style.transform = "rotate(0deg)";
    fourthCardContentSection.style.transition = "all 0.8s ease";

    fourthCardTitle.style.fontSize = "80px";
    fourthCardTitle.style.textTransform = "none";
    fourthCardTitle.style.lineHeight = "80px";
    fourthCardTitle.style.transition = "all 1s ease";
    fourthCardTitle.style.width = "800px";

    fourthCardPara.style.transform = "translateY(0px)";
    fourthCardPara.style.transition = "all 1s ease";
    fourthCardPara.style.opacity = "1";

    fourthCardInnerContentSection.style.marginTop = "0px";
    fourthCardInnerContentSection.style.transition = "all 0.8s ease";

    // First Card
    firstCard.style.width = "13%";
    firstCard.style.transition = "all 0.8s ease";

    firstCardContentSection.style.transform = "rotate(-90deg)";
    firstCardContentSection.style.transition = "all 0.8s ease";

    firstCardInnerContentSection.style.marginTop = "40px";
    firstCardInnerContentSection.style.gap = "5px";
    firstCardInnerContentSection.style.transition = "all 0.8s ease";

    firstCardPara.style.transform = "translateY(500px)";
    firstCardPara.style.transition = "all 1s ease";
    firstCardPara.style.opacity = "0";

    firstCardTitle.style.fontSize = "50px";
    firstCardTitle.style.width = "600px";
    firstCardTitle.style.lineHeight = "50px";
    firstCardTitle.style.transition = "all 2s ease";

    // Second Card
    secondCard.style.width = "13%";
    secondCard.style.transition = 'all 0.8s ease';

    secondCardContentSection.style.transform = "rotate(-90deg)";
    secondCardContentSection.style.transition = "all 0.8s ease";

    secondCardInnerContentSection.style.marginTop = "40px";
    secondCardInnerContentSection.style.gap = "5px";
    secondCardInnerContentSection.style.transition = "all 0.8s ease";

    secondCardPara.style.transform = "translateY(500px)";
    secondCardPara.style.transition = "all 1s ease";
    secondCardPara.style.opacity = "0";

    secondCardTitle.style.fontSize = "50px";
    secondCardTitle.style.width = "600px";
    secondCardTitle.style.lineHeight = "50px";
    secondCardTitle.style.transition = "all 2s ease";

    // Third Card
    thirdCard.style.width = "13%";
    thirdCard.style.transition = "all 0.8s ease";

    thirdCardContentSection.style.transform = "rotate(-90deg)";
    thirdCardContentSection.style.transition = "all 0.8s ease";

    thirdCardInnerContentSection.style.marginTop = "40px";
    thirdCardInnerContentSection.style.gap = "5px";
    thirdCardInnerContentSection.style.transition = "all 0.8s ease";

    thirdCardPara.style.transform = "translateY(500px)";
    thirdCardPara.style.transition = "all 1s ease";
    thirdCardPara.style.opacity = "0";

    thirdCardTitle.style.fontSize = "50px";
    thirdCardTitle.style.width = "600px";
    thirdCardTitle.style.lineHeight = "50px";
    thirdCardTitle.style.transition = "all 2s ease";

});

}

/** For Mobile View */
if (window.innerWidth < 480) {
    
    // Second Card 
    secondCard.style.height = "7rem";
    secondCardPara.style.transform = "translateY(500px)";
    secondCardTitle.style.transform = "translateY(100px)";
    secondCardSpan.style.transform = "translateY(108px)";
    

    // Third Card 
    thirdCard.style.height = "7rem";
    thirdCardPara.style.transform = "translateY(500px)";
    thirdCardTitle.style.transform = "translateY(100px)";
    thirdCardSpan.style.transform = "translateY(108px)";

    // Fourth Card
    fourthCard.style.height = "7rem";
    fourthCardPara.style.transform = "translateY(500px)";
    fourthCardTitle.style.transform = "translateY(100px)";
    fourthCardSpan.style.transform = "translateY(108px)";

    /** First Card Functionality */
    firstCard.addEventListener("click", () => {

        // First Card 
        firstCard.style.height = "30rem";
        firstCard.style.transition = "all 0.8s ease";

        firstCardPara.style.transform = "translateY(0px)";
        firstCardPara.style.transition = "all 0.8s ease";

        firstCardTitle.style.transform = "translateY(0px)";
        firstCardTitle.style.transition = "all 0.8s ease";

        firstCardSpan.style.transform = "translateY(0px)";
        firstCardPara.style.transition = 'all 0.8s ease'; 

        // Second Card
        secondCard.style.height = "7rem";
        secondCard.style.transition = "all 0.8s ease";

        secondCardPara.style.transform = "translateY(500px)";
        secondCardPara.style.transition = "all 0.8s ease";

        secondCardTitle.style.transform = "translateY(100px)";
        secondCardTitle.style.transition = "all 0.8s ease";

        secondCardSpan.style.transform = "translateY(108px)";
        secondCardSpan.style.transition = "all 0.8s ease";

        // Third Card 
        thirdCard.style.height = "7rem";
        thirdCard.style.transition = "all 0.8s ease";

        thirdCardPara.style.transform = "translateY(500px)";
        thirdCardPara.style.transition = "all 0.8s ease";

        thirdCardTitle.style.transform = "translateY(100px)";
        thirdCardTitle.style.transition = "all 0.8s ease";

        thirdCardSpan.style.transform = "translateY(108px)";
        thirdCardPara.style.transition = 'all 0.8s ease';

         // Fourth Card
       fourthCard.style.height = "7rem";
       fourthCard.style.transition = "all 0.8s ease";

       fourthCardPara.style.transform = "translateY(500px)";
       fourthCardPara.style.transition = "all 0.8s ease";

       fourthCardTitle.style.transform = "translateY(100px)";
       fourthCardTitle.style.transition = "all 0.8s ease";

       fourthCardSpan.style.transform = "translateY(108px)";
       fourthCardSpan.style.transition = "all 0.8s ease";


    });

    /** Second Card Functionality  */
    secondCard.addEventListener("click", () => {

        // Second Card 
        secondCard.style.height = "30rem";
        secondCard.style.transition = "all 0.8s ease";

        secondCardPara.style.transform = "translateY(0px)";
        secondCardPara.style.transition = "all 0.8s ease";

        secondCardTitle.style.transform = "translateY(0px)";
        secondCardTitle.style.transition = "all 0.8s ease";

        secondCardSpan.style.transform = "translateY(0px)";
        secondCardPara.style.transition = 'all 0.8s ease';

        // First Card
        firstCard.style.height = "7rem";
        firstCard.style.transition = "all 0.8s ease";

        firstCardPara.style.transform = "translateY(500px)";
        firstCardPara.style.transition = "all 0.8s ease";

        firstCardTitle.style.transform = "translateY(100px)";
        firstCardTitle.style.transition = "all 0.8s ease";

        firstCardSpan.style.transform = "translateY(108px)";
        firstCardSpan.style.transition = "all 0.8s ease";

        // Third Card 
        thirdCard.style.height = "7rem";
        thirdCard.style.transition = "all 0.8s ease";

        thirdCardPara.style.transform = "translateY(500px)";
        thirdCardPara.style.transition = "all 0.8s ease";

        thirdCardTitle.style.transform = "translateY(100px)";
        thirdCardTitle.style.transition = "all 0.8s ease";

        thirdCardSpan.style.transform = "translateY(108px)";
        thirdCardPara.style.transition = 'all 0.8s ease';

         // Fourth Card
       fourthCard.style.height = "7rem";
       fourthCard.style.transition = "all 0.8s ease";

       fourthCardPara.style.transform = "translateY(500px)";
       fourthCardPara.style.transition = "all 0.8s ease";

       fourthCardTitle.style.transform = "translateY(100px)";
       fourthCardTitle.style.transition = "all 0.8s ease";

       fourthCardSpan.style.transform = "translateY(108px)";
       fourthCardSpan.style.transition = "all 0.8s ease";

    });

     /** Third Card Functionality  */
    thirdCard.addEventListener("click", () => {


        // Third Card 
        thirdCard.style.height = "30rem";
        thirdCard.style.transition = "all 0.8s ease";

        thirdCardPara.style.transform = "translateY(0px)";
        thirdCardPara.style.transition = "all 0.8s ease";

        thirdCardTitle.style.transform = "translateY(0px)";
        thirdCardTitle.style.transition = "all 0.8s ease";

        thirdCardSpan.style.transform = "translateY(0px)";
        thirdCardPara.style.transition = 'all 0.8s ease';

        // Second Card 
        secondCard.style.height = "7rem";
        secondCard.style.transition = "all 0.8s ease";

        secondCardPara.style.transform = "translateY(500px)";
        secondCardPara.style.transition = "all 0.8s ease";

        secondCardTitle.style.transform = "translateY(100px)";
        secondCardTitle.style.transition = "all 0.8s ease";

        secondCardSpan.style.transform = "translateY(108px)";
        secondCardPara.style.transition = 'all 0.8s ease';

        // First Card
        firstCard.style.height = "7rem";
        firstCard.style.transition = "all 0.8s ease";

        firstCardPara.style.transform = "translateY(500px)";
        firstCardPara.style.transition = "all 0.8s ease";

        firstCardTitle.style.transform = "translateY(100px)";
        firstCardTitle.style.transition = "all 0.8s ease";

        firstCardSpan.style.transform = "translateY(108px)";
        firstCardSpan.style.transition = "all 0.8s ease";

        // Fourth Card
       fourthCard.style.height = "7rem";
       fourthCard.style.transition = "all 0.8s ease";

       fourthCardPara.style.transform = "translateY(500px)";
       fourthCardPara.style.transition = "all 0.8s ease";

       fourthCardTitle.style.transform = "translateY(100px)";
       fourthCardTitle.style.transition = "all 0.8s ease";

       fourthCardSpan.style.transform = "translateY(108px)";
       fourthCardSpan.style.transition = "all 0.8s ease";

    });

    /** Third Card Functionality  */
    fourthCard.addEventListener("click", () => {

        // Fourth Card
        fourthCard.style.height = "30rem";
        fourthCard.style.transition = "all 0.8s ease";

        fourthCardPara.style.transform = "translateY(0px)";
        fourthCardPara.style.transition = "all 0.8s ease";

        fourthCardTitle.style.transform = "translateY(0px)";
        fourthCardTitle.style.transition = "all 0.8s ease";

        fourthCardSpan.style.transform = "translateY(0px)";
        fourthCardPara.style.transition = 'all 0.8s ease';


        // Third Card 
        thirdCard.style.height = "7rem";
        thirdCard.style.transition = "all 0.8s ease";

        thirdCardPara.style.transform = "translateY(500px)";
        thirdCardPara.style.transition = "all 0.8s ease";

        thirdCardTitle.style.transform = "translateY(100px)";
        thirdCardTitle.style.transition = "all 0.8s ease";

        thirdCardSpan.style.transform = "translateY(108px)";
        thirdCardPara.style.transition = 'all 0.8s ease';

        // Second Card 
        secondCard.style.height = "7rem";
        secondCard.style.transition = "all 0.8s ease";

        secondCardPara.style.transform = "translateY(500px)";
        secondCardPara.style.transition = "all 0.8s ease";

        secondCardTitle.style.transform = "translateY(100px)";
        secondCardTitle.style.transition = "all 0.8s ease";

        secondCardSpan.style.transform = "translateY(108px)";
        secondCardPara.style.transition = 'all 0.8s ease';

        // First Card
        firstCard.style.height = "7rem";
        firstCard.style.transition = "all 0.8s ease";

        firstCardPara.style.transform = "translateY(500px)";
        firstCardPara.style.transition = "all 0.8s ease";

        firstCardTitle.style.transform = "translateY(100px)";
        firstCardTitle.style.transition = "all 0.8s ease";

        firstCardSpan.style.transform = "translateY(108px)";
        firstCardSpan.style.transition = "all 0.8s ease";

    });

}

