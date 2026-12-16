(() => {
  "use strict";

  // Animate real content, leaving the stage, carousel and hover transforms alone.
  const pieces = [
    ".eyebrow-mark", ".section-display", ".section-note", ".lead-text", ".body-text",
    ".info-row", ".stat-card", ".quote-giant .word-wrap", ".quote-sub", ".comp-card",
    ".time-node", ".issuer-wall", ".spec-card", ".cert-controls", "#project-filters",
    ".proj-card", ".projects-footer", ".tunnel-controls-bar", ".contact-item", ".cv-box",
    ".footer-brand", ".footer-col", ".footer-bottom"
  ].join(",");
  const offsets = [[-16, 4], [0, 18], [16, 6], [-10, 12], [8, -12], [0, 15]];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  window.createChapterMotion = function ({ duration, gap, lift }) {
    const visited = new WeakSet();
    const running = new Set();
    const order = new WeakMap();
    let chapters, pending, lastY, destination, forward = false;
    let nextBeat = 0;

    function settle() {
      for (const animation of running) animation.cancel();
      running.clear();
      nextBeat = 0;
    }

    function play(items, wait = 0) {
      if (!items.length) return;
      const now = performance.now();
      const beat = reduced.matches ? 36 : gap;
      const step = Math.min(beat, 480 / Math.max(1, items.length - 1));
      // Keep the rhythm across adjacent rows, without queuing a long tail on a fling.
      let delay = Math.max(wait, Math.min(100, nextBeat - now));
      for (const el of items) {
        const [dx, dy] = offsets[order.get(el) % offsets.length];
        const amount = reduced.matches ? 0 : lift;
        const tile = el.matches(".stat-card,.comp-card,.spec-card,.proj-card,.time-node,img,.cv-box");
        const animation = el.animate([
          { opacity: 0, translate: dx * amount + "px " + dy * amount + "px",
            scale: reduced.matches ? 1 : tile ? .94 : .98, easing: "cubic-bezier(.18,.72,.28,1)" },
          { offset: .76, opacity: 1, translate: "0px 0px",
            scale: tile && !reduced.matches ? 1.008 : 1, easing: "ease-out" },
          { translate: "0px 0px", scale: 1 }
        ], {
          id: "chapter-entry", delay, duration: reduced.matches ? 240 : duration, fill: "backwards"
        });
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
        delay += step;
      }
      nextBeat = now + delay;
    }

    function enter(scene, advancing, wait = 0) {
      if (!scene || scene.id === "hero" || visited.has(scene)) return;
      if (!pending) visited.add(scene);
      if (!advancing || !Element.prototype.animate) return;
      const items = Array.from(scene.querySelectorAll(pieces));
      if (scene.id === "tunnel") {
        const slides = Array.from(scene.querySelectorAll(".tunnel-card"))
          .filter(card => Number(card.style.opacity) > 0)
          .sort((a, b) => Number(a.dataset.dist) - Number(b.dataset.dist));
        items.splice(-1, 0, ...slides.map(card => card.querySelector("img")),
          ...scene.querySelectorAll(".is-center .tunnel-card-meta > :is(span, strong)"));
      }
      items.forEach((el, i) => order.set(el, i));
      if (pending) items.forEach(el => pending.observe(el));
      else play(items, wait);
    }

    function direction() {
      const y = Math.max(0, window.scrollY);
      if (y === lastY) return;
      forward = y > lastY;
      if (!forward && running.size) settle();
      lastY = y;
    }

    function stopFlow() {
      window.removeEventListener("scroll", direction);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      chapters?.disconnect();
      pending?.disconnect();
      destination = null;
      settle();
      chapters = pending = null;
    }

    function startFlow() {
      stopFlow();
      lastY = window.scrollY;
      forward = false;
      window.addEventListener("scroll", direction, { passive: true });
      window.addEventListener("wheel", release, { passive: true });
      window.addEventListener("touchstart", release, { passive: true });
      // Long chapters reveal each row only when the reader reaches it.
      pending = new IntersectionObserver((entries, observer) => {
        if (pending !== observer) return;
        const batch = [];
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          const scene = target.closest(".scene");
          if (!scene || (destination && destination !== scene)) continue;
          observer.unobserve(target);
          visited.add(scene);
          if (forward && boundingClientRect.bottom > 0) batch.push(target);
        }
        play(batch);
      }, { rootMargin: "0px 0px -12px" });
      chapters = new IntersectionObserver((entries, observer) => {
        if (chapters !== observer) return;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          enter(target, true);
        }
      }, { rootMargin: "0px 0px -2px" });
      document.querySelectorAll("#stage .scene").forEach(scene => chapters.observe(scene));
    }

    // Ignore chapters passed in transit during a menu jump. Direct input takes over.
    function navigate(target) {
      settle();
      destination = target;
      return () => {
        if (destination === target) destination = null;
      };
    }

    function release() { destination = null; }

    return { enter, settle, startFlow, stopFlow, navigate };
  };
})();
