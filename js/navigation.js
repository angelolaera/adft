// navigation.js - Logica di navigazione e menu mobile

function initNavigation() {
  const trigger = document.getElementById("menu-trigger");
  const nav = document.getElementById("header-nav");

  if (!trigger || !nav) return;

  trigger.addEventListener("click", () => {
    const open = trigger.getAttribute("aria-expanded") !== "true";
    trigger.setAttribute("aria-expanded", String(open));
    trigger.setAttribute(
      "aria-label",
      open ? "Chiudi navigazione" : "Apri navigazione"
    );
    nav.classList.toggle("open", open);
  });

  // Chiudi il menu quando si clicca un link
  const links = nav.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-label", "Apri navigazione");
      nav.classList.remove("open");
    });
  });

  // Chiudi il menu quando si clicca fuori
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !trigger.contains(e.target)) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-label", "Apri navigazione");
      nav.classList.remove("open");
    }
  });

  // Evita il salto dello scroll in cima quando il link LinkedIn è temporaneamente su href="#"
  document.querySelectorAll('.social-link[href="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
    });
  });
}
