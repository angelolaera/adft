// scroll-deck.js - Animazione scroll deck della homepage

let destroyScrollDeck = () => {};

function initScrollDeck() {
  const deck = document.getElementById("projects-scroll-deck");
  if (!deck) return () => {};

  const sticky = deck.querySelector(".scroll-deck__sticky");
  const cards = [...deck.querySelectorAll(".scroll-deck__card")];
  const copies = [...deck.querySelectorAll(".scroll-deck__copy-item")];
  const counter = document.getElementById("scroll-deck-counter");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let frame = 0;

  const clamp = (value, min, max) =>
    Math.min(max, Math.max(min, value));

  const smoothstep = value => {
    const x = clamp(value, 0, 1);
    return x * x * (3 - 2 * x);
  };

  function render() {
    frame = 0;

    if (reducedMotion.matches) {
      cards.forEach(card => {
        card.style.transform = "";
        card.style.opacity = "";
        card.style.zIndex = "";
        card.dataset.interactive = "true";
        card.querySelector(".scroll-deck__project-button").tabIndex = 0;
      });

      copies.forEach(copy => {
        copy.style.opacity = "";
        copy.style.transform = "";
        copy.setAttribute("aria-hidden", "false");
      });

      if (counter) counter.textContent = "01 — 03";
      return;
    }

    const rect = deck.getBoundingClientRect();
    const mobile = window.innerWidth < 768;
    const stickyTop = sticky.getBoundingClientRect().top;

    /*
     * Il tratto utile comprende il percorso durante il quale
     * lo sticky resta fissato. Non cambia il funzionamento
     * del carosello: cambia solo la spaziatura tra sezioni.
     */
    const topOffset = window.innerHeight * .06;
    const travel = Math.max(1, rect.height - sticky.offsetHeight);
    const progress = clamp(
      (topOffset - rect.top) / travel,
      0,
      1
    );

    let position;
    if (progress <= 0.14) {
      position = 0;
    } else if (progress < 0.43) {
      position = smoothstep((progress - 0.14) / (0.43 - 0.14));
    } else if (progress <= 0.57) {
      position = 1;
    } else if (progress < 0.84) {
      position = 1 + smoothstep((progress - 0.57) / (0.84 - 0.57));
    } else {
      position = 2;
    }

    const gapY = mobile ? 24 : 48;
    const activeIndex = Math.min(2, Math.round(position));

    cards.forEach(card => {
      const index = Number(card.dataset.card);
      const distance = index - position;
      const button = card.querySelector(
        ".scroll-deck__project-button"
      );
      const active = index === activeIndex;

      card.style.zIndex = String(3 - index);
      card.style.opacity = "1";
      card.dataset.interactive = String(active);
      button.tabIndex = active ? 0 : -1;

      card.style.transform =
        `translate(-50%, calc(-50% + ${distance * 100}% + ${distance * gapY}px))`;
    });

    const outgoingTravel = mobile ? 64 : 110;
    const incomingTravel = mobile ? 42 : 70;

    copies.forEach(copy => {
      const index = Number(copy.dataset.copy);
      const distance = index - position;
      let opacity;
      let textOffsetY;

      if (distance < 0) {
        const leaving = smoothstep(-distance);
        opacity = 1 - leaving;
        textOffsetY = -outgoingTravel * leaving;
      } else {
        const entering = smoothstep(distance);
        opacity = 1 - entering;
        textOffsetY = incomingTravel * entering;
      }

      copy.style.opacity = String(opacity);
      copy.style.transform =
        `translateY(calc(-50% + ${textOffsetY}px))`;

      copy.setAttribute(
        "aria-hidden",
        String(index !== Math.round(position))
      );
    });

    if (counter) {
      counter.textContent =
        `${String(activeIndex + 1).padStart(2, "0")} — 03`;
    }
  }

  function requestRender() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestRender);
  reducedMotion.addEventListener("change", requestRender);
  requestRender();

  destroyScrollDeck = () => {
    window.removeEventListener("scroll", requestRender);
    window.removeEventListener("resize", requestRender);
    reducedMotion.removeEventListener("change", requestRender);
    if (frame) cancelAnimationFrame(frame);
  };

  return destroyScrollDeck;
}
