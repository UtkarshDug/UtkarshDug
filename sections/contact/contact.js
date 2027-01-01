const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", () => {
    const note = contactForm.querySelector(".form-note");
    if (note) note.textContent = "Opening your email application...";
  });
}
