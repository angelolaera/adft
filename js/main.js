// main.js - Entry point principale

const ICONS = {
  arrow: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false"><path d="M2 9h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5"/></svg>`,
  diagonalArrow: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false"><path d="M16 64 64 16M31 16h33v33" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

document.addEventListener("DOMContentLoaded", () => {
  if (typeof initNavigation === "function") {
    initNavigation();
  }
  
  if (typeof initScrollDeck === "function") {
    initScrollDeck();
  }
  
  if (typeof initInteractions === "function") {
    initInteractions();
  }
});
