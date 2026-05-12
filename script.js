window.addEventListener("scroll", function(){

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.background = "rgba(253,246,234,0.95)";
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.08)";

  }else{

    navbar.style.background = "transparent";
    navbar.style.boxShadow = "none";

  }

});


/* FADE ANIMATION */

const cards = document.querySelectorAll(
  ".card, .ingredient-card, .gallery-container img"
);

window.addEventListener("scroll", reveal);

function reveal(){

  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < triggerBottom){

      card.classList.add("show");

    }

  });

}