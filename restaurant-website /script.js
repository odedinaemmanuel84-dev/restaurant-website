// MOBILE MENU
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");

  if(navbar.classList.contains("active")){
    menuBtn.classList.remove("fa-bars");
    menuBtn.classList.add("fa-xmark");
  } else{
    menuBtn.classList.remove("fa-xmark");
    menuBtn.classList.add("fa-bars");
  }
});

// CLOSE MENU WHEN LINK IS CLICKED
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuBtn.classList.remove("fa-xmark");
    menuBtn.classList.add("fa-bars");
  });
});

// SCROLL HEADER EFFECT
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if(window.scrollY > 50){
    header.style.background = "#111";
  } else{
    header.style.background = "rgba(0,0,0,0.6)";
  }
});

// SIMPLE FADE ANIMATION
const cards = document.querySelectorAll(
  ".feature-card, .menu-card, .review-card, .gallery-container img"
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }

  });

}, {
  threshold: 0.2
});

cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.8s ease";

  observer.observe(card);
});

// CONTACT FORM
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Your reservation has been submitted successfully!");
});
