(() => {
  const frame = document.querySelector(".engraving");
  const canvas = frame.querySelector("canvas");
  const time = document.getElementById("local-time");
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit"
  });

  function updateTime() {
    const stamp = clock.format(new Date());
    time.dateTime = stamp;
    time.textContent = stamp + " WIB";
  }

  function draw() {
    const size = canvas.clientWidth;
    if (!size) return;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = canvas.height = Math.round(size * scale);
    const ctx = canvas.getContext("2d");
    const unit = canvas.width / 1000;
    ctx.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2);

    const foil = ctx.createLinearGradient(-385, -240, 350, 310);
    foil.addColorStop(0, "#9e795836");
    foil.addColorStop(.24, "#f0d498a6");
    foil.addColorStop(.49, "#937a5140");
    foil.addColorStop(.72, "#f5d69baf");
    foil.addColorStop(1, "#d2b38022");

    // Rotate the axes slightly on each pass to form a single engraved rosette.
    ctx.strokeStyle = foil;
    ctx.lineWidth = .86;
    for (let i = 0; i < 62; i++) {
      const phase = i / 61;
      ctx.beginPath();
      ctx.ellipse(0, 0, 446 - 95 * phase, 262 + 18 * Math.sin(phase * Math.PI),
        -.99 + phase * 2.82, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const hero = document.getElementById("hero");
  const art = frame.parentElement;
  let angle = 0;
  let tracking = false;

  function release() {
    if (!tracking) return;
    tracking = false;
    art.style.removeProperty("--ring-tilt");
    art.style.removeProperty("--portrait-shift");
    art.style.removeProperty("--rim-light");
  }

  function follow(event) {
    if (event.pointerType === "touch" || !frame.classList.contains("is-visible") ||
        document.documentElement.dataset.motion === "reduced") {
      release();
      return;
    }

    // Use the fixed layout box so the tilt cannot feed back into the pointer position.
    const box = art.getBoundingClientRect();
    const radius = frame.offsetWidth * .42;
    const x = (event.clientX - box.left - box.width / 2) / radius;
    const y = (event.clientY - box.top - box.height / 2) / radius;
    const distance = Math.hypot(x, y);
    if (distance >= 1.35) {
      release();
      return;
    }

    tracking = true;
    const weight = Math.min(1, (1.35 - distance) / .35);
    const dx = x * weight;
    const dy = y * weight;
    art.style.setProperty("--ring-tilt",
      `perspective(1800px) translate(${dx * 2}%, ${dy * 2}%) rotateX(${-dy * 13}deg) rotateY(${dx * 13}deg) scale(${1 + .035 * weight})`);
    art.style.setProperty("--portrait-shift", `translate(${-dx * .75}%, ${-dy * .75}%)`);

    // Unwrap the bearing at ±180° to avoid a full revolution at the left edge.
    if (distance > .12) {
      const bearing = Math.atan2(y, x) * 180 / Math.PI;
      angle = bearing + 360 * Math.round((angle - bearing) / 360);
      art.style.setProperty("--rim-angle", angle + "deg");
    }
    art.style.setProperty("--rim-light", weight * Math.min(1, Math.max(0, (distance - .12) * 3)));
  }

  hero.addEventListener("pointermove", follow, { passive: true });
  hero.addEventListener("pointerleave", release);
  hero.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);
  document.addEventListener("stage:modechange", release);

  // Rasterize the fine lines only on resize. CSS moves the finished layers.
  new IntersectionObserver(([entry]) => {
    const visible = entry.intersectionRatio >= .01;
    frame.classList.toggle("is-visible", visible);
    if (!visible) release();
  }, { threshold: .01 }).observe(frame);
  new ResizeObserver(draw).observe(canvas);
  updateTime();
  window.setInterval(updateTime, 30000);
})();
