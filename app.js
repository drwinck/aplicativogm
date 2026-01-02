const toggleButton = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

if (toggleButton && navLinks) {
  toggleButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const form = document.querySelector(".form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Reserva recebida! Entraremos em contato para confirmar.");
    form.reset();
  });
}
