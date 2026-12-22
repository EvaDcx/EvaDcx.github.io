/* =========================================
   DEUXIÈME CERCLE — SCRIPT GLOBAL
========================================= */

const header = document.querySelector("header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("header nav");


/* 1. HEADER — RÉDUCTION AU SCROLL + CONTRASTE NOIR / BLANC */

function updateHeader() {

    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);

    // Repère ce qui se trouve sous le header pour passer le texte en blanc
    // au-dessus des sections sombres.
    const x = window.innerWidth / 2;
    const y = header.offsetHeight / 2;

    const previous = header.style.pointerEvents;
    header.style.pointerEvents = "none";
    const element = document.elementFromPoint(x, y);
    header.style.pointerEvents = previous;

    if (!element) return;

    header.classList.toggle(
        "header-light",
        Boolean(element.closest(".statement, footer, .dark-section, .project-panel"))
    );
}

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
updateHeader();


/* 2. MENU MOBILE */

function setMenu(open) {

    if (!header || !menuToggle) return;

    menuToggle.classList.toggle("active", open);
    header.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    document.body.style.overflow = open ? "hidden" : "";
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
        setMenu(!header.classList.contains("menu-open"));
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenu(false);
    });

    // Repasser en desktop referme le menu
    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) setMenu(false);
    });
}


/* 3. APPARITIONS AU SCROLL */

const revealElements = document.querySelectorAll(
    ".project-info, .statement .wrap, " +
    "#activities .wrap, .detail-copy, .activity-detail .wrap"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });

    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
