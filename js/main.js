const mainContent = document.querySelector("#main-content");
const sectionPaths = [
  ["home", "sections/home/home.html"],
  ["about", "sections/about/about.html"],
  ["certificate", "sections/certificate/certificate.html"],
  ["projects", "sections/projects/projects.html"],
  ["contact", "sections/contact/contact.html"]
];

async function loadPortfolio() {
  try {
    const responses = await Promise.all(
      sectionPaths.map(([, path]) => fetch(path))
    );
    for (const response of responses) {
      if (!response.ok) throw new Error(`Unable to load ${response.url}`);
    }
    const fragments = await Promise.all(responses.map((response) => response.text()));
    mainContent.innerHTML = fragments.join("");
    setupRevealAnimations();
    setupActiveNavigation();
    setupSectionScripts();
  } catch (error) {
    mainContent.innerHTML = '<section class="section container"><h1>Unable to load portfolio</h1><p>Run this website through a local web server.</p></section>';
    console.error(error);
  }
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  elements.forEach((element) => observer.observe(element));
}

function setupActiveNavigation() {
  if (!("IntersectionObserver" in window)) return;
  const links = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

function setupSectionScripts() {
  sectionPaths.forEach(([name]) => {
    const script = document.createElement("script");
    script.src = `sections/${name}/${name}.js`;
    document.body.appendChild(script);
  });
}

const menuButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
});

loadPortfolio();
