/**
 * Desktop "belok-belok" virtual-scroll stage engine (>=1024px, motion allowed).
 * Coordinates multi-axis GSAP timelines (Y rise, curved Y+X corners, X tracks,
 * skew-grid curtains, and CSS 3D perspective Z-tunnel) from a single virtual
 * scroll offset while preserving native vertical Lenis/ScrollTrigger on <1024px.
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
    dragging: false,
    lastPointerY: 0,
    tunnelCards: [],
    tunnelState: { z: 0 }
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
    const el = document.elementFromPoint(Math.round(state.vw * 0.5), 40);
    const scene = el ? el.closest(".scene") : null;
    const next = (scene && scene.dataset.theme) || "light";
    if (next !== state.lastHeaderTheme) {
      state.lastHeaderTheme = next;
      document.documentElement.dataset.headerTheme = next;
    }
  }

  function updateStageHud(progress) {
    const dirEl = document.getElementById("stage-hud-dir");
    const pctEl = document.getElementById("stage-hud-pct");
    if (!dirEl && !pctEl) return;

    if (pctEl) {
      pctEl.textContent = Math.round(clamp(progress, 0, 1) * 100) + "%";
    }
    if (dirEl && state.active) {
      const centerEl = document.elementFromPoint(Math.round(state.vw * 0.5), Math.round(state.vh * 0.5));
      const scene = centerEl ? centerEl.closest(".scene") : null;
      let label = "\u2193 VERTICAL";
      if (scene) {
        const type = scene.dataset.type || "";
        if (scene.id === "tunnel" || type === "tunnel") {
          label = "\u25CE 3D TUNNEL";
        } else if (type === "track" || type === "pass") {
          label = "\u2192 HORIZONTAL";
        } else if (type === "rise-turn") {
          const tr = getComputedStyle(scene).transform;
          const m = tr && tr.match(/^matrix\(([^)]+)\)$/);
          const tx = m ? parseFloat(m[1].split(",")[4]) : 0;
          if (Math.abs(tx) > 4) label = "\u2199 CURVE TURN";
        }
      }
      if (dirEl.textContent !== label) dirEl.textContent = label;
    }
  }

  function onStageMouseMove(e) {
    if (!state.active || isBlocked() || state.lastProgress >= 0.08 || !window.gsap) return;
    const nx = (e.clientX / Math.max(1, state.vw) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, state.vh) - 0.5) * 2;
    const wrap = document.querySelector("#hero .hero-portrait-wrap");
    const backdrop = document.querySelector("#hero .hero-backdrop-type");
    if (wrap) {
      window.gsap.to(wrap, { x: nx * 10, y: ny * 7, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    }
    if (backdrop) {
      window.gsap.to(backdrop, { x: -nx * 18, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    }
  }

  function updateTunnel(zVal) {
    const inner = document.getElementById("tunnel-inner");
    const capEyebrow = document.getElementById("tunnel-caption-eyebrow");
    const capTitle = document.getElementById("tunnel-caption-title");
    if (!inner || !state.tunnelCards.length) return;

    inner.style.transform = "translateZ(" + zVal.toFixed(1) + "px)";

    let closestCard = null;
    let closestDist = Infinity;

    for (let i = 0; i < state.tunnelCards.length; i++) {
      const card = state.tunnelCards[i];
      const baseZ = 900 * i;
      const effZ = zVal - baseZ;
      let op = 1;
      if (effZ > 300) {
        op = effZ >= 650 ? 0 : 1 - (effZ - 300) / 350;
      } else if (effZ < -2600) {
        op = clamp(1 - (-effZ - 2600) / 900, 0.12, 1);
      }
      card.style.opacity = op.toFixed(3);

      const dist = Math.abs(effZ);
      if (effZ <= 360 && dist < closestDist) {
        closestDist = dist;
        closestCard = card;
      }
    }

    if (closestCard && capEyebrow && capTitle) {
      capEyebrow.textContent = closestCard.dataset.eyebrow || "";
      capTitle.textContent = closestCard.dataset.title || "";
    }
  }

  function setupTunnelCards() {
    const cards = Array.from(document.querySelectorAll("#tunnel .tunnel-card"));
    state.tunnelCards = cards;
    const inner = document.getElementById("tunnel-inner");
    if (inner) inner.style.transform = "translateZ(0px)";

    cards.forEach((card, i) => {
      const xOff = (i % 2 === 0 ? -1 : 1) * (i === 0 ? 12 : 20);
      const yOff = ((i % 3) - 1) * 7;
      card.style.transform =
        "translate(-50%, -50%) translate3d(" + xOff + "vw, " + yOff + "vh, " + (-900 * i) + "px)";
      card.style.opacity = i < 4 ? "1" : "0.25";
    });
    updateTunnel(0);
  }

  function buildTimeline(preserveLabel) {
    const gsap = window.gsap;
    const stage = document.getElementById("stage");
    if (!gsap || !stage) return;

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
    gsap.set(scenes, { clearProps: "x,y,opacity,scale,xPercent,yPercent" });

    // Prepare starting positions in reverse visual stack (later scenes overlap from higher z-index)
    scenes.forEach((scene, idx) => {
      const type = scene.dataset.type || "rise";
      scene.style.zIndex = String(idx + 1);
      if (type === "base") {
        gsap.set(scene, { x: 0, y: 0 });
      } else if (type === "track" || type === "pass" || type === "tunnel") {
        gsap.set(scene, { x: W, y: 0 });
      } else {
        gsap.set(scene, { x: 0, y: V });
      }
    });

    // Reset curtain bars & inner parallax targets before measuring
    const allBars = stage.querySelectorAll(".skew-bar");
    gsap.set(allBars, { clearProps: "clipPath" });
    gsap.set(stage.querySelectorAll(".stat-card, .hero-portrait-frame, .hero-copy, .contact-card"), {
      clearProps: "x,y,scale,xPercent"
    });

    setupTunnelCards();

    const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    let prevExitStart = null;
    let prevEnd = 0;
    let prevType = "base";
    const footerScene = document.getElementById("site-footer");
    const footerH = footerScene ? Math.max(footerScene.offsetHeight || Math.round(V * 0.7), 300) : Math.round(V * 0.7);

    scenes.forEach((scene, idx) => {
      const id = scene.id;
      const type = scene.dataset.type || "rise";
      const h = Math.max(scene.offsetHeight || V, 260);
      const nextScene = scenes[idx + 1] || null;
      const nextIsFooter = nextScene && nextScene.dataset.type === "footer-rise";

      const getRiseStart = () => {
        if (prevType === "base") return 0.05;
        if (prevType === "track" || prevType === "pass") return Math.max(0, prevEnd - u(W));
        return Math.max(0, prevEnd - 1.0);
      };

      if (type === "base") {
        tl.addLabel(id, 0);
        const photoFrame = scene.querySelector(".hero-portrait-frame");
        const heroCopy = scene.querySelector(".hero-copy");
        if (photoFrame) {
          tl.fromTo(photoFrame, { scale: 1 }, { scale: 0.9, duration: 1, ease: "sine.inOut" }, 0);
        }
        if (heroCopy) {
          tl.fromTo(heroCopy, { y: 0 }, { y: -60, duration: 1, ease: "sine.out" }, 0);
        }
        tl.set(scene, { autoAlpha: 0 }, 1.1);
        prevEnd = 1.05;
        prevExitStart = null;
        prevType = "base";
        return;
      }

      if (type === "rise") {
        const startT = getRiseStart();
        const endY = nextIsFooter ? (V - footerH - h) : -h;
        const dur = nextIsFooter ? u(h + footerH) : u(V + h);
        tl.fromTo(scene, { y: V, x: 0 }, { y: endY, duration: dur, ease: "none", immediateRender: false }, startT);
        tl.addLabel(id, startT + u(V));

        if (id === "contacts") {
          const cards = scene.querySelectorAll(".contact-item, .cv-link");
          if (cards.length) {
            tl.fromTo(
              cards,
              { xPercent: (i) => 15 * (i + 1) },
              { xPercent: 0, duration: Math.min(dur * 0.65, u(V) * 1.1), ease: "sine.out", immediateRender: false },
              startT
            );
          }
        }

        prevExitStart = null;
        prevEnd = startT + dur;
        prevType = nextIsFooter ? "contacts-before-footer" : "rise";
        return;
      }

      if (type === "rise-turn") {
        const startT = getRiseStart();
        const restY = Math.min(0, V - h);
        const durY = u(V - restY);
        const durX = u(W);
        const yEnd = startT + durY;
        const xStart = Math.max(startT + 0.1, yEnd - 0.35);

        tl.fromTo(scene, { y: V }, { y: restY, duration: durY, ease: "sine.out", immediateRender: false }, startT);
        tl.fromTo(scene, { x: 0 }, { x: -W, duration: durX, ease: "sine.in", immediateRender: false }, xStart);
        tl.addLabel(id, startT + Math.min(durY, u(V)));

        if (id === "numbers") {
          const statCards = scene.querySelectorAll(".stat-card");
          if (statCards.length) {
            tl.fromTo(
              statCards,
              { y: 0 },
              { y: -40, duration: durY + 0.25, ease: "sine.inOut", stagger: 0.03, immediateRender: false },
              startT
            );
          }
        }

        prevExitStart = xStart;
        prevEnd = xStart + durX;
        prevType = "rise-turn";
        return;
      }

      if (type === "track") {
        const startT = prevExitStart !== null ? prevExitStart : Math.max(0, prevEnd - 0.5);
        const trackW = Math.max(scene.scrollWidth || W * 2.2, W * 1.6);
        const dur = u(W + trackW);

        tl.fromTo(scene, { x: W, y: 0 }, { x: -trackW, duration: dur, ease: "none", immediateRender: false }, startT);
        tl.addLabel(id, startT + u(W) * 0.9);

        const barsIn = scene.querySelectorAll(".skew-curtain--in .skew-bar");
        if (barsIn.length) {
          tl.fromTo(
            barsIn,
            { clipPath: "inset(0% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, stagger: 0.05, ease: "power2.out", immediateRender: false },
            startT + 0.15
          );
        }

        const barsOut = scene.querySelectorAll(".skew-curtain--out .skew-bar");
        if (barsOut.length) {
          tl.fromTo(
            barsOut,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, stagger: 0.05, ease: "power2.in", immediateRender: false },
            startT + Math.max(0.5, dur - 1.35)
          );
        }

        prevExitStart = null;
        prevEnd = startT + dur;
        prevType = "track";
        return;
      }

      if (type === "pass") {
        const startT = prevExitStart !== null ? prevExitStart : Math.max(0, prevEnd - 0.6);
        const dur = u(2 * W);
        tl.fromTo(scene, { x: W, y: 0 }, { x: -W, duration: dur, ease: "none", immediateRender: false }, startT);
        tl.addLabel(id, startT + u(W));
        prevExitStart = null;
        prevEnd = startT + dur;
        prevType = "pass";
        return;
      }

      if (type === "tunnel") {
        const startT = prevExitStart !== null ? prevExitStart : Math.max(0, prevEnd - 0.6);
        const enterDur = u(W);
        const holdStart = startT + enterDur;
        const zDur = 4.9;
        const zEnd = holdStart + zDur;
        const exitDur = 1.0;

        tl.fromTo(scene, { x: W, y: 0 }, { x: 0, duration: enterDur, ease: "sine.out", immediateRender: false }, startT);
        tl.addLabel(id, holdStart + 0.1);

        const nCards = Math.max(1, state.tunnelCards.length);
        const maxZ = 900 * (nCards - 1) + 600;
        state.tunnelState.z = 0;

        tl.fromTo(
          state.tunnelState,
          { z: 0 },
          {
            z: maxZ,
            duration: zDur,
            ease: "none",
            onUpdate: () => updateTunnel(state.tunnelState.z)
          },
          holdStart
        );

        tl.fromTo(scene, { y: 0 }, { y: -V, duration: exitDur, ease: "none", immediateRender: false }, zEnd);

        prevExitStart = null;
        prevEnd = zEnd + exitDur;
        prevType = "tunnel";
        return;
      }

      if (type === "footer-rise") {
        const dur = u(h);
        const startT = Math.max(0, prevEnd - dur);
        tl.fromTo(scene, { y: V, x: 0 }, { y: V - h, duration: dur, ease: "none", immediateRender: false }, startT);
        tl.addLabel(id, startT + dur);
        prevEnd = startT + dur;
        prevType = "footer-rise";
      }
    });

    state.master = tl;
    const totalUnits = Math.max(1, tl.duration());
    state.maxPx = totalUnits * V;

    if (preserveLabel && tl.labels[preserveLabel] !== undefined) {
      const targetPx = clamp(tl.labels[preserveLabel] * V, 0, state.maxPx);
      state.target = targetPx;
      state.current = targetPx;
    } else {
      state.target = clamp(state.target, 0, state.maxPx);
      state.current = clamp(state.current, 0, state.maxPx);
    }

    const p = state.maxPx > 0 ? clamp(state.current / state.maxPx, 0, 1) : 0;
    tl.progress(p);
    state.lastProgress = p;
    updateHeaderTheme();
    setFloatingCta(p, document.getElementById("site-footer"));
    updateStageHud(p);
  }

  function currentNearestLabel() {
    if (!state.master || !state.maxPx) return "hero";
    const curUnit = (state.current / state.maxPx) * state.master.duration();
    let bestId = "hero";
    let bestDiff = Infinity;
    for (const [id, time] of Object.entries(state.master.labels)) {
      const d = Math.abs(time - curUnit);
      if (d < bestDiff) {
        bestDiff = d;
        bestId = id;
      }
    }
    return bestId;
  }

  function onWheel(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    if (isScrollableChild(e.target)) return;
    let delta = e.deltaY || e.deltaX || 0;
    if (e.deltaMode === 1) delta *= 16;
    else if (e.deltaMode === 2) delta *= state.vh;
    state.target = clamp(state.target + delta * 0.75, 0, state.maxPx);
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

    let delta = null;
    if (e.key === "ArrowDown") delta = 0.12 * state.vh;
    else if (e.key === "ArrowUp") delta = -0.12 * state.vh;
    else if (e.key === "PageDown" || (e.key === " " && !e.shiftKey)) delta = 0.85 * state.vh;
    else if (e.key === "PageUp" || (e.key === " " && e.shiftKey)) delta = -0.85 * state.vh;
    else if (e.key === "Home") {
      e.preventDefault();
      state.target = 0;
      return;
    } else if (e.key === "End") {
      e.preventDefault();
      state.target = state.maxPx;
      return;
    }

    if (delta !== null) {
      e.preventDefault();
      state.target = clamp(state.target + delta, 0, state.maxPx);
    }
  }

  function onPointerDown(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    if (e.target.closest("a, button, input")) return;
    state.dragging = true;
    state.lastPointerY = e.clientY;
  }

  function onPointerMove(e) {
    if (!state.dragging || !state.active) return;
    const dy = state.lastPointerY - e.clientY;
    state.lastPointerY = e.clientY;
    state.target = clamp(state.target + dy * 1.5, 0, state.maxPx);
  }

  function onPointerUp() {
    state.dragging = false;
  }

  function onFocusIn(e) {
    if (!state.active || state.isGoing || isBlocked()) return;
    const scene = e.target.closest ? e.target.closest(".scene") : null;
    if (!scene || !scene.id) return;
    const r = scene.getBoundingClientRect();
    const onScreen = r.right > 40 && r.left < state.vw - 40 && r.bottom > 40 && r.top < state.vh - 40;
    if (!onScreen) {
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
    const footerEl = document.getElementById("site-footer");
    tickerFn = (_time, deltaMs) => {
      if (!state.active || !state.master || !state.maxPx) return;
      const diff = state.target - state.current;
      if (Math.abs(diff) < 0.05 && Math.abs(state.lastProgress - state.current / state.maxPx) < 1e-5) {
        return;
      }
      const dt = clamp((deltaMs || 16.67) / 1000, 0.001, 0.05);
      if (Math.abs(diff) < 0.05) {
        state.current = state.target;
      } else {
        state.current += diff * (1 - Math.pow(1 - 0.085, dt * 60));
      }
      const p = clamp(state.current / state.maxPx, 0, 1);
      state.master.progress(p);
      state.lastProgress = p;
      updateHeaderTheme();
      setFloatingCta(p, footerEl);
      updateStageHud(p);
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

    const labelTime = state.master.labels[id];
    if (labelTime === undefined) return;
    const destPx = clamp(labelTime * state.vh, 0, state.maxPx);
    const instant = opts && opts.instant;

    if (instant) {
      state.target = destPx;
      state.current = destPx;
      const p = state.maxPx > 0 ? clamp(destPx / state.maxPx, 0, 1) : 0;
      state.master.progress(p);
      state.lastProgress = p;
      updateHeaderTheme();
      setFloatingCta(p, document.getElementById("site-footer"));
      updateStageHud(p);
      return;
    }

    const stage = document.getElementById("stage");
    if (!stage || !window.gsap) return;
    state.isGoing = true;
    window.gsap.to(stage, {
      opacity: 0,
      duration: 0.32,
      ease: "power2.in",
      onComplete: () => {
        state.target = destPx;
        state.current = destPx;
        const p = state.maxPx > 0 ? clamp(destPx / state.maxPx, 0, 1) : 0;
        state.master.progress(p);
        state.lastProgress = p;
        updateHeaderTheme();
        setFloatingCta(p, document.getElementById("site-footer"));
        updateStageHud(p);
        window.gsap.to(stage, {
          opacity: 1,
          duration: 0.35,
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
      if (hash && state.master && state.master.labels[hash] !== undefined) {
        goTo(hash, { instant: true });
      }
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
    if (state.master) {
      state.master.kill();
      state.master = null;
    }
    const stage = document.getElementById("stage");
    if (stage && window.gsap) {
      window.gsap.set(stage, { clearProps: "opacity" });
      window.gsap.set(stage.querySelectorAll(".scene, .skew-bar, .stat-card, .hero-portrait-wrap, .hero-portrait-frame, .hero-backdrop-type, .hero-copy, .contact-item, .cv-link"), {
        clearProps: "all"
      });
    }
    const inner = document.getElementById("tunnel-inner");
    if (inner) inner.style.transform = "";
    state.tunnelCards.forEach((c) => {
      c.style.transform = "";
      c.style.opacity = "";
    });
    document.body.classList.remove("is-stage");
    document.documentElement.dataset.headerTheme = "";
    state.target = 0;
    state.current = 0;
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
    setReducedMotion,
    isActive: () => state.active,
    _progress: () => (state.maxPx > 0 ? clamp(state.current / state.maxPx, 0, 1) : 0),
    _duration: () => (state.master ? state.master.duration() : 0)
  };
})();
