/* ===========================
   TYPING ANIMATION
=========================== */

const texts = [
    "MBA Graduate",
    "HR Professional",
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === texts.length) {
        count = 0;
    }

    currentText = texts[count];

    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if (letter.length === currentText.length) {

        count++;

        index = 0;

        setTimeout(type, 1500);

    } else {

        setTimeout(type, 120);

    }

})();


/* ===========================
   SCROLL REVEAL
=========================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});


/* ===========================
   ACTIVE NAVIGATION
=========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ===========================
   NAVBAR BACKGROUND
=========================== */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background = "rgba(15,23,42,0.95)";
        nav.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";

    } else {

        nav.style.background = "rgba(255,255,255,0.08)";
        nav.style.boxShadow = "none";

    }

});


/* ===========================
   HERO IMAGE ROTATION
=========================== */

const profile = document.querySelector(".hero-image img");

if (profile) {

    profile.addEventListener("mousemove", () => {

        profile.style.transform = "scale(1.05) rotate(3deg)";
        profile.style.transition = "0.3s";

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform = "scale(1) rotate(0deg)";

    });

}


/* ===========================
   BUTTON RIPPLE EFFECT
=========================== */

document.querySelectorAll(".btn").forEach((button) => {

    button.addEventListener("click", function (e) {

        let ripple = document.createElement("span");

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* ===========================
   SKILLS HOVER EFFECT
=========================== */

document.querySelectorAll(".skills span").forEach((skill) => {

    skill.addEventListener("mouseover", () => {

        skill.style.transform = "translateY(-10px) scale(1.1)";
        skill.style.transition = "0.3s";

    });

    skill.addEventListener("mouseout", () => {

        skill.style.transform = "translateY(0) scale(1)";

    });

});


/* ===========================
   SMOOTH SCROLL
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});


/* ===========================
   PAGE LOADER EFFECT
=========================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 1s";

        document.body.style.opacity = "1";

    }, 200);

});