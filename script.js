const menu = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".navbar__menu");

menu.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const partnerForm = document.getElementById('partnerForm');
const formMessage = document.getElementById('formMessage');

partnerForm.addEventListener('submit', function(e) {
  e.preventDefault(); // prevent page reload

  // Simple front-end confirmation
  formMessage.textContent = "Thank you! Your message has been submitted.";
  partnerForm.reset();
});