/* =====================================================================
   AYUSHMAN CHOUDHARY // 3D WEBGL + FUTURE-TECH MOTION ENGINE
   ===================================================================== */

// 1. THREE.JS INTERACTIVE 3D NEURAL CORE & STARFIELD
(function initThreeScene() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch (e) {
    return; // Graceful fallback to CSS grid if WebGL disabled
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 14);

  // Central 3D Geometric Neural Core
  const coreGroup = new THREE.Group();
  coreGroup.position.set(3.4, 0.2, -2);
  scene.add(coreGroup);

  const icoGeo = new THREE.IcosahedronGeometry(3.1, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.26,
  });
  const outerCore = new THREE.Mesh(icoGeo, icoMat);
  coreGroup.add(outerCore);

  const innerGeo = new THREE.OctahedronGeometry(1.65, 0);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x818cf8,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerCore);

  // Orbiting Gyroscopic Rings
  const rings = [];
  const ringConfigs = [
    { radius: 4.3, tube: 0.025, color: 0x38bdf8, rx: 1.1, ry: 0.35, opacity: 0.45 },
    { radius: 5.0, tube: 0.02, color: 0x818cf8, rx: -0.8, ry: 1.1, opacity: 0.35 },
    { radius: 5.7, tube: 0.018, color: 0xfbbf24, rx: 0.45, ry: -0.9, opacity: 0.28 },
  ];
  ringConfigs.forEach((cfg) => {
    const tGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 100);
    const tMat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.opacity });
    const ring = new THREE.Mesh(tGeo, tMat);
    ring.rotation.set(cfg.rx, cfg.ry, 0);
    coreGroup.add(ring);
    rings.push(ring);
  });

  // 1,600 Particle Neural Starfield
  const particleCount = 1600;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [
    new THREE.Color(0x38bdf8),
    new THREE.Color(0x818cf8),
    new THREE.Color(0x34d399),
    new THREE.Color(0xfbbf24),
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 44;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 38;
    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.095,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
  });
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  // Mouse & Scroll Reactivity
  let targetMouseX = 0;
  let targetMouseY = 0;
  let scrollRatio = 0;

  window.addEventListener("mousemove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollRatio = window.scrollY / maxScroll;
  }, { passive: true });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth camera parallax + scroll flight
    const targetCamX = targetMouseX * 1.4;
    const targetCamY = -targetMouseY * 1.0;
    const targetCamZ = 14 - scrollRatio * 4.5;

    camera.position.x += (targetCamX - camera.position.x) * 0.04;
    camera.position.y += (targetCamY - camera.position.y) * 0.04;
    camera.position.z += (targetCamZ - camera.position.z) * 0.05;
    camera.lookAt(0, 0, -2);

    // Core & Rings Motion
    outerCore.rotation.y = t * 0.18 + scrollRatio * 2.2;
    outerCore.rotation.x = t * 0.11;
    innerCore.rotation.y = -t * 0.32;
    innerCore.rotation.z = t * 0.22;

    coreGroup.position.x = 3.4 - scrollRatio * 6.8;
    coreGroup.position.y = Math.sin(t * 0.7) * 0.25;

    rings[0].rotation.z = t * 0.28;
    rings[1].rotation.z = -t * 0.21;
    rings[2].rotation.x = 0.45 + Math.sin(t * 0.4) * 0.25;

    starField.rotation.y = t * 0.02 + targetMouseX * 0.08;
    starField.rotation.x = targetMouseY * 0.06;

    renderer.render(scene, camera);
  }
  animate();
})();

// 2. 3D PERSPECTIVE CARD TILT + CURSOR SPOTLIGHT
document.querySelectorAll(".tilt-card").forEach((card) => {
  const maxTilt = parseFloat(card.dataset.tiltMax || "10");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  });
});

// 3. KINETIC ROLE TYPEWRITER
(function initTyper() {
  const el = document.getElementById("roleTyper");
  if (!el) return;
  const roles = [
    "Full-Stack AI & Computer Vision Builder",
    "vivo Ignite Top 5 Nationally (₹75K Winner)",
    "VVM West Zone 1st Ranker & SRIJAN Intern",
    "IOQM Top 200 · 2nd Level RMO Qualifier",
    "Dr. Homi Bhabha National Silver Medalist",
    "Founder, Ayushman Choudhary Productions (ACP)"
  ];
  let idx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tick() {
    const current = roles[idx];
    if (deleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        idx = (idx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 28);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(tick, 2100);
        return;
      }
      setTimeout(tick, 44);
    }
  }
  setTimeout(tick, 2200);
})();

// 4. SCROLL REVEAL, SCORE BARS & COUNT-UP METRICS
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in-view");

    entry.target.querySelectorAll(".count-up").forEach((numEl) => {
      if (numEl.dataset.done) return;
      numEl.dataset.done = "1";
      const target = parseFloat(numEl.dataset.target);
      const decimals = parseInt(numEl.dataset.decimals || "0", 10);
      const start = performance.now();
      const duration = 1100;

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(step);
        else numEl.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(step);
    });
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal, .acad-panel").forEach((el) => io.observe(el));

// 5. SCROLL PROGRESS BAR
const progressEl = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!progressEl) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progressEl.style.width = `${(window.scrollY / maxScroll) * 100}%`;
}, { passive: true });

// 6. PROJECT & HONOR FILTERS
function setupFilter(barId, itemSelector, dataAttr) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  const items = document.querySelectorAll(itemSelector);

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const val = btn.dataset[dataAttr] || btn.dataset.filter;
    items.forEach((item) => {
      const tokens = (item.dataset[dataAttr] || "").split(" ");
      if (val === "all" || tokens.includes(val)) {
        item.classList.remove("is-hidden");
      } else {
        item.classList.add("is-hidden");
      }
    });
  });
}

setupFilter("projectFilters", ".proj-card", "cat");
setupFilter("honorFilters", ".honor-tile", "cls");

// 7. COPY EMAIL TOAST
const copyBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
if (copyBtn && toast) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = `Copied: ${email}`;
    } catch {
      toast.textContent = email;
    }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  });
}
