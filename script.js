// =========================
// WELCOME MESSAGE
// =========================

console.log("Welcome to Gabriel Nguta's Portfolio!");


// =========================
// NAVIGATION ACTIVE LINKS
// =========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =========================
// SCROLL ANIMATIONS
// =========================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


sections.forEach(section => {

    observer.observe(section);

});


// =========================
// AUTOMATIC FOOTER YEAR
// =========================

const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Gabriel Nguta. All Rights Reserved.`;