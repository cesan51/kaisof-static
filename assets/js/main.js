const WHATSAPP_NUMBER = "573223823977";
const WHATSAPP_MESSAGE = "Hola, estoy interesado en conocer más sobre tus servicios de desarrollo de software.";

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const url = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  url.searchParams.set("text", WHATSAPP_MESSAGE);
  link.href = url.toString();
});

document.querySelectorAll("[data-phone]").forEach((link) => {
  link.href = `tel:+${WHATSAPP_NUMBER}`;
  link.textContent = "+57 322 382 3977";
});

const year = document.getElementById("current-year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const revealSections = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealSections.length && !prefersReducedMotion) {
  document.documentElement.classList.add("js-motion");
}

const sectionLinks = [...document.querySelectorAll('.navigation a[href^="#"]')];
const navigableSections = sectionLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);

const updateScrollState = () => {
  const activationPoint = window.innerHeight * 0.38;
  const scrollDistance = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = scrollDistance > 0
    ? Math.min(window.scrollY / scrollDistance, 1)
    : 0;
  document.querySelector(".site-header")?.style.setProperty("--scroll-progress", scrollProgress);

  if (!prefersReducedMotion) {
    revealSections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) {
        section.classList.add("is-visible");
      }
    });
  }

  const active = navigableSections.find(({ section }) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= activationPoint && bounds.bottom > activationPoint;
  });

  navigableSections.forEach(({ link, section }) => {
    if (active?.section === section) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();
