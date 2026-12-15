(() => {
  const canvas = document.querySelector(".engraving");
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

    ctx.strokeStyle = "#e8ca8b60";
    ctx.beginPath();
    ctx.arc(0, 0, 420, 0, Math.PI * 2);
    ctx.stroke();
    for (const [angle, radius] of [[-2.32, 14], [-.55, 9], [2.87, 6]]) {
      ctx.save();
      ctx.translate(420 * Math.cos(angle), 420 * Math.sin(angle));
      ctx.beginPath();
      ctx.moveTo(0, -radius * 1.4);
      for (let i = 0; i < 4; i++) {
        ctx.quadraticCurveTo(0, 0, radius * (i % 2 ? 1.4 : 1), 0);
        ctx.rotate(Math.PI / 2);
      }
      ctx.fillStyle = "#f6d99c";
      ctx.fill();
      ctx.restore();
    }
  }

  new ResizeObserver(draw).observe(canvas);
  updateTime();
  window.setInterval(updateTime, 30000);
})();
