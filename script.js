/* =========================================================
   DILIP KUMAR PORTFOLIO
   JavaScript
========================================================= */


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navMenu.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Close mobile menu when clicking a link */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ================= SKILL BAR ANIMATION ================= */

const progressBars =
    document.querySelectorAll(".progress-bar");


const skillSection =
    document.getElementById("skills");


let skillsAnimated = false;


function animateSkills() {

    if (skillsAnimated) return;

    const sectionPosition =
        skillSection.getBoundingClientRect().top;

    const screenPosition =
        window.innerHeight * 0.8;


    if (sectionPosition < screenPosition) {

        progressBars.forEach(bar => {

            const width =
                bar.getAttribute("data-width");

            bar.style.width = width;

        });

        skillsAnimated = true;

    }

}


window.addEventListener("scroll", animateSkills);


/* ================= BACK TO TOP ================= */

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ================= CURRENT YEAR ================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(
        ".info-card, .education-card, .project-card, .cert-card, .timeline-card"
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

});


function revealOnScroll() {

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;


        if (elementTop < windowHeight - 80) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0)";

        }

    });

}


window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);


/* ================= NAVBAR SHADOW ================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 10px 40px rgba(0,0,0,0.35)";

    } else {

        navbar.style.boxShadow = "none";

    }

});