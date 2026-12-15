(() => {
  "use strict";

  const desktop = window.matchMedia("(min-width: 1024px)");
  const reduced = () => document.documentElement.dataset.motion === "reduced";
  const scenes = Array.from(document.querySelectorAll("#stage .scene"));
  const weave = document.querySelector(".engraving-weave");
  const rail = document.getElementById("stage-dots");
  const percent = document.getElementById("stage-hud-pct");
  const cta = document.getElementById("floating-cta");
  const overlays = Array.from(document.querySelectorAll("#menu-drawer, #detail-modal, #image-lightbox"));
  let feed = null;
  let active = null;
  let scheduled = false;

  // The document keeps its real scroll position: there are no stops between sections.
  function update() {
    scheduled = false;
    const y = window.scrollY;
    const height = window.innerHeight;
    if (weave && !reduced() && y <= height) {
      weave.style.rotate = (-50 * y / height) + "deg";
    }
    const limit = document.documentElement.scrollHeight - height;
    const current = scenes.find(scene => scene.getBoundingClientRect().bottom > height * .42)
      || scenes[scenes.length - 1];
    const header = scenes.find(scene => scene.getBoundingClientRect().bottom > 48);
    document.documentElement.dataset.headerTheme = header?.dataset.theme || "dark";
    document.body.classList.toggle("at-cover", y < 12);
    cta.classList.toggle("is-hidden", y < height * .8 || ["contacts", "site-footer"].includes(current.id));
    const value = Math.round(100 * Math.min(1, Math.max(0, y / Math.max(1, limit)))) + "%";
    if (percent.textContent !== value) percent.textContent = value;

    if (current === active) return;
    active = current;
    document.querySelectorAll(".stage-dot, .primary-nav a").forEach(link => {
      const selected = link.dataset.chapter === active.id;
      link.classList.toggle("is-active", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }

  function syncOverlay() {
    if (!feed) return;
    if (overlays.some(el => !el.hidden)) feed.stop();
    else if (feed.isStopped) feed.start();
  }

  function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    syncOverlay();
    if (feed) feed.scrollTo(target, { duration: 1.05, easing: t => 1 - (1 - t) ** 4 });
    else target.scrollIntoView({ block: "start", behavior: "auto" });
  }

  function refresh() {
    feed?.resize();
    scheduleUpdate();
  }

  function layout() {
    document.body.classList.toggle("is-stage", desktop.matches && !reduced());
    document.dispatchEvent(new CustomEvent("stage:modechange"));
    refresh();
  }

  function configureMotion() {
    weave?.style.removeProperty("rotate");
    feed?.destroy();
    feed = null;
    if (!reduced() && window.Lenis) {
      // Accumulate wheel distance, then ease out. Touch keeps native fling kinetics.
      feed = new window.Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1.65,
        lerp: .061
      });
      syncOverlay();
    }
    layout();
  }

  function setReducedMotion(flag) {
    if (flag) document.documentElement.dataset.motion = "reduced";
    else delete document.documentElement.dataset.motion;
    try { localStorage.setItem("motion", flag ? "reduced" : "full"); } catch {}
    configureMotion();
  }

  function init() {
    for (const scene of scenes) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "stage-dot";
      button.dataset.chapter = scene.id;
      button.setAttribute("aria-label", scene.id.replace(/-/g, " "));
      button.addEventListener("click", () => goTo(scene.id));
      rail.append(button);
    }

    const observer = new MutationObserver(syncOverlay);
    overlays.forEach(el => observer.observe(el, { attributes: true, attributeFilter: ["hidden"] }));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    desktop.addEventListener("change", layout);
    new ResizeObserver(scheduleUpdate).observe(document.getElementById("stage"));

    const reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        if (!reduced() && window.gsap) {
          window.gsap.fromTo(target, { y: 18, opacity: .35 },
            { y: 0, opacity: 1, duration: .43, ease: "power2.out", clearProps: "transform,opacity" });
        }
      }
    }, { rootMargin: "80px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(el => reveal.observe(el));
    configureMotion();
  }

  window.Stage = { init, goTo, refresh, setReducedMotion };
})();
