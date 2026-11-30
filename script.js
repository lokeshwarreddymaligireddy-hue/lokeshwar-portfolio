
/* ==========================================
   LOKESHWAR REDDY - PORTFOLIO JAVASCRIPT
========================================== */


/* 1. SECTION SCROLL ANIMATIONS */

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

} else {

    sections.forEach((section) => {
        section.classList.add("visible");
    });

}


/* 2. ACTIVE NAVIGATION HIGHLIGHT */

const navLinks = document.querySelectorAll(".nav-links a");

const pageSections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    pageSections.forEach((section) => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* 3. HERO HEADING ANIMATION */

const heroHeading = document.querySelector(".hero h1");

if (heroHeading) {
    heroHeading.classList.add("animated-heading");
}


/* 4. AUTOMATIC FOOTER YEAR */

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Lokeshwar Reddy. All rights reserved.`;

}


/* 5. PROFILE IMAGE FALLBACK */

const profileImage = document.querySelector(".profile-photo");

if (profileImage) {

    profileImage.addEventListener("error", () => {

        profileImage.alt = "Profile photograph could not be loaded";

        console.error(
            "Profile image not found. Check lokeshwar-profile.jpeg."
        );

    });

}


/* 6. NAVIGATION CLICK EFFECT */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

console.log("Lokeshwar Reddy Portfolio Loaded Successfully!");
