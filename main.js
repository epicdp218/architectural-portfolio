// =====================================================
// main.js  -  simple JavaScript shared by all 3 pages
// Each section below does ONE small job.
// =====================================================

// Tell the page JavaScript is running (the CSS uses this
// so content is never hidden if JavaScript fails to load)
document.body.classList.add("js-on");


// -----------------------------------------------------
// 1. MOBILE MENU
// Clicking the MENU button shows / hides the mobile links.
// "hidden" is a Tailwind class (display: none).
// -----------------------------------------------------
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});


// -----------------------------------------------------
// 2. SCROLL PROGRESS BAR
// The thin bar at the top grows as you scroll down.
// -----------------------------------------------------
const progressBar = document.getElementById("progress");

window.addEventListener("scroll", function () {
  const scrolled = window.scrollY;
  const totalHeight = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / totalHeight) * 100 + "%";
});







// Other pages can call this for new elements (see projects.html)
function watchElement(el) {
  observer.observe(el);
}

// Watch everything with the class "reveal" or "count"
document.querySelectorAll(".reveal, .count").forEach(watchElement);


// -----------------------------------------------------
// 5. NEWSLETTER FORM
// Check the email and show a message.
// -----------------------------------------------------
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  if (newsletterEmail.value.includes("@")) {
    newsletterMessage.textContent = "THANKS FOR SUBSCRIBING!";
    newsletterForm.reset();
  } else {
    newsletterMessage.textContent = "PLEASE ENTER A VALID EMAIL.";
  }
})