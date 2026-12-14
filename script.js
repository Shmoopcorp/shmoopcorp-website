const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuButton = document.querySelector("[data-menu-button]");
const menuLinks = document.querySelectorAll("[data-menu-link]");
const dialog = document.querySelector("[data-dialog]");
const contactButton = document.querySelector("[data-contact-button]");
const dialogClose = document.querySelector("[data-dialog-close]");
const form = document.querySelector("[data-form]");

const closeMenu = () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
};

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) closeMenu();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

contactButton.addEventListener("click", () => dialog.showModal());
dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll("[data-camera]").forEach((camera) => {
  camera.addEventListener("click", () => {
    const isActive = camera.classList.toggle("active");
    camera.setAttribute("aria-pressed", String(isActive));
  });
});

document.querySelectorAll("[data-capability-button]").forEach((button) => {
  button.addEventListener("click", () => {
    const article = button.closest(".capability");
    const detail = article.querySelector(".capability-detail");
    const isOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));
    detail.hidden = isOpen;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Website inquiry from ${data.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nOrganization: ${data.get("organization")}\nEmail: ${data.get("email")}\n\nRequirements:\n${data.get("message")}`
  );
  window.location.href = `mailto:Shmoopcorp@gmail.com?subject=${subject}&body=${body}`;
});
