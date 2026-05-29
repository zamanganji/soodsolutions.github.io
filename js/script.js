// ===========================
// Reveal animation
// ===========================

const revealItems =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "active"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );

revealItems.forEach(item =>
    observer.observe(item)
);



// ===========================
// Mobile menu
// ===========================

const menuBtn =
    document.querySelector(".menu-btn");

const navLinks =
    document.querySelector(".nav-links");


menuBtn.addEventListener(
    "click",

    () => {

        navLinks.classList.toggle("open");

        menuBtn.textContent =
            navLinks.classList.contains("open")
                ? "×"
                : "☰";

    }

);



// ===========================
// Navbar scroll effect
// ===========================

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",

    () => {

        if (window.scrollY > 30) {

            navbar.style.background =
                "rgba(15,19,14,.95)";

            navbar.style.boxShadow =
                "0 20px 60px rgba(0,0,0,.35)";

        }

        else {

            navbar.style.background =
                "rgba(15,19,14,.78)";

            navbar.style.boxShadow =
                "none";

        }

    }

);


// ===========================
// Very subtle hero movement
// ===========================

const titles = document.querySelectorAll("h1, h2");

let targetScroll = 0;
let currentScroll = 0;

window.addEventListener("scroll", () => {
    targetScroll = window.scrollY;
});

function animateTitles() {

    currentScroll +=
        (targetScroll - currentScroll) * 0.08;

    titles.forEach(title => {

        let move =
            title.tagName === "H1"
                ? currentScroll * -0.03
                : currentScroll * -0.018;


        // limit movement
        move = Math.max(move, -35);

        title.style.transform =
            `translateY(${move}px)`;

    });

    requestAnimationFrame(
        animateTitles
    );
}

animateTitles();


// ===========================
// Card hover glow
// ===========================

const cards =
    document.querySelectorAll(
        ".product-card, .step"
    );


cards.forEach(card => {

    card.addEventListener(
        "mousemove",

        e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;


            card.style.background =
                `radial-gradient(circle at ${x}px ${y}px,rgba(215,255,115,.14),
                transparent 34%),
                linear-gradient(180deg,rgba(244,255,244,.085), rgba(244,255,244,.035))`;
        });


    card.addEventListener(
        "mouseleave",

        () => {

            card.style.background = `linear-gradient(180deg,rgba(244,255,244,.085),rgba(244,255,244,.035))`;

        });

});