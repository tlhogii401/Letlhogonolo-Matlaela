//
// ================= MOBILE MENU =================
//

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Optional: close menu when clicking a link (mobile UX improvement)
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


//
// ================= HERO SLIDESHOW =================
//

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

if (slides.length > 0) {

    // Make first slide visible immediately
    slides[currentSlide].classList.add("active");

    function changeSlide() {

        // Remove current slide
        slides[currentSlide].classList.remove("active");

        // Move to next slide
        currentSlide++;

        // Loop back to start
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        // Show next slide
        slides[currentSlide].classList.add("active");
    }

    // Change slide every 4 seconds
    setInterval(changeSlide, 4000);
}


//
// ================= OPTIONAL: FORM HANDLING =================
//

const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Simple feedback (you can later connect EmailJS or backend)
        alert("Message sent successfully!");

        form.reset();
    });
}