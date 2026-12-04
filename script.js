// set current year in the footer
const yearEl = document.querySelector(".year");
yearEl.textContent = new Date().getFullYear();

// mobile navigation
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

function setNavOpen(open) {
    headerEl.classList.toggle("nav-open", open);
    btnNavEl.setAttribute("aria-expanded", open);
    btnNavEl.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

btnNavEl.addEventListener("click", function () {
    setNavOpen(!headerEl.classList.contains("nav-open"));
});

// close the mobile menu after a nav link is clicked
document.querySelectorAll(".main-nav-list a").forEach(function (link) {
    link.addEventListener("click", function () {
        setNavOpen(false);
    });
});

// sticky navigation
const sectionHeroEl = document.querySelector(".section-hero");
const obs = new IntersectionObserver(
    function (entries) {
        const ent = entries[0];
        document.body.classList.toggle("sticky", !ent.isIntersecting);
    },
    {
        root: null,
        threshold: 0,
        rootMargin: "-80px",
    }
);
obs.observe(sectionHeroEl);

// sign-up form: show a thank-you message instead of reloading the page
const formEl = document.querySelector(".cta-form");
formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    formEl.querySelector(".form-message").hidden = false;
    formEl.reset();
});
