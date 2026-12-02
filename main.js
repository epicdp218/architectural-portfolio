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





// -----------------------------------------------------
//SCROLL ANIMATIONS
// IntersectionObserver tells us when an element scrolls
// into view. When it does we:
//   - add the "show" class (the CSS fades it in)
//   - fill a skill bar if it has data-width
//   - start a counter if it has data-target
// -----------------------------------------------------
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const el = entry.target;

      el.classList.add("show");

      if (el.dataset.width) {
        el.style.width = el.dataset.width;
      }
      if (el.dataset.target) {
        countUp(el);
      }

      observer.unobserve(el); // only animate once
    }
  });
}, { threshold: 0.2 });

// Other pages can call this for new elements (see projects.html)
function watchElement(el) {
  observer.observe(el);
}

// Watch everything with the class "reveal" or "count"
document.querySelectorAll(".reveal, .count").forEach(watchElement);


// -----------------------------------------------------
// NEWSLETTER FORM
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