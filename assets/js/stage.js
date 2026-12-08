/**
 * Desktop multi-axis magnetic-scroll stage engine (>=1024px, motion allowed).
 * Coordinates clean, non-overlapping GSAP timelines (Y rise, curved L-turns,
 * horizontal quote tracks, 3D archive showcase, and footer dock) with true
 * magnetic page-to-page snapping and tall-section overflow support.
 */
(function () {
  "use strict";

  const STAGE_QUERY = "(min-width: 1024px)";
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
    kinTl: null,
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

  function setFloatingCta(progress, footerEl) {
    const cta = document.getElementById("floating-cta");
    if (!cta) return;
    cta.classList.toggle("is-collapsed", progress > 0.02);
    if (footerEl) {
      const r = footerEl.getBoundingClientRect();
      cta.classList.toggle("is-hidden", r.top < state.vh * 0.85);
    }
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
      const stop = state.stops[state.stopIdx];
      let label = "\u2193 VERTICAL";
      if (stop) {
        if (stop.id === "tunnel") label = "\u25CE 3D ARCHIVE";
        else if (stop.type === "track" || stop.type === "pass") label = "\u2192 HORIZONTAL";
        else if (stop.type === "rise-turn") label = "\u2199 MAGNETIC";
      }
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
  }

  function syncStageDots() {
    const rail = document.getElementById("stage-dots");
    if (!rail) return;
    const dots = rail.querySelectorAll(".stage-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === state.stopIdx);
    });
  }

  function applyProgress(px) {
    if (!state.master || !state.maxPx) return;
    const clampedPx = clamp(px, 0, state.maxPx);
    state.current = clampedPx;
    const p = clamp(clampedPx / state.maxPx, 0, 1);
    state.master.progress(p);
    state.lastProgress = p;
    updateHeaderTheme();
    setFloatingCta(p, document.getElementById("site-footer"));
    updateStageHud(p);
  }

  function onStageMouseMove(e) {
    if (!state.active || isBlocked() || !window.gsap) return;
    const nx = (e.clientX / Math.max(1, state.vw) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, state.vh) - 0.5) * 2;
    if (state.stopIdx === 0) {
      const wrap = document.querySelector("#hero .hero-portrait-wrap");
      const backdrop = document.querySelector("#hero .hero-backdrop-type");
      if (wrap) {
        window.gsap.to(wrap, { x: nx * 10, y: ny * 7, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      }
      if (backdrop) {
        window.gsap.to(backdrop, { x: -nx * 18, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      }
      return;
    }
    const stop = state.stops[state.stopIdx];
    if (stop && stop.type === "track" && stop.scene) {
      const bars = stop.scene.querySelectorAll(".skew-bar");
      if (bars.length) {
        window.gsap.to(bars, {
          x: -nx * 14,
          skewX: -11 + nx * 2.5,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    }
  }

  function triggerEdgeKinetics(fromIdx, toIdx, toStop) {
    const gsap = window.gsap;
    const host = document.getElementById("stage-kinetics");
    if (!gsap || !host || !state.active) return;

    if (state.kinTl) {
      state.kinTl.kill();
      state.kinTl = null;
    }

    const dir = toIdx >= fromIdx ? 1 : -1;
    const isHorizontal = Boolean(
      toStop && (toStop.type === "track" || toStop.type === "pass" || toStop.type === "tunnel")
    );

    const rightBlades = host.querySelectorAll(".kin-cluster--right .kin-blade");
    const leftBlades = host.querySelectorAll(".kin-cluster--left .kin-blade");
    const topBlades = host.querySelectorAll(".kin-cluster--top .kin-top-blade");

    const ktl = gsap.timeline({
      onComplete: () => {
        if (state.kinTl === ktl) state.kinTl = null;
      }
    });

    if (rightBlades.length) {
      const rPeakX = isHorizontal ? -18 : 18;
      ktl
        .fromTo(
          rightBlades,
          { xPercent: 125, skewX: -11.5, scaleX: 0.7, opacity: 0 },
          {
            xPercent: rPeakX,
            skewX: isHorizontal ? -15 : -11.5,
            scaleX: 1.35,
            opacity: 0.92,
            duration: 0.36,
            stagger: { each: 0.026, from: dir > 0 ? "start" : "end" },
            ease: "power3.out",
            overwrite: "auto"
          },
          0
        )
        .to(
          rightBlades,
          {
            xPercent: 130,
            skewX: -11.5,
            scaleX: 0.8,
            opacity: 0,
            duration: 0.5,
            stagger: { each: 0.026, from: dir > 0 ? "end" : "start" },
            ease: "power3.inOut",
            overwrite: "auto"
          },
          0.34
        );
    }

    if (leftBlades.length) {
      const lPeakX = isHorizontal ? 16 : -14;
      ktl
        .fromTo(
          leftBlades,
          { xPercent: -125, skewX: 10.5, scaleX: 0.7, opacity: 0 },
          {
            xPercent: lPeakX,
            skewX: isHorizontal ? 14 : 10.5,
            scaleX: 1.25,
            opacity: 0.86,
            duration: 0.36,
            stagger: { each: 0.028, from: dir > 0 ? "end" : "start" },
            ease: "power3.out",
            overwrite: "auto"
          },
          0.02
        )
        .to(
          leftBlades,
          {
            xPercent: -130,
            skewX: 10.5,
            scaleX: 0.8,
            opacity: 0,
            duration: 0.48,
            stagger: { each: 0.028, from: dir > 0 ? "start" : "end" },
            ease: "power3.inOut",
            overwrite: "auto"
          },
          0.36
        );
    }

    if (topBlades.length) {
      const tPeakY = isHorizontal ? -38 : 6;
      ktl
        .fromTo(
          topBlades,
          { yPercent: -125, skewX: -12, scaleY: 0.6, opacity: 0 },
          {
            yPercent: tPeakY,
            skewX: -12,
            scaleY: 1.18,
            opacity: 0.88,
            duration: 0.34,
            stagger: { each: 0.024, from: dir > 0 ? "edges" : "center" },
            ease: "power3.out",
            overwrite: "auto"
          },
          0.01
        )
        .to(
          topBlades,
          {
            yPercent: -130,
            skewX: -12,
            scaleY: 0.65,
            opacity: 0,
            duration: 0.48,
            stagger: { each: 0.024, from: dir > 0 ? "center" : "edges" },
            ease: "power2.inOut",
            overwrite: "auto"
          },
          0.35
        );
    }

    state.kinTl = ktl;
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

    const V = Math.max(window.innerHeight, 560);
    const W = Math.max(window.innerWidth, 1024);
    state.vh = V;
    state.vw = W;

    const u = (px) => px / V;

    if (state.master) {
      state.master.kill();
      state.master = null;
    }

    const scenes = Array.from(stage.querySelectorAll(".scene"));
    gsap.set(scenes, { clearProps: "x,y,opacity,autoAlpha,scale,xPercent,yPercent" });

    scenes.forEach((scene, idx) => {
      const type = scene.dataset.type || "rise";
      scene.style.zIndex = String(idx + 1);
      if (type === "base") {
        gsap.set(scene, { x: 0, y: 0, scale: 1, autoAlpha: 1 });
      } else if (type === "track") {
        gsap.set(scene, { x: W, y: 0, scale: 1 });
      } else if (type === "pass" || type === "tunnel") {
        gsap.set(scene, { x: W, y: 0, scale: 0.96 });
      } else if (type === "footer-rise") {
        gsap.set(scene, { x: 0, y: V, scale: 1 });
      } else {
        gsap.set(scene, { x: 0, y: V, scale: 0.96 });
      }
    });

    const allBars = stage.querySelectorAll(".skew-bar");
    gsap.set(allBars, { clearProps: "transform,opacity,clipPath" });
    gsap.set(stage.querySelectorAll(".stat-card, .hero-portrait-frame, .hero-copy, .contact-item, .cv-link"), {
      clearProps: "x,y,scale,xPercent,opacity"
    });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    const stops = [];
    let t = 0;
    let prevScene = null;
    let prevType = "base";
    let prevH = V;
    let prevRestY = 0;
    let prevCenterX = 0;
    let prevTrackW = W;

    scenes.forEach((scene, idx) => {
      const id = scene.id || "scene-" + idx;
      const type = scene.dataset.type || "rise";
      const theme = scene.dataset.theme || "light";
      const h = Math.max(scene.offsetHeight || V, 260);

      if (idx === 0) {
        tl.addLabel(id, 0);
        const photoFrame = scene.querySelector(".hero-portrait-frame");
        const heroCopy = scene.querySelector(".hero-copy");
        if (photoFrame) {
          tl.fromTo(photoFrame, { scale: 1 }, { scale: 0.92, duration: 1, ease: "none" }, 0);
        }
        if (heroCopy) {
          tl.fromTo(heroCopy, { y: 0 }, { y: -48, duration: 1, ease: "none" }, 0);
        }
        tl.set(scene, { autoAlpha: 0 }, 1.02);

        stops.push({
          idx: 0,
          id,
          type,
          theme,
          topTime: 0,
          bottomTime: 0,
          topPx: 0,
          bottomPx: 0,
          scene
        });
        prevScene = scene;
        prevType = type;
        prevH = h;
        prevRestY = 0;
        return;
      }

      const transDur = type === "footer-rise" ? clamp(u(h), 0.55, 0.95) : 1.0;

      // Animate outgoing previous scene cleanly off-screen
      if (prevScene) {
        if (prevType === "base") {
          // Handled during [0..1]
        } else if (type === "footer-rise") {
          // Shift contacts upward by exact footer height so footer docks cleanly at bottom
          tl.fromTo(
            prevScene,
            { y: prevRestY, x: 0, scale: 1 },
            { y: prevRestY - h, x: 0, scale: 1, duration: transDur, ease: "none", immediateRender: false },
            t
          );
        } else if (prevType === "track") {
          tl.fromTo(
            prevScene,
            { x: prevCenterX, y: 0, scale: 1 },
            { x: -prevTrackW, y: 0, scale: 1, duration: transDur, ease: "none", immediateRender: false },
            t
          );
          const barsOut = prevScene.querySelectorAll(".skew-curtain--out .skew-bar");
          if (barsOut.length) {
            tl.fromTo(
              barsOut,
              { scaleY: 0.82, yPercent: 0, opacity: 0.65 },
              {
                scaleY: 1.22,
                yPercent: -14,
                opacity: 0.98,
                duration: 0.72,
                stagger: 0.035,
                ease: "none",
                transformOrigin: "bottom center",
                immediateRender: false
              },
              t
            );
          }
        } else if (prevType === "rise-turn" || prevType === "pass") {
          tl.fromTo(
            prevScene,
            { x: 0, y: prevRestY, scale: 1 },
            { x: -W, y: prevRestY, scale: 0.94, duration: transDur, ease: "none", immediateRender: false },
            t
          );
        } else if (prevType === "tunnel") {
          tl.fromTo(
            prevScene,
            { x: 0, y: 0, scale: 1 },
            { x: 0, y: -V, scale: 0.94, duration: transDur, ease: "none", immediateRender: false },
            t
          );
        } else {
          tl.fromTo(
            prevScene,
            { x: 0, y: prevRestY, scale: 1 },
            { x: 0, y: -prevH, scale: 0.94, duration: transDur, ease: "none", immediateRender: false },
            t
          );
        }
      }

      // Animate incoming current scene cleanly to its settled viewport position
      if (type === "track") {
        const qs = scene.querySelector(".quote-sweep");
        const trackW = Math.max(scene.scrollWidth || W * 2.2, W * 1.6);
        const centerX = qs ? -(qs.offsetLeft + qs.offsetWidth / 2 - W / 2) : -Math.round(W * 0.45);
        tl.fromTo(
          scene,
          { x: W, y: 0, scale: 1 },
          { x: centerX, y: 0, scale: 1, duration: transDur, ease: "none", immediateRender: false },
          t
        );
        const barsIn = scene.querySelectorAll(".skew-curtain--in .skew-bar");
        if (barsIn.length) {
          tl.fromTo(
            barsIn,
            { scaleY: 1.18, yPercent: 22, opacity: 0.95 },
            {
              scaleY: 0.82,
              yPercent: 0,
              opacity: 0.65,
              duration: 0.78,
              stagger: 0.035,
              ease: "none",
              transformOrigin: "top center",
              immediateRender: false
            },
            t + 0.08
          );
        }
        prevCenterX = centerX;
        prevTrackW = trackW;
      } else if (type === "pass" || type === "tunnel") {
        tl.fromTo(
          scene,
          { x: W, y: 0, scale: 0.96 },
          { x: 0, y: 0, scale: 1, duration: transDur, ease: "none", immediateRender: false },
          t
        );
      } else if (type === "footer-rise") {
        tl.fromTo(
          scene,
          { x: 0, y: V, scale: 1 },
          { x: 0, y: V - h, scale: 1, duration: transDur, ease: "none", immediateRender: false },
          t
        );
      } else {
        tl.fromTo(
          scene,
          { x: 0, y: V, scale: 0.96 },
          { x: 0, y: 0, scale: 1, duration: transDur, ease: "none", immediateRender: false },
          t
        );
        if (id === "contacts") {
          const cards = scene.querySelectorAll(".contact-item, .cv-link");
          if (cards.length) {
            tl.fromTo(
              cards,
              { xPercent: (i) => 12 * (i + 1) },
              { xPercent: 0, duration: transDur * 0.9, ease: "none", immediateRender: false },
              t
            );
          }
        }
      }

      t += transDur;
      const topTime = t;
      tl.addLabel(id, topTime);

      // Internal vertical scroll range ONLY when scene content genuinely exceeds viewport height
      let bottomTime = topTime;
      let restY = 0;
      if (type !== "track" && type !== "tunnel" && type !== "footer-rise" && h > V + 48) {
        const ovDur = u(h - V);
        restY = V - h;
        tl.fromTo(
          scene,
          { y: 0 },
          { y: restY, duration: ovDur, ease: "none", immediateRender: false },
          topTime
        );
        t += ovDur;
        bottomTime = t;
      }

      stops.push({
        idx: stops.length,
        id,
        type,
        theme,
        topTime,
        bottomTime,
        topPx: topTime * V,
        bottomPx: bottomTime * V,
        scene
      });

      prevScene = scene;
      prevType = type;
      prevH = h;
      prevRestY = restY;
    });

    state.master = tl;
    state.stops = stops;
    const totalUnits = Math.max(1, tl.duration());
    state.maxPx = totalUnits * V;

    // Recompute pixel bounds cleanly from exact duration
    state.stops.forEach((s) => {
      s.topPx = clamp(s.topTime * V, 0, state.maxPx);
      s.bottomPx = clamp(s.bottomTime * V, 0, state.maxPx);
    });

    let targetStopIdx = clamp(state.stopIdx, 0, Math.max(0, state.stops.length - 1));
    if (preserveLabel) {
      const found = state.stops.findIndex((s) => s.id === preserveLabel);
      if (found >= 0) targetStopIdx = found;
    }

    state.stopIdx = targetStopIdx;
    const destPx = state.stops[targetStopIdx] ? state.stops[targetStopIdx].topPx : 0;
    state.target = destPx;
    applyProgress(destPx);
    renderStageDots();
  }

  function snapToStop(nextIdx, edge) {
    if (!state.active || !state.master || !state.stops.length) return;
    const prevIdx = state.stopIdx;
    const idx = clamp(nextIdx, 0, state.stops.length - 1);
    const stop = state.stops[idx];
    const destPx = edge === "bottom" ? stop.bottomPx : stop.topPx;

    if (state.snapTween) {
      state.snapTween.kill();
      state.snapTween = null;
    }

    state.stopIdx = idx;
    state.target = destPx;
    syncStageDots();

    if (idx !== prevIdx) {
      triggerEdgeKinetics(prevIdx, idx, stop);
      animateSceneEntrance(stop, idx > prevIdx ? 1 : -1);
    }

    if (!window.gsap) {
      applyProgress(destPx);
      return;
    }

    const jumpDist = Math.abs(idx - prevIdx);
    const dur = clamp(0.86 + jumpDist * 0.06, 0.88, 1.15);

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
        applyProgress(destPx);
      }
    });
  }

  function currentNearestLabel() {
    const stop = state.stops[state.stopIdx];
    return stop ? stop.id : "hero";
  }

  function stepMagnetic(dir, deltaPx) {
    if (!state.stops.length) return;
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

    const nextIdx = clamp(state.stopIdx + dir, 0, state.stops.length - 1);
    if (nextIdx !== state.stopIdx) {
      state.snapLockUntil = now + 280;
      state.wheelAccum = 0;
      snapToStop(nextIdx, dir < 0 ? "bottom" : "top");
    }
  }

  function onWheel(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    if (isScrollableChild(e.target) || isInsideTunnelZone(e.target)) return;

    let delta = e.deltaY || e.deltaX || 0;
    if (e.deltaMode === 1) delta *= 24;
    else if (e.deltaMode === 2) delta *= state.vh;
    if (!delta) return;

    const now = performance.now();
    const stop = state.stops[state.stopIdx] || state.stops[0];
    const hasOverflow = stop && stop.bottomPx - stop.topPx > 4;
    const dir = delta > 0 ? 1 : -1;

    // Allow smooth internal scroll when viewing an expanded tall section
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
      const btn = document.getElementById(e.key === "ArrowLeft" ? "tunnel-prev" : "tunnel-next");
      if (btn) btn.click();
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
    const chaptersMenu = document.getElementById("chapters-menu");
    const chaptersBtn = document.getElementById("chapters-toggle");
    if (chaptersMenu) chaptersMenu.hidden = true;
    if (chaptersBtn) chaptersBtn.setAttribute("aria-expanded", "false");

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
    if (idx !== prevIdx) {
      triggerEdgeKinetics(prevIdx, idx, state.stops[idx]);
    }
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
    if (state.kinTl) {
      state.kinTl.kill();
      state.kinTl = null;
    }
    if (state.master) {
      state.master.kill();
      state.master = null;
    }
    const kinHost = document.getElementById("stage-kinetics");
    if (kinHost && window.gsap) {
      window.gsap.set(kinHost.querySelectorAll(".kin-blade, .kin-top-blade"), { clearProps: "all" });
    }
    const stage = document.getElementById("stage");
    if (stage && window.gsap) {
      window.gsap.set(stage, { clearProps: "opacity" });
      window.gsap.set(stage.querySelectorAll(".scene, .skew-bar, .stat-card, .hero-portrait-wrap, .hero-portrait-frame, .hero-backdrop-type, .hero-copy, .contact-item, .cv-link"), {
        clearProps: "all"
      });
    }
    const rail = document.getElementById("stage-dots");
    if (rail) rail.innerHTML = "";
    document.body.classList.remove("is-stage");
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
