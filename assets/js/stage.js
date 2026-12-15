(function () {
  "use strict";

  const STAGE_QUERY = "(min-width: 1024px)";
  const ROUTE = [
    { x: 0, y: 1, label: "↓" },
    { x: 1, y: 0, label: "→" },
    { x: 0, y: -1, label: "↑" },
    { x: -1, y: 0, label: "←" }
  ];
  const mql = window.matchMedia(STAGE_QUERY);

  const isUserReducedMotion = () => document.documentElement.dataset.motion === "reduced";

  const state = {
    active: false,
    master: null,
    target: 0,
    current: 0,
    maxPx: 0,
    vh: 900,
    vw: 1440,
    lastProgress: -1,
    lastHeaderTheme: "",
    isGoing: false,
    isSnapping: false,
    snapTween: null,
    snapLockUntil: 0,
    lastWheelAt: 0,
    wheelAccum: 0,
    stops: [],
    stopIdx: 0,
    dragging: false,
    lastPointerY: 0,
    touchStartY: 0
  };

  let tickerFn = null;
  let resizeTimer = null;

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

  function isBlocked() {
    if (document.body.classList.contains("is-preloading")) return true;
    const lb = document.getElementById("image-lightbox");
    if (lb && !lb.hidden) return true;
    const modal = document.getElementById("detail-modal") || document.getElementById("modal");
    if (modal && !modal.hidden) return true;
    const drawer = document.getElementById("menu-drawer");
    if (drawer && !drawer.hidden) return true;
    return false;
  }

  function isScrollableChild(el) {
    let cur = el;
    while (cur && cur !== document.body) {
      const cls = typeof cur.className === "string" ? cur.className : "";
      if (cls.includes("cert-list") || cls.includes("detail-modal-box")) {
        if (cur.scrollHeight > cur.clientHeight + 2) return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function isInsideTunnelZone(el) {
    if (!el || !el.closest) return false;
    const stop = state.stops[state.stopIdx];
    if (!stop || stop.id !== "tunnel") return false;
    return Boolean(el.closest("#tunnel-inner"));
  }

  function setFloatingCta() {
    const cta = document.getElementById("floating-cta");
    const stop = state.stops[state.stopIdx];
    if (!cta || !stop) return;
    cta.classList.toggle("is-hidden", ["hero", "contacts", "site-footer"].includes(stop.id));
  }

  function updateHeaderTheme() {
    if (!state.active) return;
    const stop = state.stops[state.stopIdx];
    let next = (stop && stop.theme) || "light";
    if (!state.isSnapping) {
      const el = document.elementFromPoint(Math.round(state.vw * 0.5), 40);
      const scene = el ? el.closest(".scene") : null;
      if (scene && scene.dataset.theme) next = scene.dataset.theme;
    }
    if (next !== state.lastHeaderTheme) {
      state.lastHeaderTheme = next;
      document.documentElement.dataset.headerTheme = next;
    }
  }

  function updateStageHud(progress) {
    const dirEl = document.getElementById("stage-hud-dir");
    const pctEl = document.getElementById("stage-hud-pct");
    if (pctEl) {
      pctEl.textContent = Math.round(clamp(progress, 0, 1) * 100) + "%";
    }
    if (dirEl && state.active) {
      const label = ROUTE[state.stopIdx % ROUTE.length].label;
      if (dirEl.textContent !== label) dirEl.textContent = label;
    }
  }

  function renderStageDots() {
    const rail = document.getElementById("stage-dots");
    if (!rail) return;
    rail.innerHTML = "";
    state.stops.forEach((stop, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-dot" + (idx === state.stopIdx ? " is-active" : "");
      btn.setAttribute("aria-label", "Go to " + stop.id);
      btn.title = stop.id.replace(/-/g, " ").toUpperCase();
      btn.addEventListener("click", () => {
        snapToStop(idx, "top");
      });
      rail.appendChild(btn);
    });
    syncStageDots();
  }

  function syncStageDots() {
    const rail = document.getElementById("stage-dots");
    if (!rail) return;
    const dots = rail.querySelectorAll(".stage-dot");
    dots.forEach((dot, idx) => {
      const current = idx === state.stopIdx;
      dot.classList.toggle("is-active", current);
      if (current) dot.setAttribute("aria-current", "location");
      else dot.removeAttribute("aria-current");
    });
    const activeId = state.stops[state.stopIdx]?.id;
    document.querySelectorAll(".primary-nav a").forEach((link) => {
      if (link.dataset.chapter === activeId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function applyProgress(px) {
    if (!state.master || !state.maxPx) return;
    const clampedPx = clamp(px, 0, state.maxPx);
    state.current = clampedPx;
    const p = clamp(clampedPx / state.maxPx, 0, 1);
    state.master.progress(p);
    state.lastProgress = p;
    document.body.classList.toggle("at-cover", state.stopIdx === 0);
    updateHeaderTheme();
    setFloatingCta();
    updateStageHud(p);
  }

  function onStageMouseMove(e) {
    if (!state.active || isBlocked() || state.stopIdx > 0 || !window.gsap) return;
    const nx = (e.clientX / Math.max(1, state.vw) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, state.vh) - 0.5) * 2;
    const wrap = document.querySelector("#hero .hero-portrait-wrap");
    const backdrop = document.querySelector("#hero .engraving");
    if (wrap) {
      window.gsap.to(wrap, { x: nx * 10, y: ny * 7, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    }
    if (backdrop) {
      window.gsap.to(backdrop, { x: -nx * 12, y: -ny * 9, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    }
  }

  function animateSceneEntrance(stop, dir) {
    const gsap = window.gsap;
    if (!gsap || !stop || !stop.scene) return;
    const sc = stop.scene;

    if (stop.type === "track") {
      const chars = sc.querySelectorAll(".quote-giant .ch");
      const sub = sc.querySelector(".quote-sub");
      if (chars.length) {
        gsap.fromTo(
          chars,
          { yPercent: dir * 24, opacity: 0.2 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.012, ease: "power3.out", overwrite: "auto" }
        );
      }
      if (sub) {
        gsap.fromTo(
          sub,
          { y: dir * 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.1, ease: "power3.out", overwrite: "auto" }
        );
      }
      return;
    }

    const items = sc.querySelectorAll(
      ".stat-card, .comp-card, .timeline-item, .spec-card, .proj-card, .contact-item, .cv-link"
    );
    if (items.length) {
      gsap.fromTo(
        items,
        { y: dir * 24, opacity: 0.45 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.045, ease: "power3.out", overwrite: "auto" }
      );
    }
  }

  function buildTimeline(preserveLabel) {
    const gsap = window.gsap;
    const stage = document.getElementById("stage");
    if (!gsap || !stage) return;

    if (state.snapTween) {
      state.snapTween.kill();
      state.snapTween = null;
      state.isSnapping = false;
    }

    const V = window.innerHeight;
    const W = window.innerWidth;
    state.vh = V;
    state.vw = W;

    state.master?.kill();
    const scenes = Array.from(stage.querySelectorAll(".scene"));
    gsap.set(scenes, { clearProps: "transform,visibility,opacity" });
    gsap.set(scenes.slice(1), { visibility: "hidden" });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "none", immediateRender: false } });
    const stops = [];
    let time = 0;

    scenes.forEach((scene, idx) => {
      const height = Math.max(scene.offsetHeight, V);
      const overflow = scene.dataset.type === "tunnel" ? 0 : height - V;
      const stop = {
        id: scene.id,
        type: scene.dataset.type,
        theme: scene.dataset.theme,
        scene,
        height,
        restY: -overflow,
        topPx: time * V,
        bottomPx: (time + overflow / V) * V
      };
      stops.push(stop);

      if (overflow > 0) {
        tl.fromTo(scene, { y: 0 }, { y: stop.restY, duration: overflow / V }, time);
        time += overflow / V;
      }

      const next = scenes[(idx + 1) % scenes.length];
      const direction = ROUTE[idx % ROUTE.length];
      const nextHeight = Math.max(next.offsetHeight, V);
      const incomingY = direction.y > 0 ? V : direction.y < 0 ? -nextHeight : 0;
      const outgoingY = direction.y > 0 ? -height : direction.y < 0 ? V : stop.restY;
      tl.set(next, { visibility: "visible" }, time);
      tl.fromTo(next, { x: direction.x * W, y: incomingY }, { x: 0, y: 0, duration: 1 }, time);
      tl.fromTo(scene, { x: 0, y: stop.restY }, { x: -direction.x * W, y: outgoingY, duration: 1 }, time);
      time += 1;
      tl.set(scene, { visibility: "hidden" }, time);
    });

    state.master = tl;
    state.stops = stops;
    state.maxPx = tl.duration() * V;

    let targetStopIdx = clamp(state.stopIdx, 0, Math.max(0, state.stops.length - 1));
    if (preserveLabel) {
      const found = state.stops.findIndex((s) => s.id === preserveLabel);
      if (found >= 0) targetStopIdx = found;
    }

    state.stopIdx = targetStopIdx;
    const destPx = state.stops[targetStopIdx] ? state.stops[targetStopIdx].topPx : 0;
    state.target = destPx;
    applyProgress(destPx);
    // The first edge starts at time zero, so its incoming panel must start offscreen.
    if (destPx === 0) gsap.set(scenes[1], { y: V });
    renderStageDots();
  }

  function snapToStop(nextIdx, edge, wrap = 0) {
    if (!state.active || !state.master || !state.stops.length) return;
    const prevIdx = state.stopIdx;
    const idx = clamp(nextIdx, 0, state.stops.length - 1);
    const stop = state.stops[idx];
    const settledPx = edge === "bottom" ? stop.bottomPx : stop.topPx;
    const destPx = wrap > 0 ? state.maxPx : settledPx;

    if (state.snapTween) {
      state.snapTween.kill();
      state.snapTween = null;
    }

    if (wrap < 0) applyProgress(state.maxPx);
    state.stopIdx = idx;
    state.target = settledPx;
    syncStageDots();

    if (idx !== prevIdx) {
      animateSceneEntrance(stop, wrap || (idx > prevIdx ? 1 : -1));
    }

    if (!window.gsap) {
      applyProgress(destPx);
      return;
    }

    const jumpDist = wrap ? 1 : Math.abs(idx - prevIdx);
    const dur = clamp(0.76 + jumpDist * 0.05, 0.78, 1.0);

    state.isSnapping = true;
    const proxy = { px: state.current };
    state.snapTween = window.gsap.to(proxy, {
      px: destPx,
      duration: dur,
      ease: "power4.out",
      onUpdate: () => {
        applyProgress(proxy.px);
      },
      onComplete: () => {
        state.isSnapping = false;
        state.snapTween = null;
        applyProgress(settledPx);
      }
    });
  }

  function currentNearestLabel() {
    const stop = state.stops[state.stopIdx];
    return stop ? stop.id : "hero";
  }

  function stepMagnetic(dir, deltaPx) {
    if (!state.stops.length || state.isSnapping) return;
    const stop = state.stops[state.stopIdx] || state.stops[0];
    const hasOverflow = stop.bottomPx - stop.topPx > 4;

    if (hasOverflow) {
      if (dir > 0 && state.current < stop.bottomPx - 4) {
        state.target = clamp(state.target + Math.abs(deltaPx), stop.topPx, stop.bottomPx);
        return;
      }
      if (dir < 0 && state.current > stop.topPx + 4) {
        state.target = clamp(state.target - Math.abs(deltaPx), stop.topPx, stop.bottomPx);
        return;
      }
    }

    const now = performance.now();
    if (now < state.snapLockUntil) return;

    const nextIdx = state.stopIdx + dir;
    const count = state.stops.length;
    const wrap = nextIdx >= count ? 1 : nextIdx < 0 ? -1 : 0;
    state.snapLockUntil = now + 280;
    state.wheelAccum = 0;
    snapToStop((nextIdx + count) % count, dir < 0 ? "bottom" : "top", wrap);
  }

  function onWheel(e) {
    if (!state.active || state.isGoing || state.isSnapping || isBlocked() || e.ctrlKey) return;
    if (isScrollableChild(e.target) || isInsideTunnelZone(e.target)) return;

    let delta = e.deltaY || e.deltaX || 0;
    if (e.deltaMode === 1) delta *= 24;
    else if (e.deltaMode === 2) delta *= state.vh;
    if (!delta) return;

    const now = performance.now();
    const stop = state.stops[state.stopIdx] || state.stops[0];
    const hasOverflow = stop && stop.bottomPx - stop.topPx > 4;
    const dir = delta > 0 ? 1 : -1;

    if (hasOverflow) {
      if ((dir > 0 && state.current < stop.bottomPx - 4) || (dir < 0 && state.current > stop.topPx + 4)) {
        state.target = clamp(state.target + delta * 0.85, stop.topPx, stop.bottomPx);
        state.lastWheelAt = now;
        return;
      }
    }

    if (now < state.snapLockUntil) {
      state.lastWheelAt = now;
      return;
    }

    if (now - state.lastWheelAt > 150) {
      state.wheelAccum = 0;
    }
    state.lastWheelAt = now;
    state.wheelAccum += delta;

    if (Math.abs(state.wheelAccum) >= 16) {
      const snapDir = state.wheelAccum > 0 ? 1 : -1;
      state.wheelAccum = 0;
      stepMagnetic(snapDir, delta);
    }
  }

  function onKeyDown(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    const activeEl = document.activeElement;
    if (
      activeEl &&
      (activeEl.tagName === "INPUT" ||
        activeEl.tagName === "TEXTAREA" ||
        activeEl.tagName === "SELECT" ||
        activeEl.isContentEditable)
    ) {
      return;
    }

    const curStop = state.stops[state.stopIdx];
    if (curStop && curStop.id === "tunnel" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("tunnel:step", { detail: { dir: e.key === "ArrowLeft" ? -1 : 1 } }));
      return;
    }

    if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) {
      e.preventDefault();
      stepMagnetic(1, 0.35 * state.vh);
    } else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) {
      e.preventDefault();
      stepMagnetic(-1, 0.35 * state.vh);
    } else if (e.key === "Home") {
      e.preventDefault();
      snapToStop(0, "top");
    } else if (e.key === "End") {
      e.preventDefault();
      snapToStop(state.stops.length - 1, "top");
    }
  }

  function onPointerDown(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    if (isInsideTunnelZone(e.target)) return;
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    if (e.target.closest("a, button, input")) return;
    state.dragging = true;
    state.lastPointerY = e.clientY;
    state.touchStartY = e.clientY;
  }

  function onPointerMove(e) {
    if (!state.dragging || !state.active) return;
    const dy = state.lastPointerY - e.clientY;
    state.lastPointerY = e.clientY;
    const stop = state.stops[state.stopIdx];
    if (stop && stop.bottomPx - stop.topPx > 4) {
      state.target = clamp(state.target + dy * 1.3, stop.topPx, stop.bottomPx);
    }
  }

  function onPointerUp(e) {
    if (!state.dragging || !state.active) return;
    state.dragging = false;
    const totalDy = state.touchStartY - e.clientY;
    if (Math.abs(totalDy) >= 36) {
      stepMagnetic(totalDy > 0 ? 1 : -1, totalDy);
    }
  }

  function onFocusIn(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    const scene = e.target.closest ? e.target.closest(".scene") : null;
    if (!scene || !scene.id) return;
    const idx = state.stops.findIndex((s) => s.id === scene.id);
    if (idx >= 0 && idx !== state.stopIdx) {
      goTo(scene.id, { instant: true });
    }
  }

  function onResize() {
    if (!state.active) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.active) buildTimeline(currentNearestLabel());
    }, 200);
  }

  function startTicker() {
    if (tickerFn || !window.gsap) return;
    tickerFn = (_time, deltaMs) => {
      if (!state.active || !state.master || !state.maxPx || state.isSnapping) return;
      const diff = state.target - state.current;
      if (Math.abs(diff) < 0.05) {
        if (state.current !== state.target) applyProgress(state.target);
        return;
      }
      const dt = clamp((deltaMs || 16.67) / 1000, 0.001, 0.05);
      const next = state.current + diff * (1 - Math.pow(1 - 0.14, dt * 60));
      applyProgress(next);
    };
    window.gsap.ticker.add(tickerFn);
  }

  function stopTicker() {
    if (tickerFn && window.gsap) {
      window.gsap.ticker.remove(tickerFn);
    }
    tickerFn = null;
  }

  function attachListeners() {
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onStageMouseMove, { passive: true });
    document.addEventListener("focusin", onFocusIn);
  }

  function detachListeners() {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onStageMouseMove);
    document.removeEventListener("focusin", onFocusIn);
  }

  function closeMenus() {
    const drawer = document.getElementById("menu-drawer");
    const menuBtn = document.getElementById("menu-toggle");
    if (drawer) {
      drawer.hidden = true;
      drawer.setAttribute("aria-hidden", "true");
    }
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  function goTo(id, opts) {
    closeMenus();
    if (!state.active || !state.master) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const idx = state.stops.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const destPx = state.stops[idx].topPx;
    const instant = opts && opts.instant;

    if (state.snapTween) {
      state.snapTween.kill();
      state.snapTween = null;
      state.isSnapping = false;
    }

    if (instant) {
      state.stopIdx = idx;
      state.target = destPx;
      applyProgress(destPx);
      syncStageDots();
      return;
    }

    const prevIdx = state.stopIdx;
    const stage = document.getElementById("stage");
    if (!stage || !window.gsap) return;
    state.isGoing = true;
    window.gsap.to(stage, {
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => {
        state.stopIdx = idx;
        state.target = destPx;
        applyProgress(destPx);
        syncStageDots();
        animateSceneEntrance(state.stops[idx], idx >= prevIdx ? 1 : -1);
        window.gsap.to(stage, {
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
          onComplete: () => {
            state.isGoing = false;
          }
        });
      }
    });
  }

  function init() {
    if (!mql.matches || isUserReducedMotion() || state.active) return;
    if (typeof window.gsap === "undefined") return;

    state.active = true;
    document.body.classList.add("is-stage");
    document.documentElement.dataset.headerTheme = "dark";
    state.lastHeaderTheme = "dark";

    const runBuild = () => {
      if (!state.active) return;
      buildTimeline();
      startTicker();
      attachListeners();

      const hash = (window.location.hash || "").replace(/^#/, "");
      if (hash && state.stops.some((s) => s.id === hash)) {
        goTo(hash, { instant: true });
      }
      document.dispatchEvent(new CustomEvent("stage:modechange", { detail: { active: true } }));
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runBuild);
    } else {
      runBuild();
    }
  }

  function destroy() {
    if (!state.active) return;
    state.active = false;
    stopTicker();
    detachListeners();
    clearTimeout(resizeTimer);
    if (state.snapTween) {
      state.snapTween.kill();
      state.snapTween = null;
      state.isSnapping = false;
    }
    if (state.master) {
      state.master.kill();
      state.master = null;
    }
    const stage = document.getElementById("stage");
    if (stage && window.gsap) {
      window.gsap.set(stage, { clearProps: "opacity" });
      window.gsap.set(stage.querySelectorAll(".scene, .stat-card, .hero-portrait-wrap, .engraving, .hero-copy, .contact-item, .cv-link"), {
        clearProps: "all"
      });
    }
    const rail = document.getElementById("stage-dots");
    if (rail) rail.innerHTML = "";
    document.querySelectorAll(".primary-nav a").forEach((link) => link.removeAttribute("aria-current"));
    document.body.classList.remove("is-stage", "at-cover");
    document.documentElement.dataset.headerTheme = "";
    state.target = 0;
    state.current = 0;
    state.stopIdx = 0;
    state.stops = [];
    state.lastProgress = -1;
  }

  function refresh() {
    if (!state.active) return;
    const label = currentNearestLabel();
    buildTimeline(label);
  }

  function handleQueryChange(e) {
    const shouldActivate = e.matches && !isUserReducedMotion();
    if (shouldActivate) {
      if (document.readyState !== "loading") init();
    } else {
      destroy();
    }
    document.dispatchEvent(new CustomEvent("stage:modechange", { detail: { active: shouldActivate } }));
  }

  function setReducedMotion(flag) {
    const reduced = Boolean(flag);
    if (reduced) {
      document.documentElement.dataset.motion = "reduced";
    } else {
      delete document.documentElement.dataset.motion;
    }
    try {
      localStorage.setItem("motion", reduced ? "reduced" : "full");
    } catch (e) {}

    if (reduced) {
      destroy();
    } else if (mql.matches && document.readyState !== "loading") {
      init();
    }
    document.dispatchEvent(new CustomEvent("stage:modechange", { detail: { active: state.active } }));
  }

  if (mql.addEventListener) {
    mql.addEventListener("change", handleQueryChange);
  } else if (mql.addListener) {
    mql.addListener(handleQueryChange);
  }

  window.Stage = {
    init,
    destroy,
    goTo,
    refresh,
    snapToStop,
    setReducedMotion,
    isActive: () => state.active,
    _stopIdx: () => state.stopIdx,
    _stops: () => state.stops.map((s) => ({ id: s.id, topPx: s.topPx, bottomPx: s.bottomPx })),
    _progress: () => (state.maxPx > 0 ? clamp(state.current / state.maxPx, 0, 1) : 0),
    _duration: () => (state.master ? state.master.duration() : 0)
  };
})();
