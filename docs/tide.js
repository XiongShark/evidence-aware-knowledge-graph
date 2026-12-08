(() => {
  "use strict";

  const stage = document.getElementById("stage");
  const canvas = document.getElementById("tide-canvas");
  const context = canvas.getContext("2d", {alpha: false});
  const starlight = document.getElementById("starlight");
  const starDraw = starlight.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const texture = new Image();
  const stars = [];
  let frame;
  let lastDraw = -Infinity;
  let lastSpark = -Infinity;
  let lastPoint;
  let pixelScale = 1;

  function drawStars(time) {
    if (!starDraw) return;
    starDraw.clearRect(0, 0, starlight.width, starlight.height);
    for (let i = stars.length - 1; i >= 0; i--) {
      const star = stars[i];
      const age = Math.max(0, (time - star.born) / star.lifetime);
      if (age >= 1) {
        stars.splice(i, 1);
        continue;
      }
      const x = (star.x + age * star.dx) * pixelScale;
      const y = (star.y + age * star.dy) * pixelScale;
      const radius = Math.max(.42, star.size * pixelScale);
      starDraw.globalAlpha = Math.min(1, age * 6) * (1 - age) ** 1.8;
      starDraw.shadowBlur = 5 * pixelScale;
      starDraw.shadowColor = "#fec66e";
      starDraw.fillStyle = star.size > 1.2 ? "#ffedb4" : "#ffc665";
      starDraw.beginPath();
      starDraw.arc(x, y, radius, 0, Math.PI * 2);
      starDraw.fill();
      if (star.size > 1.52) {
        starDraw.fillRect(x - 2.9 * radius, y - .23 * radius, 5.8 * radius, .46 * radius);
        starDraw.fillRect(x - .23 * radius, y - 2.9 * radius, .46 * radius, 5.8 * radius);
      }
    }
  }

  function wave(time) {
    frame = requestAnimationFrame(wave);
    if (time - lastDraw < 32) return;
    lastDraw = time;
    const {width, height} = canvas;
    const scale = 1.075 * Math.max(width / texture.naturalWidth, height / texture.naturalHeight);
    const left = (width - texture.naturalWidth * scale) / 2;
    const top = (height - texture.naturalHeight * scale) / 2;
    const amplitude = height * .024;
    const offshore = time * Math.PI / 8300;
    const nearshore = time * Math.PI / 5900;
    const slices = Math.min(56, width);

    for (let i = 0; i < slices; i++) {
      const x = Math.floor(i * width / slices);
      const stripe = Math.floor((i + 1) * width / slices) - x;
      const across = (i + .5) / slices;
      const swell = .64 * Math.sin(across * 5.7 - offshore) + .36 * Math.sin(across * 11.7 + nearshore);
      context.drawImage(texture, (x - left) / scale, (-top - swell * amplitude) / scale,
        stripe / scale, height / scale, x, 0, stripe, height);
    }
    if (!canvas.hasAttribute("data-ready")) canvas.dataset.ready = "";
    if (document.body.dataset.scene === "intro") drawStars(time);
  }

  function syncTide() {
    cancelAnimationFrame(frame);
    const scene = document.body.dataset.scene;
    if (!context || !texture.naturalWidth || document.hidden || reducedMotion.matches
      || !["intro", "match"].includes(scene)) {
      delete canvas.dataset.ready;
      stars.length = 0;
      starDraw?.clearRect(0, 0, starlight.width, starlight.height);
      return;
    }
    const scale = Math.min(1, 960 / Math.max(1, stage.clientWidth), 750 / Math.max(1, stage.clientHeight));
    const width = Math.max(1, Math.round(stage.clientWidth * scale));
    const height = Math.max(1, Math.round(stage.clientHeight * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (starlight.width !== width || starlight.height !== height) {
      starlight.width = width;
      starlight.height = height;
    }
    pixelScale = scale;
    lastDraw = -Infinity;
    frame = requestAnimationFrame(wave);
  }

  stage.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reducedMotion.matches || document.body.dataset.scene !== "intro") return;
    const {left, top} = stage.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    stage.style.setProperty("--spot-x", `${x}px`);
    stage.style.setProperty("--spot-y", `${y}px`);
    stage.dataset.lit = "";
    const now = performance.now();
    if (now - lastSpark < 47 || (lastPoint && Math.hypot(x - lastPoint.x, y - lastPoint.y) < 10)) return;
    lastSpark = now;
    lastPoint = {x, y};
    for (let i = 0; i < 2; i++) {
      if (stars.length >= 24) stars.shift();
      const angle = Math.random() * Math.PI * 2;
      const radius = 11 + 30 * Math.random();
      stars.push({
        x: x + Math.sin(angle) * radius,
        y: y + Math.cos(angle) * radius,
        born: now,
        lifetime: 570 + 610 * Math.random(),
        size: .55 + 1.22 * Math.random(),
        dx: Math.sin(angle) * 15,
        dy: -5 - 10 * Math.random(),
      });
    }
  });
  stage.addEventListener("pointerleave", () => {
    delete stage.dataset.lit;
    lastPoint = undefined;
  });
  texture.addEventListener("load", syncTide);
  texture.src = "art/charcoal.webp";
  new MutationObserver(() => {
    delete stage.dataset.lit;
    syncTide();
  }).observe(document.body, {attributes: true, attributeFilter: ["data-scene"]});
  if ("ResizeObserver" in window) new ResizeObserver(syncTide).observe(stage);
  else window.addEventListener("resize", syncTide);
  document.addEventListener("visibilitychange", syncTide);
  reducedMotion.addEventListener("change", syncTide);
})();
