function initInteractions() {
  // Card Metodo (process-card): attivazione su hover (mouseenter), focus e click
  const processCards = document.querySelectorAll(".process-card");
  processCards.forEach(card => {
    const activate = () => {
      processCards.forEach(item => item.setAttribute("aria-pressed", "false"));
      card.setAttribute("aria-pressed", "true");
    };
    card.addEventListener("mouseenter", activate);
    card.addEventListener("focus", activate);
    card.addEventListener("click", activate);
  });

  // Accordion soci nella Homepage: espansione al passaggio del mouse (hover / mouseenter)
  const peopleCards = document.querySelectorAll(".people-accordion .person-card");
  peopleCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      peopleCards.forEach(c => c.classList.remove("is-active"));
      card.classList.add("is-active");
    });
    card.addEventListener("focus", () => {
      peopleCards.forEach(c => c.classList.remove("is-active"));
      card.classList.add("is-active");
    });
  });

  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      document.querySelectorAll(".filter").forEach(item => {
        item.setAttribute("aria-pressed", String(item === button));
      });

      document.querySelectorAll(".photo-card").forEach(card => {
        card.hidden =
          category !== "Tutti" &&
          card.dataset.category !== category;
      });
    });
  });

  // Reindirizza da scroll deck a pagina singola se presente (es. demo projects)
  document.querySelectorAll(
    ".scroll-deck__project-button"
  ).forEach(button => {
    button.addEventListener("click", () => {
      window.location.href = `progetto.html`; // Per demo indirizza all'unica scheda generata
    });
  });

  // Inizializza galleria progetto se presente
  initProjectGallery();

  // Inizializza modale soci nella pagina team.html se presente
  initTeamModal();

  // Inizializza accordion competenze nella pagina servizi.html se presente
  initServicesAccordion();

  // Inizializza carosello e orbita planetaria del metodo nella pagina servizi.html se presente
  initMethodPlanetary();
}

/**
 * Galleria interattiva della scheda progetto (progetto.html)
 * Gestisce l'immagine in primo piano, le miniature laterali e i pulsanti Avanti / Indietro.
 */
function initProjectGallery() {
  const gallery = document.querySelector(".project-gallery-card");
  if (!gallery) return;

  const featuredImg = document.getElementById("gallery-featured-img");
  const thumbs = gallery.querySelectorAll(".gallery-thumb");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");

  if (!featuredImg || thumbs.length === 0) return;

  let currentIndex = 0;

  function updateGallery(index) {
    if (index < 0) {
      currentIndex = thumbs.length - 1;
    } else if (index >= thumbs.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    const activeThumb = thumbs[currentIndex];
    if (!activeThumb) return;

    const newSrc = activeThumb.getAttribute("data-full") || activeThumb.querySelector("img")?.src;
    const newAlt = activeThumb.querySelector("img")?.alt || "Fotografia del progetto";

    // Transizione con dissolvenza morbida
    featuredImg.style.opacity = "0.2";
    setTimeout(() => {
      featuredImg.src = newSrc;
      featuredImg.alt = newAlt;
      featuredImg.style.opacity = "1";
    }, 140);

    thumbs.forEach((thumb, i) => {
      const isActive = i === currentIndex;
      thumb.classList.toggle("is-active", isActive);
      thumb.setAttribute("aria-selected", String(isActive));
    });

    activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      updateGallery(index);
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      updateGallery(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      updateGallery(currentIndex - 1);
    });
  }

  // Scorri con frecce tastiera
  gallery.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      updateGallery(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      updateGallery(currentIndex - 1);
    }
  });
}

/**
 * Modale interattivo soci del team (team.html)
 * Gestisce l'apertura con animazione fluida, la popolazione dinamica dei dati,
 * la chiusura tramite pulsante, click sul backdrop e tasto Escape.
 */
