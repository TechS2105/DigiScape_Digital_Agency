let callToActionSection = document.querySelector(".home_call_to_action_section"); // Call To Action Section 
let callToActionOverlay = document.querySelector(".home_call_to_action_overlay"); // Call To Action Section Overlay
let callToActionButton = document.querySelector(".home_call_to_action_button button"); // Call To Action Button

if (window.innerWidth > 480) {
    
    callToActionOverlay.style.transform = "translateY(1000px)";
    callToActionButton.style.transform = "scale(0) translate(-50%, -50%)";
    callToActionButton.style.position = "absolute";
    callToActionButton.style.left = "50%";
    callToActionButton.style.opacity = "0";

    callToActionSection.addEventListener("mouseover", () => {
      callToActionOverlay.style.transform = "translateY(0px)";
      callToActionOverlay.style.transition = "all 0.8s ease";
      callToActionOverlay.style.borderRadius = "0px";
      callToActionOverlay.style.opacity = "1";
      callToActionButton.style.transform = "scale(1) translate(-50%, -50%)";
      callToActionButton.style.position = "absolute";
      callToActionButton.style.left = "50%";
      callToActionButton.style.transition = "all 0.8s ease 0.3s";
      callToActionButton.style.opacity = "1";
    });

    callToActionSection.addEventListener("mouseout", () => {
      callToActionOverlay.style.transform = "translateY(1000px)";
      callToActionOverlay.style.borderRadius = "50px";
      callToActionOverlay.style.transition = "all 0.8s ease 0.3s";
      callToActionOverlay.style.opacity = "0";
      callToActionButton.style.transform = "scale(0) translate(-50%, -50%)";
      callToActionButton.style.position = "absolute";
      callToActionButton.style.left = "50%";
      callToActionButton.style.transition = "all 0.8s ease";
      callToActionButton.style.opacity = "0";
    });

}