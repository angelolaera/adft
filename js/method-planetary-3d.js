/**
 * ADFT - Sistema Planetario 3D Interattivo (Three.js)
 * Sezione Metodo in servizi.html
 * 
 * Caratteristiche:
 * - Rendering WebGL 3D a 60fps con trasparenza alpha integrata
 * - Orbite concentriche architettoniche con tracciati luminosi e pulviscolo cosmico
 * - 4 Pianeti 3D con materiali metallici e illuminazione in tempo reale
 * - Punto luce dinamico (PointLight) e alone di glow sul pianeta attivo
 * - Rotazione orbitale continua dei pianeti lungo l'anello esterno
 * - Tilt e parallasse prospettico 3D al movimento del mouse
 * - Etichette HTML proiettate in tempo reale coordinate con lo spazio 3D
 * - Interazione bidirezionale con il carosello delle fasi metodologiche
 */

(function () {
  'use strict';

  function initPlanetary3D() {
    const stage = document.getElementById('method-orbit-stage');
    if (!stage || typeof THREE === 'undefined') return;

    // Colori Brand ADFT
    const COLOR_BRAND = 0x681223;       // Bordeaux scuro (#681223)
    const COLOR_BRAND_LIGHT = 0x8B182F; // Bordeaux vivo (#8B182F)
    const COLOR_ACCENT = 0xDEC5C5;      // Rosa tenue/metallo (#DEC5C5)
    const COLOR_INACTIVE = 0xADADAD;    // Grigio perla (#ADADAD)
    const COLOR_TRACK = 0x681223;       // Binario orbita

    // ── 1. Setup Three.js: Scena, Camera e Renderer ─────────────────────────
    let width = stage.clientWidth || 620;
    let height = stage.clientHeight || 620;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, width < 460 ? 10.6 : 9.2);

    const canvas = document.getElementById('method-three-canvas');
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // Gruppo Principale dell'Orbita (permette tilt e rotazioni d'insieme)
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // ── 2. Luci di Scena ────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(5, 8, 10);
    scene.add(dirLight);

    // ── 3. Anelli e Piste Orbitali Concentriche ──────────────────────────────
    const ORBIT_RADIUS = 3.0;

    // A. Anello Principale Esterno (Binario dei pianeti)
    const ringGeo = new THREE.RingGeometry(ORBIT_RADIUS - 0.015, ORBIT_RADIUS + 0.015, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: COLOR_TRACK,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide
    });
    const mainRingMesh = new THREE.Mesh(ringGeo, ringMat);
    orbitGroup.add(mainRingMesh);

    // B. Anello Concentrico Esterno Tratteggiato (Guida Celeste)
    const createDashedRing = (radius, opacity, segments = 80) => {
      const points = [];
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
      }
      const geom = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineDashedMaterial({
        color: COLOR_BRAND,
        dashSize: 0.18,
        gapSize: 0.12,
        transparent: true,
        opacity: opacity
      });
      const line = new THREE.Line(geom, mat);
      line.computeLineDistances();
      return line;
    };

    const outerDashedRing = createDashedRing(ORBIT_RADIUS + 0.32, 0.16, 96);
    orbitGroup.add(outerDashedRing);

    const innerDashedRing = createDashedRing(ORBIT_RADIUS * 0.62, 0.12, 64);
    orbitGroup.add(innerDashedRing);

    // C. Cerchio Centrale PROGETTO (bordo 3D sottile di raccordo)
    const centerRingGeo = new THREE.RingGeometry(1.04, 1.07, 96);
    const centerRingMat = new THREE.MeshBasicMaterial({
      color: COLOR_BRAND,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });
    const centerRingMesh = new THREE.Mesh(centerRingGeo, centerRingMat);
    orbitGroup.add(centerRingMesh);

    // D. Pulviscolo Orbitale (Micro-particelle lungo l'anello)
    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
      const r = ORBIT_RADIUS + (Math.random() - 0.5) * 0.34;
      const z = (Math.random() - 0.5) * 0.24;
      particlePos[i * 3] = Math.cos(angle) * r;
      particlePos[i * 3 + 1] = Math.sin(angle) * r;
      particlePos[i * 3 + 2] = z;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: COLOR_ACCENT,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    orbitGroup.add(particles);

    // ── 4. I 4 Pianeti del Metodo ADFT ───────────────────────────────────────
    // Fasi: 0: Comprendere (Top / PI/2), 1: Integrare (Right / 0), 2: Coordinare (Bottom / -PI/2), 3: Verificare (Left / PI)
    const PLANET_DATA = [
      { step: 0, title: 'Comprendere', angleOffset: Math.PI / 2 },
      { step: 1, title: 'Integrare',   angleOffset: 0 },
      { step: 2, title: 'Coordinare',  angleOffset: -Math.PI / 2 },
      { step: 3, title: 'Verificare',  angleOffset: Math.PI }
    ];

    const sphereGeo = new THREE.SphereGeometry(0.21, 36, 36);

    // Materiali distinti per stato inattivo e attivo
    const inactiveMaterial = new THREE.MeshStandardMaterial({
      color: COLOR_INACTIVE,
      roughness: 0.35,
      metalness: 0.45
    });

    const activeMaterial = new THREE.MeshStandardMaterial({
      color: COLOR_BRAND_LIGHT,
      emissive: COLOR_BRAND,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.6
    });

    // Gruppo rotante per i pianeti
    const planetsRing = new THREE.Group();
    orbitGroup.add(planetsRing);

    // Array oggetti pianeti
    const planets = [];

    // Luce dinamica emessa dal pianeta attivo
    const activePlanetLight = new THREE.PointLight(COLOR_BRAND_LIGHT, 2.5, 3.5);
    planetsRing.add(activePlanetLight);

    // Alone luminoso (Corona) per il pianeta attivo
    const haloGeo = new THREE.RingGeometry(0.24, 0.38, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: COLOR_BRAND_LIGHT,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    planetsRing.add(haloMesh);

    PLANET_DATA.forEach((data, index) => {
      const mesh = new THREE.Mesh(sphereGeo, index === 0 ? activeMaterial : inactiveMaterial);
      mesh.userData = { step: data.step, title: data.title, angleOffset: data.angleOffset };

      // Hitbox trasparente maggiorata per rendere il click facilissimo e immediato
      const hitboxGeo = new THREE.SphereGeometry(0.55, 16, 16);
      const hitboxMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitbox = new THREE.Mesh(hitboxGeo, hitboxMat);
      hitbox.userData = { step: data.step };
      mesh.add(hitbox);

      // Posizione iniziale sull'orbita
      const x = Math.cos(data.angleOffset) * ORBIT_RADIUS;
      const y = Math.sin(data.angleOffset) * ORBIT_RADIUS;
      mesh.position.set(x, y, 0);

      // Scala iniziale (step 0 attivo = più grande)
      if (index === 0) {
        mesh.scale.set(1.4, 1.4, 1.4);
        activePlanetLight.position.set(x, y, 0.2);
        haloMesh.position.set(x, y, -0.01);
      } else {
        mesh.scale.set(1.0, 1.0, 1.0);
      }

      planetsRing.add(mesh);
      planets.push(mesh);
    });

    // ── 5. Gestione Stato, Rotazione e Sincronizzazione ───────────────────────
    let currentStep = 0;
    let baseOrbitAngle = 0;       // Angolo base continuo che aumenta costantemente
    let targetAlignmentAngle = 0; // Angolo target per allineare il pianeta attivo
    let currentAlignmentAngle = 0; // Angolo interpolato con lerp per transizioni fluide

    const AMBIENT_SPEED = 0.0035; // Velocità costante di rotazione planetaria cosmica

    // Overlay HTML per i tag/titoli dei pianeti
    const overlayContainer = document.getElementById('method-planets-overlay');
    const overlayTags = overlayContainer ? overlayContainer.querySelectorAll('.method-planet-overlay-tag') : [];

    // Aggiorna stato attivo pianeti 3D
    function updateActiveStep(stepIndex) {
      currentStep = stepIndex;

      // Calcola l'angolo di allineamento in modo che il pianeta attivo ruoti verso l'alto (Top / 12h)
      // Comprendere è a PI/2, quindi rotazione = 0. Per gli altri calcoliamo la differenza
      const targetOffset = PLANET_DATA[stepIndex].angleOffset;
      const desiredAngle = (Math.PI / 2) - targetOffset;

      // Trova la rotazione più vicina per evitare giri superflui
      let diff = desiredAngle - (currentAlignmentAngle % (Math.PI * 2));
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      targetAlignmentAngle = currentAlignmentAngle + diff;

      // Aggiorna materiali e scale dei pianeti
      planets.forEach((mesh, idx) => {
        const isActive = idx === stepIndex;
        mesh.material = isActive ? activeMaterial : inactiveMaterial;
      });

      // Aggiorna tag HTML nell'overlay
      overlayTags.forEach((tag) => {
        const step = parseInt(tag.dataset.step, 10);
        tag.classList.toggle('is-active', step === stepIndex);
      });
    }

    // Esponi la funzione globalmente per coordinarla con i pulsanti del carosello
    window.setMethod3DStep = updateActiveStep;

    // ── 6. Interazione Mouse: Parallax 3D & Raycasting Click ─────────────────
    let mouseX = 0;
    let mouseY = 0;
    let targetTiltX = 0.22; // Inclinazione prospettica elegante predefinita
    let targetTiltY = 0;

    // Raycasting per cliccare direttamente sui pianeti 3D (con supporto hitbox estesa)
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    function getIntersectedStep(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      mouseVector.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouseVector.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVector, camera);
      const intersects = raycaster.intersectObjects(planets, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && typeof obj.userData.step === 'undefined' && obj.parent) {
          obj = obj.parent;
        }
        if (obj && typeof obj.userData.step !== 'undefined') {
          return obj.userData.step;
        }
      }
      return null;
    }

    const onMouseMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      // Parallax 3D su asse X e Y
      targetTiltX = 0.22 - y * 0.35;
      targetTiltY = x * 0.40;

      // Cursore pointer quando il mouse sorvola un pianeta
      const hoveredStep = getIntersectedStep(e.clientX, e.clientY);
      stage.style.cursor = hoveredStep !== null ? 'pointer' : 'default';
    };

    const onMouseLeave = () => {
      targetTiltX = 0.22;
      targetTiltY = 0;
      stage.style.cursor = 'default';
    };

    stage.addEventListener('mousemove', onMouseMove, { passive: true });
    stage.addEventListener('mouseleave', onMouseLeave, { passive: true });

    // Click sullo stage / sfere 3D
    stage.addEventListener('click', (e) => {
      const clickedStep = getIntersectedStep(e.clientX, e.clientY);
      if (clickedStep !== null) {
        if (typeof window.goToMethodStep === 'function') {
          window.goToMethodStep(clickedStep);
        } else {
          updateActiveStep(clickedStep);
        }
      }
    });

    // Click sui tag HTML nell'overlay
    overlayTags.forEach(tag => {
      tag.addEventListener('click', (e) => {
        e.stopPropagation();
        const step = parseInt(tag.dataset.step, 10);
        if (typeof window.goToMethodStep === 'function') {
          window.goToMethodStep(step);
        } else {
          updateActiveStep(step);
        }
      });
    });

    // ── 7. Resize Observer: Gestione Responsive ─────────────────────────────
    const resizeObserver = new ResizeObserver(() => {
      width = stage.clientWidth || 620;
      height = stage.clientHeight || 620;
      camera.aspect = width / height;
      camera.position.z = width < 460 ? 10.6 : 9.2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(stage);

    // ── 8. Loop di Rendering a 60fps (requestAnimationFrame) ─────────────────
    let pulseTime = 0;
    const tempVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);

      // A. Rotazione continua cosmica di fondo
      baseOrbitAngle += AMBIENT_SPEED;
      outerDashedRing.rotation.z = baseOrbitAngle * 0.4;
      innerDashedRing.rotation.z = -baseOrbitAngle * 0.6;
      particles.rotation.z = baseOrbitAngle * 0.8;

      // B. Interpolazione fluida verso l'angolo target del pianeta attivo
      currentAlignmentAngle += (targetAlignmentAngle - currentAlignmentAngle) * 0.06;
      planetsRing.rotation.z = currentAlignmentAngle;

      // C. Interpolazione fluida del Tilt prospettico (Parallasse Mouse)
      orbitGroup.rotation.x += (targetTiltX - orbitGroup.rotation.x) * 0.08;
      orbitGroup.rotation.y += (targetTiltY - orbitGroup.rotation.y) * 0.08;

      // D. Effetto pulsazione e posizionamento luce sull'attivo
      pulseTime += 0.045;
      const activeMesh = planets[currentStep];
      if (activeMesh) {
        const pulseScale = 1.35 + Math.sin(pulseTime) * 0.12;
        activeMesh.scale.set(pulseScale, pulseScale, pulseScale);

        // Posiziona il point light e l'alone esattamente sul pianeta attivo
        activePlanetLight.position.copy(activeMesh.position);
        activePlanetLight.intensity = 2.2 + Math.sin(pulseTime) * 0.7;

        haloMesh.position.copy(activeMesh.position);
        haloMesh.scale.set(1 + Math.sin(pulseTime) * 0.15, 1 + Math.sin(pulseTime) * 0.15, 1);
        haloMat.opacity = 0.32 + Math.sin(pulseTime) * 0.15;
      }

      // E. Aggiorna la scala morbida dei pianeti inattivi
      planets.forEach((mesh, idx) => {
        if (idx !== currentStep) {
          mesh.scale.lerp(new THREE.Vector3(1.0, 1.0, 1.0), 0.1);
        }
      });

      // F. Render della scena 3D
      renderer.render(scene, camera);

      // G. Proiezione delle posizioni 3D sui tag HTML nell'overlay
      if (overlayTags.length > 0) {
        planets.forEach((mesh, idx) => {
          const tag = overlayTags[idx];
          if (!tag) return;

          // Ottieni le coordinate globali nel mondo 3D
          mesh.getWorldPosition(tempVec);
          tempVec.project(camera);

          // Converti da NDC (-1 a 1) a coordinate pixel dello stage
          let screenX = (tempVec.x * 0.5 + 0.5) * width;
          const screenY = (-tempVec.y * 0.5 + 0.5) * height;

          // Su mobile stretto mantieni i tag sempre dentro lo stage senza tagli laterali
          if (width < 460) {
            const safePad = 56;
            screenX = Math.max(safePad, Math.min(width - safePad, screenX));
          }

          tag.style.transform = `translate3d(${screenX}px, ${screenY}px, 0) translate(-50%, -135%)`;
        });
      }
    }

    animate();
  }

  // Avvia l'inizializzazione al caricamento del DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlanetary3D);
  } else {
    initPlanetary3D();
  }
})();