function initTeamModal() {
  const modal = document.getElementById("team-modal");
  if (!modal) return;

  const closeBtn = modal.querySelector(".modal-close-btn");
  const modalName = modal.querySelector(".modal-partner-name");
  const modalRole = modal.querySelector(".modal-partner-role");
  const modalBio = modal.querySelector(".modal-partner-bio");
  const modalImg = modal.querySelector(".modal-partner-img");
  const modalCerts = modal.querySelector("#modal-partner-certs");

  const partnersData = {
    "alessandro-ansaldi": {
      name: "Alessandro Ansaldi",
      role: "Ingegneria civile, direzione lavori e coordinamento",
      bio: [
        "Ingegnere civile con consolidata esperienza nella direzione dei lavori, nel coordinamento della sicurezza e nella gestione integrata di commesse complesse per committenze pubbliche e private.",
        "Ha guidato interventi infrastrutturali, riqualificazioni edili e progetti strutturali multidisciplinari, garantendo rigore esecutivo, controllo dei tempi e rispetto degli standard normativi e qualitativi.",
        "Socio fondatore di ADFT Ingegneria."
      ],
      image: "./assets/images/alessandro.png",
      certifications: [
        {
          name: "ISO 9001:2015",
          desc: "Sistema di Gestione per la Qualità — Progettazione e Direzione Lavori",
          icon: "./assets/images/certs/iso-9001.svg"
        },
        {
          name: "ISO 45001:2018",
          desc: "Salute e Sicurezza sul Lavoro — Coordinamento Sicurezza nei Cantieri",
          icon: "./assets/images/certs/iso-45001.svg"
        }
      ]
    },
    "domenico-putignano": {
      name: "Domenico Putignano",
      role: "Ingegneria strutturale e project management",
      bio: [
        "Ingegnere edile, iscritto all’Ordine degli Ingegneri della Provincia di Torino dal 2021, opera nella progettazione strutturale, nelle verifiche e nella gestione tecnica delle commesse.",
        "Ha partecipato allo sviluppo di progetti complessi all’interno di gruppi di lavoro strutturati, collaborando alle attività di progettazione, supporto alla direzione lavori e coordinamento interdisciplinare, anche attraverso la metodologia BIM. Possiede la certificazione ISIPM in project management e contribuisce a integrare sviluppo tecnico, organizzazione delle informazioni e controllo del processo progettuale.",
        "Ordine degli Ingegneri della Provincia di Torino — n. 14470"
      ],
      image: "./assets/images/domenicoputignano.png",
      certifications: [
        {
          name: "ISIPM-Base®",
          desc: "Istituto Italiano di Project Management — Qualificazione Nazionale",
          icon: "./assets/images/certs/isipm-base.svg"
        },
        {
          name: "ISO 9001:2015",
          desc: "Sistema di Gestione per la Qualità — Progettazione Strutturale",
          icon: "./assets/images/certs/iso-9001.svg"
        },
        {
          name: "ISO 19650:2018",
          desc: "Gestione Informativa e Modellazione BIM delle Costruzioni",
          icon: "./assets/images/certs/iso-19650.svg"
        }
      ]
    },
    "fabrizio-origlia": {
      name: "Fabrizio Origlia",
      role: "Impianti meccanici, tecnologici e sicurezza",
      bio: [
        "Ingegnere specializzato nella progettazione di impianti meccanici, tecnologici ed efficientamento energetico, con profonda esperienza nei quadri normativi di sicurezza e prevenzione incendi.",
        "Coordina la progettazione impiantistica avanzata per edifici complessi, strutture sanitarie e complessi industriali, integrando sostenibilità ambientale e soluzioni tecnologiche d’avanguardia.",
        "Socio fondatore di ADFT Ingegneria."
      ],
      image: "./assets/images/fabrizio.png",
      certifications: [
        {
          name: "ISO 9001:2015",
          desc: "Sistema di Gestione per la Qualità — Progettazione Impianti",
          icon: "./assets/images/certs/iso-9001.svg"
        },
        {
          name: "ISO 50001:2018",
          desc: "Sistema di Gestione dell'Energia ed Efficienza Impiantistica",
          icon: "./assets/images/certs/iso-50001.svg"
        },
        {
          name: "ISO 14001:2015",
          desc: "Sistema di Gestione Ambientale e Sostenibilità",
          icon: "./assets/images/certs/iso-14001.svg"
        }
      ]
    },
    "tomaso-sabatini": {
      name: "Tomaso Sabatini",
      role: "Coordinamento interdisciplinare e BIM management",
      bio: [
        "Ingegnere esperto in digitalizzazione dei processi costruttivi, modellazione e coordinamento BIM per progetti di elevata complessità tecnica.",
        "Gestisce l’integrazione tra le diverse discipline specialistiche, ottimizzando i flussi informativi tra committenza, progettisti ed esecutori per minimizzare interferenze e massimizzare l’efficienza realizzativa.",
        "Socio fondatore di ADFT Ingegneria."
      ],
      image: "./assets/images/tomaso.png",
      certifications: [
        {
          name: "ISO 19650:2018",
          desc: "Building Information Modelling — Gestione Informativa e Processi BIM",
          icon: "./assets/images/certs/iso-19650.svg"
        },
        {
          name: "ISO 9001:2015",
          desc: "Sistema di Gestione per la Qualità — Coordinamento di Processo",
          icon: "./assets/images/certs/iso-9001.svg"
        }
      ]
    }
  };

  let lastFocusedElement = null;

  function openModal(id, triggerElement) {
    const data = partnersData[id];
    if (!data) return;

    lastFocusedElement = triggerElement || document.activeElement;

    modalName.textContent = data.name;
    modalRole.textContent = data.role;
    modalImg.src = data.image;
    modalImg.alt = data.name;

    const modalVisual = modal.querySelector(".modal-card-visual");
    if (modalVisual) {
      if (id === "alessandro-ansaldi") {
        modalVisual.classList.add("modal-card-visual--alessandro");
      } else {
        modalVisual.classList.remove("modal-card-visual--alessandro");
      }
    }

    modalBio.innerHTML = data.bio.map(paragraph => `<p>${paragraph}</p>`).join("");

    if (modalCerts) {
      if (data.certifications && data.certifications.length > 0) {
        modalCerts.innerHTML = data.certifications.map(cert => `
          <div class="cert-badge-item" title="${cert.name} — ${cert.desc}" tabindex="0" role="img" aria-label="${cert.name}: ${cert.desc}">
            <img src="${cert.icon}" alt="${cert.name}" width="58" height="58" loading="lazy">
          </div>
        `).join("");
        modalCerts.style.display = "flex";
      } else {
        modalCerts.innerHTML = "";
        modalCerts.style.display = "none";
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 50);
    }
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".team-cards-grid .person-card").forEach(card => {
    const partnerId = card.dataset.partner;
    if (!partnerId) return;

    card.addEventListener("click", () => {
      openModal(partnerId, card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(partnerId, card);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/**
 * Accordion interattivo per la sezione Competenze e Servizi (servizi.html)
 * Animazione fluida 0.6s ease-out (stile FAQ zeroCO2) con transizione
 * simultanea di altezza, colore/sfondo e rotazione freccia a 180deg.
 */
function initServicesAccordion() {
  const items = document.querySelectorAll(".services-accordion-item");
  if (!items.length) return;

  function closeItem(item) {
    const trigger = item.querySelector(".services-accordion-trigger");
    const body = item.querySelector(".services-accordion-body");
    if (!body) return;

    body.style.height = `${body.scrollHeight}px`;
    void body.offsetHeight; // Forza reflow per avviare la transizione da altezza corrente a 0

    item.classList.remove("is-open");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    body.style.height = "0px";
  }

  function openItem(item) {
    const trigger = item.querySelector(".services-accordion-trigger");
    const body = item.querySelector(".services-accordion-body");
    if (!body) return;

    item.classList.add("is-open");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    body.style.height = `${body.scrollHeight}px`;
  }

  items.forEach(item => {
    const trigger = item.querySelector(".services-accordion-trigger");
    const body = item.querySelector(".services-accordion-body");
    if (!trigger || !body) return;

    // Stato iniziale
    if (item.classList.contains("is-open")) {
      body.style.height = "auto";
    } else {
      body.style.height = "0px";
    }

    body.addEventListener("transitionend", (e) => {
      if (e.propertyName === "height" && item.classList.contains("is-open")) {
        body.style.height = "auto";
      }
    });

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      // Chiudi con animazione fluida (0.6s ease-out) tutti gli altri item aperti
      items.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains("is-open")) {
          closeItem(otherItem);
        }
      });

      // Alterna lo stato dell'item selezionato
      if (isOpen) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });
}
 
 /**
  * Carosello Fasi Metodo & Orbita Planetaria Sincronizzata (servizi.html)
  * Gestisce la transizione fade tra i 4 step e la rotazione fluida
  * dei pianeti lungo l'anello orbitale concentrico.
  */
 function initMethodPlanetary() {
   const section = document.querySelector(".method-planetary-section");
   if (!section) return;
 
   const slides = section.querySelectorAll(".method-slide");
   const planets = section.querySelectorAll(".method-planet, .method-planet-overlay-tag");
   const dots = section.querySelectorAll(".method-step-dot");
   const prevBtn = document.getElementById("method-prev-btn");
   const nextBtn = document.getElementById("method-next-btn");
   const orbitRing = document.getElementById("method-orbit-ring");
 
   if (!slides.length) return;
 
   let currentStep = 0;
   let currentAngle = 0; // Gradi di rotazione accumulati per rotazione senza scatti
   const totalSteps = slides.length;
 
   function goToStep(targetIndex, direction = 0) {
     if (targetIndex < 0) {
       targetIndex = totalSteps - 1;
     } else if (targetIndex >= totalSteps) {
       targetIndex = 0;
     }
 
     if (targetIndex === currentStep && direction === 0) return;
 
     // Calcolo rotazione continua: ogni step in avanti ruota di -90deg
     if (direction !== 0) {
       currentAngle += direction * -90;
     } else {
       let diff = targetIndex - currentStep;
       // Percorso più breve per selezione diretta
       if (diff > 2) diff -= 4;
       if (diff < -2) diff += 4;
       currentAngle += diff * -90;
     }
 
     currentStep = targetIndex;
 
     // 1. Ruota l'anello dell'orbita attorno al nucleo PROGETTO
     if (orbitRing) {
       orbitRing.style.setProperty("--orbit-angle", `${currentAngle}deg`);
     }
 
     // 2. Aggiorna lo stato dei pianeti (ingrandimento, luce bordeaux e pulsazione)
     planets.forEach(planet => {
       const step = parseInt(planet.dataset.step, 10);
       const isActive = step === currentStep;
       planet.classList.toggle("is-active", isActive);
       planet.setAttribute("aria-selected", String(isActive));
     });
 
     // 3. Aggiorna le slide con effetto fade morbido
     slides.forEach(slide => {
       const step = parseInt(slide.dataset.step, 10);
       const isActive = step === currentStep;
       slide.classList.toggle("is-active", isActive);
     });
 
     // 4. Aggiorna i pulsanti numerici della paginazione (01, 02, 03, 04)
     dots.forEach(dot => {
       const index = parseInt(dot.dataset.index, 10);
       const isActive = index === currentStep;
       dot.classList.toggle("is-active", isActive);
       dot.setAttribute("aria-selected", String(isActive));
     });

     // 5. Sincronizza con il sistema planetario 3D (Three.js)
     if (typeof window.setMethod3DStep === "function") {
       window.setMethod3DStep(currentStep);
     }
   }

   // Esponi globalmente per consentire ai click 3D (Raycaster) di avanzare il carosello
   window.goToMethodStep = (index) => goToStep(index);

   // Pulsante Prossimo Step
   if (nextBtn) {
     nextBtn.addEventListener("click", () => {
       goToStep(currentStep + 1, 1);
     });
   }
 
   // Pulsante Step Precedente
   if (prevBtn) {
     prevBtn.addEventListener("click", () => {
       goToStep(currentStep - 1, -1);
     });
   }
 
   // Click sui numeri 01, 02, 03, 04
   dots.forEach(dot => {
     dot.addEventListener("click", () => {
       const index = parseInt(dot.dataset.index, 10);
       goToStep(index);
     });
   });
 
   // Click diretto sui pianeti lungo la circonferenza
   planets.forEach(planet => {
     planet.addEventListener("click", () => {
       const step = parseInt(planet.dataset.step, 10);
       goToStep(step);
     });
   });
 
   // Navigazione con frecce tastiera
   const panel = section.querySelector(".method-carousel-panel");
   if (panel) {
     panel.setAttribute("tabindex", "0");
     panel.addEventListener("keydown", (e) => {
       if (e.key === "ArrowRight") {
         e.preventDefault();
         goToStep(currentStep + 1, 1);
       } else if (e.key === "ArrowLeft") {
         e.preventDefault();
         goToStep(currentStep - 1, -1);
       }
     });
 
     // Supporto touch swipe su mobile
     let touchStartX = 0;
     panel.addEventListener("touchstart", (e) => {
       touchStartX = e.changedTouches[0].screenX;
     }, { passive: true });
 
     panel.addEventListener("touchend", (e) => {
       const touchEndX = e.changedTouches[0].screenX;
       const swipeDistance = touchEndX - touchStartX;
       if (Math.abs(swipeDistance) > 40) {
         if (swipeDistance < 0) {
           goToStep(currentStep + 1, 1); // Swipe verso sinistra -> prossimo
         } else {
           goToStep(currentStep - 1, -1); // Swipe verso destra -> precedente
         }
       }
     }, { passive: true });
   }
 }



