/* High-Craft Editorial & Physics Motion Engine — Islam Khaled Portfolio */
(() => {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  const root = document.documentElement;
  const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (FINE) root.classList.add("fine");
  if (RM) root.classList.add("rm");

  let lang = "en";
  const slideFull = (s) => (lang === "en" && s.fullEn ? s.fullEn : s.full);
  const slideSm = (s) => (lang === "en" && s.smEn ? s.smEn : s.sm);
  const showcaseImg = (item) => (lang === "en" && item.imageEn ? item.imageEn : item.image);
  let activeCategory = "all";
  let activeView = "sphere";
  let activeSection = "home";
  let toastTimer = null;
  let soundOn = false;
  let audioCtx = null;

  // Synthesized Tactile Micro-Sound Engine (Web Audio API, clearly audible studio UI tones)
  function playTone(freq = 520, dur = 0.07, vol = 0.14, type = "triangle", delay = 0) {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();

      const fire = () => {
        const now = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        // Lift legacy low volumes into a clean, clearly audible laptop-speaker range
        const level = Math.max(0.08, Math.min(0.24, vol < 0.05 ? vol * 4.5 : vol));
        const length = Math.max(0.055, dur);

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.14, now + length);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(level, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + length);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + length + 0.01);
      };

      if (audioCtx.state === "suspended") {
        audioCtx.resume().then(fire).catch(() => {});
      } else {
        fire();
      }
    } catch {}
  }

  function playChime() {
    playTone(523.25, 0.11, 0.16, "triangle", 0);
    playTone(783.99, 0.15, 0.15, "sine", 0.065);
  }

  // Scroll velocity tracker for kinetic ribbons & parallax
  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const getDict = () => C.i18n[lang];
  const resolveKey = (obj, path) => path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);

  /* ========================================================================
     1. TOAST HELPER
     ======================================================================== */
  const toastEl = $("#toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ========================================================================
     2. EXACT REFERENCE AUTO-FIT MONUMENTAL DISPLAY TYPOGRAPHY
     ======================================================================== */
  function fitText(el) {
    const inner = el.firstElementChild || el;
    const availW = el.clientWidth;
    if (availW <= 0) return;

    const ratio = parseFloat(el.dataset.ratio || "0.94");
    const cap = parseFloat(el.dataset.max || "2000");

    el.style.fontSize = "100px";
    const measured = inner.offsetWidth || inner.scrollWidth;
    if (measured <= 0) return;

    const nextSize = Math.min(cap, Math.max(28, (100 * (availW * ratio)) / measured));
    el.style.fontSize = `${nextSize.toFixed(1)}px`;
  }

  function fitAll() {
    $$("[data-fit]").forEach(fitText);
    const mainWord = $("#heroWord");
    const echoWord = $(".hero-word .echo");
    if (mainWord && echoWord) {
      echoWord.style.fontSize = mainWord.style.fontSize;
    }
  }

  /* ========================================================================
     3. CINEMATIC INTRO PRELOADER & HERO CHARACTER STAGGER
     ======================================================================== */
  function initIntro() {
    const intro = $("#intro");
    const introTitle = $("#introTitle");
    const fill = $("#introFill");
    const count = $("#introCount");
    const heroWord = $("#heroWord > span");

    // Staggered per-character entrance inside Intro Preloader
    if (introTitle && !RM) {
      const txt = "Islam Khaled";
      introTitle.innerHTML =
        txt
          .split("")
          .map((ch) => `<span class="intro-char">${ch === " " ? "&nbsp;" : ch}</span>`)
          .join("") + `<span class="intro-dot">.</span>`;
      $$(".intro-char, .intro-dot", introTitle).forEach((el, idx) => {
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 110%, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 620,
            delay: 60 + idx * 36,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both"
          }
        );
      });
    }

    if (heroWord && !RM) {
      const html = heroWord.innerHTML;
      const parts = html.split(/(<br[^>]*>)/i);
      const wrapped = parts
        .map((part) => {
          if (/^<br/i.test(part)) return part;
          return part
            .split("")
            .map((ch) => `<span class="hero-char">${ch === " " ? "&nbsp;" : ch}</span>`)
            .join("");
        })
        .join("");
      heroWord.innerHTML = wrapped;
      $("#heroWord")?.classList.add("is-split");
      const echoSpan = $(".hero-word .echo > span");
      if (echoSpan) echoSpan.innerHTML = wrapped;
    }

    const animateHeroIn = () => {
      if (RM) return;
      if (heroWord) {
        $$(".hero-char", heroWord).forEach((ch, idx) => {
          ch.animate(
            [
              { opacity: 0, transform: "translate3d(0, 44px, 0) scale(0.92)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
            ],
            {
              duration: 780,
              delay: idx * 36,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both"
            }
          );
        });
      }
      const copyEls = $$(".hero-hello, .hero-role, .hero-lead, .hero-cta");
      copyEls.forEach((el, idx) => {
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 26px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 680,
            delay: 140 + idx * 80,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both"
          }
        );
      });
      const fig = $("#heroFigure");
      if (fig) {
        fig.animate(
          [
            { opacity: 0, transform: "translate3d(0, 32px, 0) scale(0.96)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 920, delay: 80, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" }
        );
      }
    };

    if (!intro || RM) {
      if (intro) intro.remove();
      fitAll();
      return;
    }

    const start = performance.now();
    const duration = 1500;
    let finished = false;
    let maxPct = 0;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      // Strictly monotonic cinema ease-out (000 -> 100 with zero backward jump)
      const eased = 1 - Math.pow(1 - p, 2.5);
      const pct = Math.max(maxPct, Math.min(100, Math.round(eased * 100)));
      maxPct = pct;
      if (fill) fill.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
      if (count) count.textContent = String(pct).padStart(3, "0");

      if (p < 1) {
        requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        if (fill) fill.style.transform = "scaleX(1)";
        if (count) count.textContent = "100";
        // Confident hold at 100 -> Theatrical upward curtain lift!
        setTimeout(() => {
          intro.classList.add("is-lifting");
          requestAnimationFrame(() => {
            intro.classList.add("is-done");
            setTimeout(animateHeroIn, 240);
            setTimeout(() => intro.remove(), 1050);
          });
        }, 260);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     4. HERO NEURAL CONSTELLATION CANVAS (MOUSE-REACTIVE)
     ======================================================================== */
  function initHeroCanvas() {
    const canvas = $("#heroCanvas");
    if (!canvas || RM) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let visible = true;
    const mouse = { x: -999, y: -999 };
    const pts = [];
    const COUNT = window.innerWidth < 768 ? 22 : 48;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    for (let i = 0; i < COUNT; i++) {
      pts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: 1.1 + Math.random() * 1.6
      });
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false;
    });
    io.observe(canvas);

    window.addEventListener("resize", resize, { passive: true });
    if (FINE) {
      window.addEventListener(
        "pointermove",
        (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
        },
        { passive: true }
      );
    }

    function loop() {
      requestAnimationFrame(loop);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        const dxm = a.x - mouse.x;
        const dym = a.y - mouse.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 150 && dm > 1) {
          a.x += (dxm / dm) * 0.55;
          a.y += (dym / dm) * 0.55;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(110, 231, 183, 0.38)";
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 142) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - dist / 142) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(loop);
  }

  /* ========================================================================
     5. FLOATING LIQUID-PILL NAVBAR & SCROLLSPY
     ======================================================================== */
  const nav = $("#nav");
  const navLinksWrap = $("#navLinks");
  const navPill = $("#navPill");
  const navGhost = $("#navGhost");

  function positionPill(pillEl, targetLink) {
    if (!pillEl || !navLinksWrap || !targetLink) {
      if (pillEl) pillEl.style.opacity = "0";
      return;
    }
    const wrapRect = navLinksWrap.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    if (wrapRect.width === 0 || linkRect.width === 0) return;

    const x = linkRect.left - wrapRect.left;
    pillEl.style.left = "0px";
    pillEl.style.right = "auto";
    pillEl.style.width = `${linkRect.width}px`;
    pillEl.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
    pillEl.style.opacity = "1";
  }

  function setActiveSection(secId) {
    activeSection = secId;
    const links = $$(".nav-link", navLinksWrap);
    let activeEl = null;
    links.forEach((a) => {
      const match = a.dataset.sec === secId;
      a.classList.toggle("is-active", match);
      if (match) activeEl = a;
    });
    positionPill(navPill, activeEl);

    const cta = $(".nav-cta");
    if (cta) cta.classList.toggle("is-active", secId === "contact");

    $$(".mnav-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.sec === secId);
    });
  }

  function initNav() {
    $$(".nav-link", navLinksWrap).forEach((link) => {
      link.addEventListener("mouseenter", () => positionPill(navGhost, link));
    });
    navLinksWrap?.addEventListener("mouseleave", () => {
      if (navGhost) navGhost.style.opacity = "0";
    });

    const sections = ["home", "about", "services", "work", "videos", "engineering", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 24);
      const mid = window.scrollY + window.innerHeight * 0.36;
      let current = "home";
      for (const sec of sections) {
        if (sec.offsetTop <= mid) current = sec.id;
      }
      if (current !== activeSection) setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const burger = $("#burger");
    const mnav = $("#mnav");
    const toggleMobile = (open) => {
      const next = typeof open === "boolean" ? open : !mnav.classList.contains("is-open");
      mnav.classList.toggle("is-open", next);
      mnav.setAttribute("aria-hidden", String(!next));
      burger.classList.toggle("is-open", next);
      burger.setAttribute("aria-expanded", String(next));
      root.classList.toggle("lock", next);
      $$(".mnav-link", mnav).forEach((el, idx) => {
        el.style.transitionDelay = next ? `${80 + idx * 45}ms` : "0ms";
      });
    };

    burger?.addEventListener("click", () => toggleMobile());
    $$("a", mnav).forEach((a) => a.addEventListener("click", () => toggleMobile(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mnav.classList.contains("is-open")) toggleMobile(false);
    });
  }

  /* ========================================================================
     6. UNIFIED SCROLL CHOREOGRAPHY LOOP (PROGRESS, PARALLAX, SCRUB, SCALE)
     ======================================================================== */
  function initScrollChoreography() {
    const progBar = $("#scrollProgress");
    const heroWordWrap = $("#heroWordWrap");
    const heroFigure = $("#heroFigure");
    const aboutPhoto = $("#aboutPhoto");
    const aboutPhotoAlt = $("#aboutPhotoAlt");
    const aboutCard = $(".about-card");
    const floatBadges = $$(".float-badge");
    const megaScrolls = $$("[data-mega-scroll]");
    const contactBig = $("#contactBig");
    const contactSec = $("#contact");

    function updateScrollEffects(now) {
      requestAnimationFrame(updateScrollEffects);

      const sy = window.scrollY;
      const dy = sy - lastScrollY;
      lastScrollY = sy;
      scrollVel = scrollVel * 0.88 + dy * 0.12;

      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progBar) {
        progBar.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / docH)).toFixed(4)})`;
      }

      updateScrubWords();
      if (RM) return;

      const vh = window.innerHeight;
      const isDesktop = window.innerWidth > 900;

      // 1. Hero 3D layered parallax
      if (isDesktop && sy < vh * 1.2) {
        if (heroWordWrap) heroWordWrap.style.transform = `translate3d(0, ${(sy * -0.18).toFixed(1)}px, 0)`;
        if (heroFigure) heroFigure.style.transform = `translate3d(0, ${(sy * 0.08).toFixed(1)}px, 0)`;
      } else if (!isDesktop) {
        if (heroWordWrap) heroWordWrap.style.transform = "";
        if (heroFigure) heroFigure.style.transform = "";
      }

      // 2. About photo ±34px parallax + independent floating tech badges parallax
      if (aboutCard) {
        const r = aboutCard.getBoundingClientRect();
        if (r.bottom > -120 && r.top < vh + 120) {
          const prog = (vh - r.top) / (vh + r.height) - 0.5; // -0.5 .. +0.5
          if (aboutPhoto) {
            const py = (prog * 68).toFixed(1);
            const tf = `scale(1.12) translate3d(0, ${py}px, 0)`;
            aboutPhoto.style.transform = tf;
            if (aboutPhotoAlt) aboutPhotoAlt.style.transform = tf;
          }
          floatBadges.forEach((b, idx) => {
            const spd = parseFloat(b.dataset.speed || "0.14");
            const idle = Math.sin(now * 0.0018 + idx * 1.7) * 5;
            const by = (-prog * 190 * spd + idle).toFixed(1);
            b.style.transform = `translate3d(0, ${by}px, 0)`;
          });
        }
      }

      // 3. Giant section headings settle scale (0.90 -> 1.0)
      megaScrolls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > -80 && r.top < vh + 80) {
          const t = Math.max(0, Math.min(1, (vh * 0.96 - r.top) / (vh * 0.58)));
          const e = 1 - Math.pow(1 - t, 3);
          const sc = 0.9 + 0.1 * e;
          const ty = (1 - e) * 24;
          el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        }
      });

      // 3B. Smooth 3D physical stacking depth on sticky SHOWCASE file folders
      if (isDesktop) {
        const folders = $$(".folder");
        folders.forEach((f, idx) => {
          const card = $(".folder-card", f);
          const next = folders[idx + 1];
          if (!card) return;
          if (!next) {
            card.style.transform = "";
            card.style.opacity = "";
            return;
          }
          const fr = f.getBoundingClientRect();
          const nr = next.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(1, (fr.bottom - nr.top) / Math.max(240, fr.height * 0.85)));
          const sc = 1 - overlap * 0.055;
          const op = 1 - overlap * 0.34;
          card.style.transform = `scale(${sc.toFixed(3)})`;
          card.style.opacity = op.toFixed(2);
        });
      }

      // Corner-docked Showreel Orb visibility (shown between About & Engineering, hidden on Hero/Videos/Contact)
      const orb = $("#showreelOrb");
      if (orb) {
        const showOrb = sy > vh * 0.65 && activeSection !== "videos" && activeSection !== "contact";
        orb.classList.toggle("is-shown", showOrb);
      }

      // 4. Contact LET'S TALK concert-encore scale (0.78 -> 1.0)
      if (contactBig && contactSec) {
        const r = contactSec.getBoundingClientRect();
        if (r.top < vh + 80 && r.bottom > -80) {
          const t = Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.65)));
          const e = 1 - Math.pow(1 - t, 3);
          const sc = 0.78 + 0.22 * e;
          contactBig.style.transform = `scale(${sc.toFixed(3)})`;
        }
      }
    }

    requestAnimationFrame(updateScrollEffects);
  }

  /* ========================================================================
     7. DUAL-LAYER CONTEXT-AWARE TRAILING CURSOR & MAGNETIC BUTTONS
     ======================================================================== */
  const cursorEl = $("#cursor");
  const cursorDotEl = $("#cursorDot");
  const cursorLabelEl = $("#cursorLabel");
  let cursorMode = "default";
  let cursorPressed = false;
  let cursorTargetScale = 1;
  let cursorCurScale = 1;

  function setCursorMode(mode, label = "") {
    if (!FINE || !cursorEl) return;
    cursorMode = mode;
    cursorEl.classList.toggle("is-link", mode === "link");
    cursorEl.classList.toggle("is-card", mode === "card");
    cursorEl.classList.toggle("is-label", mode === "label");
    cursorEl.classList.toggle("is-text", mode === "text");
    cursorEl.classList.toggle("is-hidden", mode === "hidden");
    cursorDotEl?.classList.toggle("is-hidden", mode === "label" || mode === "hidden" || mode === "text");

    if (mode === "label") cursorTargetScale = 2.42;
    else if (mode === "link") cursorTargetScale = 1.55;
    else if (mode === "card") cursorTargetScale = 1.28;
    else if (mode === "text") cursorTargetScale = 0.65;
    else cursorTargetScale = 1;

    if (cursorLabelEl) cursorLabelEl.textContent = label;
  }

  function bindSpotlights(selector, rootCtx = document) {
    if (!FINE || RM) return;
    $$(selector, rootCtx).forEach((el) => {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      });
    });
  }

  function bindMagnetics(rootCtx = document) {
    if (!FINE || RM) return;
    $$(".magnetic", rootCtx).forEach((btn) => {
      if (btn.dataset.magBound) return;
      btn.dataset.magBound = "1";
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.setProperty("--tx", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--ty", `${dy.toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--tx", "0px");
        btn.style.setProperty("--ty", "0px");
      });
    });
  }

  function initCursorAndMagnetics() {
    if (!FINE) return;
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;

    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursorEl?.classList.add("is-ready");
        cursorDotEl?.classList.add("is-ready");
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorEl?.classList.remove("is-ready");
      cursorDotEl?.classList.remove("is-ready");
    });

    window.addEventListener("pointerdown", (e) => {
      cursorPressed = true;
      if (e.target.closest(".orbit-stage, .proof-row, .cr")) {
        cursorEl?.classList.add("is-dragging");
      }
      // Tactile emerald click ripple
      if (!RM && e.button === 0) {
        const rip = document.createElement("span");
        rip.className = "cursor-ripple";
        rip.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.35)`;
        document.body.appendChild(rip);
        const anim = rip.animate(
          [
            { opacity: 0.6, transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.35)` },
            { opacity: 0, transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(2.35)` }
          ],
          { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
        anim.onfinish = () => rip.remove();
      }
    });
    window.addEventListener("pointerup", () => {
      cursorPressed = false;
      cursorEl?.classList.remove("is-dragging");
    });

    function tick() {
      cx += (tx - cx) * 0.17;
      cy += (ty - cy) * 0.17;
      const goalScale = cursorTargetScale * (cursorPressed ? 0.82 : 1);
      cursorCurScale += (goalScale - cursorCurScale) * 0.22;
      if (cursorDotEl) {
        const dotScale = cursorPressed ? 1.65 : cursorMode === "link" ? 0.72 : 1;
        cursorDotEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${dotScale})`;
      }
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(${cursorCurScale.toFixed(3)})`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    document.addEventListener("pointerover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        setCursorMode("label", target.dataset.cursor);
        return;
      }
      if (e.target.closest(".showreel-orb")) {
        setCursorMode("hidden");
        return;
      }
      if (e.target.closest("input, textarea")) {
        setCursorMode("text");
        return;
      }
      if (e.target.closest("a, button, select")) {
        setCursorMode("link");
        return;
      }
      if (e.target.closest(".orbit-stage, .proof-row, .cr")) {
        setCursorMode("label", getDict().work.dragLabel);
        return;
      }
      if (e.target.closest(".srv-card, .tl-card, .folder-card, .stat-card, .console-box, .status-card, .stack-item, .about-frame")) {
        setCursorMode("card");
        return;
      }
      setCursorMode("default");
    });

    bindMagnetics();
    bindSpotlights(".tl-card, .folder-card, .console-box, .status-card");

    // Sculptural subtle 3D parallax tilt on the About portrait card
    const aboutFrame = $(".about-frame");
    if (aboutFrame && !RM) {
      aboutFrame.addEventListener("pointermove", (e) => {
        const r = aboutFrame.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        aboutFrame.style.transform = `perspective(900px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 6.5).toFixed(2)}deg)`;
      });
      aboutFrame.addEventListener("pointerleave", () => {
        aboutFrame.style.transform = "";
      });
    }
  }

  /* ========================================================================
     8. SCROLL REVEALS, WORD-SCRUBBED ABOUT MANIFESTO & STAT COUNTERS
     ======================================================================== */
  function initReveals() {
    const els = $$("[data-reveal]");
    if (RM || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add("is-in");
            io.unobserve(ent.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  function renderAboutLead() {
    const el = $("#aboutLead");
    if (!el) return;
    const words = getDict().about.lead.split(/\s+/);
    const total = words.length;
    el.innerHTML = words
      .map((w, i) => `<span class="lead-word${i >= total - 3 ? " is-accent" : ""}">${w}</span>`)
      .join(" ");
    updateScrubWords();
  }

  function updateScrubWords() {
    const el = $("#aboutLead");
    if (!el) return;
    const spans = $$(".lead-word", el);
    if (RM) {
      spans.forEach((s) => s.classList.add("is-lit"));
      return;
    }
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.9;
    const end = vh * 0.25;
    const prog = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const litCount = Math.round(prog * spans.length);
    spans.forEach((s, i) => s.classList.toggle("is-lit", i < litCount));
  }

  let statsAnimated = false;
  function renderStats() {
    const grid = $("#statsGrid");
    if (!grid) return;
    const stats = getDict().about.stats;
    grid.innerHTML = stats
      .map(
        (s, i) => `
      <div class="stat-card">
        <span class="stat-num" data-target="${s.target}" data-suffix="${s.suffix}" id="stat-${i}">${statsAnimated || RM ? `${s.target.toLocaleString()}${s.suffix}` : `0${s.suffix}`}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
      )
      .join("");

    if (!statsAnimated && !RM) {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          statsAnimated = true;
          io.disconnect();
          $$(".stat-num", grid).forEach((el) => {
            const target = parseInt(el.dataset.target || "0", 10);
            const suffix = el.dataset.suffix || "";
            const t0 = performance.now();
            const dur = 1150;
            const step = (now) => {
              const p = Math.min(1, (now - t0) / dur);
              const e = 1 - Math.pow(1 - p, 3);
              el.textContent = `${Math.round(target * e).toLocaleString()}${suffix}`;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.25 }
      );
      io.observe(grid);
    }
  }

  /* ========================================================================
     9. STACK, KINETIC CROSSED RIBBONS (SCROLL VELOCITY BOOST) & SERVICES
     ======================================================================== */
  function renderStack() {
    const grid = $("#stackGrid");
    if (!grid) return;
    grid.innerHTML = C.stack
      .map(
        (item) => `
      <div class="stack-item">
        <span class="stack-badge">${item.badge}</span>
        <div>
          <div class="stack-name">${item.name}</div>
          <div class="stack-sub">${item.sub}</div>
        </div>
      </div>`
      )
      .join("");
  }

  let ribbonsStarted = false;
  function initRibbons() {
    const makeItems = (arr, alternatingSolid) => {
      const chunk = arr
        .map(
          (txt, idx) =>
            `<span class="mq-item${alternatingSolid && idx % 2 === 1 ? " solid" : ""}">${txt}<svg class="mq-sep" aria-hidden="true"><use href="#i-spark"/></svg></span>`
        )
        .join("");
      return chunk + chunk + chunk;
    };
    const rf = $("#ribbonFront");
    const rb = $("#ribbonBack");
    if (rf) rf.innerHTML = makeItems(C.marquee.front, false);
    if (rb) rb.innerHTML = makeItems(C.marquee.back, true);

    if (ribbonsStarted || RM) return;
    ribbonsStarted = true;

    const tracks = [rf, rb].filter(Boolean).map((el) => ({
      el,
      dir: parseFloat(el.dataset.dir || "-1"),
      speed: parseFloat(el.dataset.speed || "60"),
      x: 0
    }));

    let lastT = performance.now();
    function step(now) {
      requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const boost = Math.min(260, Math.abs(scrollVel) * 9);

      tracks.forEach((t) => {
        const half = t.el.scrollWidth / 3;
        if (half <= 0) return;
        t.x += t.dir * (t.speed + boost) * dt;
        if (t.x <= -half) t.x += half;
        if (t.x >= 0) t.x -= half;
        t.el.style.transform = `translate3d(${t.x.toFixed(1)}px, 0, 0)`;
      });
    }
    requestAnimationFrame(step);
  }

  function renderServices() {
    const grid = $("#servicesGrid");
    if (!grid) return;
    const d = getDict();
    grid.innerHTML = C.services
      .map(
        (s, idx) => `
      <div class="srv-wrap" data-reveal="up" style="transition-delay:${idx * 55}ms">
        <article class="srv-card">
          <div class="srv-top">
            <span class="srv-num">${s.num}</span>
            <span class="srv-ico-box" aria-hidden="true"><svg class="ico"><use href="#${s.icon}"/></svg></span>
          </div>
          <h3 class="srv-title">${lang === "ar" ? s.titleAr : s.titleEn}</h3>
          <p class="srv-sub">${s.sub}</p>
          <p class="srv-desc">${lang === "ar" ? s.descAr : s.descEn}</p>
          <a href="${C.owner.whatsapp}" target="_blank" rel="noopener noreferrer" class="srv-link">
            <span>${d.services.cta}</span>
            <svg class="ico ico-arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
          </a>
        </article>
      </div>`
      )
      .join("");

    initReveals();

    if (FINE && !RM) {
      $$(".srv-card", grid).forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
          const rx = ((0.5 - py) * 7).toFixed(2);
          const ry = ((px - 0.5) * 9).toFixed(2);
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
        });
        card.addEventListener("pointerleave", () => {
          card.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
        });
      });
    }
  }

  /* ========================================================================
     10. SIGNATURE #1: EXACT REFERENCE 3D FIBONACCI WORK SPHERE + LIGHTBOX
     ======================================================================== */
  let sphereItems = [];
  let sphereRotY = 0;
  let sphereRotX = -0.22;
  let sphereVelY = 0;
  let sphereVelX = 0;
  let sphereDragging = false;
  let sphereHovering = false;
  let sphereMoved = false;
  let sphereVisible = true;
  let sphereLoopStarted = false;

  function buildWorkFilters() {
    const wrap = $("#workFilters");
    if (!wrap) return;
    const filters = getDict().work.filters;
    wrap.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-pill${f.id === activeCategory ? " is-active" : ""}" role="tab" aria-selected="${f.id === activeCategory}" data-filter="${f.id}">${f.label}</button>`
      )
      .join("");

    $$(".filter-pill", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter || "all";
        $$(".filter-pill", wrap).forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        applyWorkFilter();
      });
    });
  }

  function applyWorkFilter() {
    sphereItems.forEach((item) => {
      const match = activeCategory === "all" || item.project.category === activeCategory;
      item.el.classList.toggle("is-dim", !match);
    });
    if (!RM) sphereVelY = 0.032;
    renderWorkGrid();
    renderWorkIndex();
  }

  let reelHoverIdx = -1;
  let reelActive = false;
  let reelLoopStarted = false;
  let reelTX = -500;
  let reelTY = -500;
  let reelCX = -500;
  let reelCY = -500;

  function renderWorkIndex() {
    const idxWrap = $("#workIndex");
    const reelFloat = $("#reelFloat");
    const reelStrip = $("#reelStrip");
    if (!idxWrap || !reelFloat || !reelStrip) return;

    const d = getDict();
    const list = C.projects.filter((p) => activeCategory === "all" || p.category === activeCategory);

    idxWrap.innerHTML = list
      .map(
        (p, i) => `
      <button type="button" class="idx-row" data-proj="${p.id}" data-ridx="${i}" data-cursor="${d.work.cursorLabel}">
        <span class="idx-num">${p.num}</span>
        <span class="idx-title">${lang === "ar" ? p.titleAr : p.titleEn}</span>
        <span class="idx-cat">${lang === "ar" ? p.catAr : p.catEn}</span>
        <span class="idx-count">${p.slides.length} ${d.work.slidesUnit}</span>
      </button>`
      )
      .join("");

    reelStrip.innerHTML = list
      .map((p) => `<div class="reel-slide"><img src="${slideSm(p.slides[0])}" alt="" loading="lazy" decoding="async"></div>`)
      .join("");

    $$(".idx-row", idxWrap).forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        reelHoverIdx = parseInt(row.dataset.ridx, 10);
        reelStrip.style.transform = `translate3d(0, ${-reelHoverIdx * 214}px, 0)`;
        reelTX = e.clientX;
        reelTY = e.clientY;
        if (!reelActive) {
          reelCX = reelTX;
          reelCY = reelTY;
        }
        reelActive = true;
        reelFloat.classList.add("is-on");
        playTone(620, 0.035, 0.02);
      });
      row.addEventListener("pointermove", (e) => {
        reelTX = e.clientX;
        reelTY = e.clientY;
      });
      row.addEventListener("click", () => {
        playTone(760, 0.05, 0.03);
        reelActive = false;
        reelFloat.classList.remove("is-on");
        openLightbox(row.dataset.proj, 0);
      });
    });

    idxWrap.addEventListener("pointerleave", () => {
      reelActive = false;
      reelFloat.classList.remove("is-on");
    });

    if (!reelLoopStarted && FINE && !RM) {
      reelLoopStarted = true;
      function tickReel() {
        requestAnimationFrame(tickReel);
        if (!reelActive && !reelFloat.classList.contains("is-on")) return;
        reelCX += (reelTX - reelCX) * 0.13;
        reelCY += (reelTY - reelCY) * 0.13;
        reelFloat.style.transform = `translate3d(${reelCX.toFixed(1)}px, ${reelCY.toFixed(1)}px, 0) scale(${reelActive ? 1 : 0.78})`;
      }
      requestAnimationFrame(tickReel);
    }
  }

  function renderWorkGrid() {
    const grid = $("#workGrid");
    if (!grid) return;
    const d = getDict();
    const list = C.projects.filter((p) => activeCategory === "all" || p.category === activeCategory);
    grid.innerHTML = list
      .map(
        (p) => `
      <button type="button" class="wcard" data-proj="${p.id}" data-cursor="${d.work.cursorLabel}">
        <div class="wcard-img">
          <img src="${slideSm(p.slides[0])}" alt="${lang === "ar" ? p.titleAr : p.titleEn}" loading="lazy" decoding="async">
        </div>
        <div class="wcard-body">
          <div class="wcard-meta">
            <span class="wcard-num">${p.num}</span>
            <span>${lang === "ar" ? p.catAr : p.catEn}</span>
          </div>
          <h3 class="wcard-title">${lang === "ar" ? p.titleAr : p.titleEn}</h3>
          <div class="wcard-tags">${p.stack
            .slice(0, 4)
            .map((t) => `<span class="wcard-tag">${t}</span>`)
            .join("")}</div>
        </div>
      </button>`
      )
      .join("");

    $$(".wcard", grid).forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(btn.dataset.proj, 0));
    });
  }

  let sphereListenersBound = false;
  function initSphere() {
    const stage = $("#sphereStage");
    const caption = $("#sphereCaption");
    if (!stage) return;

    const allCards = [];
    C.projects.forEach((p) => {
      const indices = p.featuredSlides || [0];
      indices.forEach((si) => {
        if (p.slides[si]) allCards.push({ project: p, slideIndex: si, slide: p.slides[si] });
      });
    });

    const MAX = window.innerWidth < 640 ? 20 : 26;
    const cardsData = allCards.slice(0, MAX);
    const N = cardsData.length;
    const ga = Math.PI * (3 - Math.sqrt(5));

    // Remove previous cards while keeping #sphereCaption intact
    $$(".sphere-card", stage).forEach((n) => n.remove());
    sphereItems = [];

    const cursorTxt = getDict().work.cursorLabel;
    cardsData.forEach((entry, i) => {
      // Exact reference latitude clamp * 0.82 away from poles
      const y = (1 - ((i + 0.5) / N) * 2) * 0.82;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = ga * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sphere-card";
      btn.dataset.cursor = cursorTxt;
      btn.setAttribute("aria-label", lang === "ar" ? entry.project.titleAr : entry.project.titleEn);

      const img = document.createElement("img");
      img.src = slideSm(entry.slide);
      img.alt = lang === "ar" ? entry.project.titleAr : entry.project.titleEn;
      img.loading = "lazy";
      img.decoding = "async";
      btn.appendChild(img);

      btn.addEventListener("mouseenter", () => {
        const p = entry.project;
        const title = lang === "ar" ? p.titleAr : p.titleEn;
        const unit = getDict().work.slidesUnit;
        if (caption) {
          caption.textContent = `${title} (${p.slides.length} ${unit})`;
          caption.classList.add("on");
        }
      });

      btn.addEventListener("mouseleave", () => {
        caption?.classList.remove("on");
      });

      btn.addEventListener("click", () => {
        if (sphereMoved) return;
        openLightbox(entry.project.id, entry.slideIndex);
      });

      stage.appendChild(btn);
      sphereItems.push({ el: btn, x, y, z, ratio: entry.slide.ratio || 1.6, project: entry.project });
    });

    if (!sphereListenersBound) {
      sphereListenersBound = true;
      let lastX = 0;
      let lastY = 0;
      let downX = 0;
      let downY = 0;

      stage.addEventListener("mouseenter", () => {
        sphereHovering = true;
      });
      stage.addEventListener("mouseleave", () => {
        sphereHovering = false;
        caption?.classList.remove("on");
      });

      stage.addEventListener("pointerdown", (e) => {
        sphereDragging = true;
        sphereMoved = false;
        lastX = downX = e.clientX;
        lastY = downY = e.clientY;
        stage.classList.add("is-dragging");
      });

      window.addEventListener(
        "pointermove",
        (e) => {
          if (!sphereDragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) sphereMoved = true;
          sphereRotY += dx * 0.0052;
          sphereRotX = Math.max(-0.7, Math.min(0.7, sphereRotX - dy * 0.0042));
          sphereVelY = dx * 0.0022;
          sphereVelX = -dy * 0.0018;
          lastX = e.clientX;
          lastY = e.clientY;
        },
        { passive: true }
      );

      window.addEventListener("pointerup", () => {
        if (!sphereDragging) return;
        sphereDragging = false;
        stage.classList.remove("is-dragging");
        setTimeout(() => {
          sphereMoved = false;
        }, 60);
      });

      stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") sphereVelY -= 0.025;
        if (e.key === "ArrowRight") sphereVelY += 0.025;
        if (e.key === "ArrowUp") sphereVelX -= 0.018;
        if (e.key === "ArrowDown") sphereVelX += 0.018;
      });

      const btnSphere = $("#btnViewSphere");
      const btnIndex = $("#btnViewIndex");
      const btnGrid = $("#btnViewGrid");
      const sphereWrap = $("#sphereWrap");
      const workIndex = $("#workIndex");
      const workGrid = $("#workGrid");

      const switchView = (mode) => {
        activeView = mode;
        playTone(680, 0.04, 0.025);
        const isSphere = mode === "sphere";
        const isIndex = mode === "index";
        const isGrid = mode === "grid";
        btnSphere?.classList.toggle("is-active", isSphere);
        btnSphere?.setAttribute("aria-pressed", String(isSphere));
        btnIndex?.classList.toggle("is-active", isIndex);
        btnIndex?.setAttribute("aria-pressed", String(isIndex));
        btnGrid?.classList.toggle("is-active", isGrid);
        btnGrid?.setAttribute("aria-pressed", String(isGrid));
        if (sphereWrap) sphereWrap.hidden = !isSphere;
        if (workIndex) workIndex.hidden = !isIndex;
        if (workGrid) workGrid.hidden = !isGrid;
        if (!isIndex) $("#reelFloat")?.classList.remove("is-on");
      };

      btnSphere?.addEventListener("click", () => switchView("sphere"));
      btnIndex?.addEventListener("click", () => switchView("index"));
      btnGrid?.addEventListener("click", () => switchView("grid"));

      const io = new IntersectionObserver((entries) => {
        sphereVisible = entries[0]?.isIntersecting ?? true;
      });
      io.observe(stage);
    }

    if (!sphereLoopStarted) {
      sphereLoopStarted = true;
      let lastT = performance.now();
      const AUTO_RAD_S = (Math.PI * 2) / 16; // Exact reference: 1 turn per 16s

      function renderSphereFrame(now) {
        requestAnimationFrame(renderSphereFrame);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        if (!sphereVisible || activeView !== "sphere") return;

        if (!sphereDragging && !RM) {
          const targetAuto = AUTO_RAD_S * (sphereHovering ? 0.35 : 1) * dt;
          sphereRotY += targetAuto + sphereVelY;
          sphereRotX = Math.max(-0.7, Math.min(0.7, sphereRotX + sphereVelX));
          sphereVelY *= 0.94;
          sphereVelX *= 0.92;
        }

        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const isMob = W < 640;
        // Exact reference elliptical radii on desktop + lush tighter cluster on mobile
        const rx = isMob ? W * 0.42 : Math.min(W * 0.4, H * 0.78);
        const ry = isMob ? H * 0.30 : H * 0.34;
        const base = isMob ? Math.max(100, Math.min(128, W * 0.28)) : Math.max(84, Math.min(188, Math.min(W, H) * 0.23));

        const cosY = Math.cos(sphereRotY);
        const sinY = Math.sin(sphereRotY);
        const cosX = Math.cos(sphereRotX);
        const sinX = Math.sin(sphereRotX);

        for (let i = 0; i < sphereItems.length; i++) {
          const it = sphereItems[i];
          const x1 = it.x * cosY - it.z * sinY;
          const z1 = it.z * cosY + it.x * sinY;
          const y2 = it.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + it.y * sinX;

          const d = (z2 + 1) / 2; // 0 (back) .. 1 (front)
          const s = 0.42 + 0.58 * d;
          const op = 0.28 + 0.72 * d * d;
          const px = x1 * rx;
          const py = y2 * ry;
          const cardW = base;
          const cardH = cardW / Math.max(1.3, Math.min(1.8, it.ratio));

          it.el.style.width = `${cardW.toFixed(0)}px`;
          it.el.style.height = `${cardH.toFixed(0)}px`;
          it.el.style.marginLeft = `${(-cardW / 2).toFixed(1)}px`;
          it.el.style.marginTop = `${(-cardH / 2).toFixed(1)}px`;
          it.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          it.el.style.zIndex = String(Math.round(d * 1000));
          it.el.style.opacity = op.toFixed(2);
        }
      }
      requestAnimationFrame(renderSphereFrame);
    }
  }

  /* ========================================================================
     11. ENHANCED PROJECT CASE-STUDY LIGHTBOX
     ======================================================================== */
  let lbProjIdx = 0;
  let lbSlideIdx = 0;

  function openLightbox(projId, slideIdx = 0) {
    const idx = C.projects.findIndex((p) => p.id === projId);
    if (idx < 0) return;
    lbProjIdx = idx;
    lbSlideIdx = slideIdx;
    const modal = $("#lb");
    if (!modal) return;
    modal.hidden = false;
    root.classList.add("lock");
    renderLightbox(0);
  }

  function renderLightbox(dir = 0) {
    const p = C.projects[lbProjIdx];
    if (!p) return;
    const slide = p.slides[lbSlideIdx] || p.slides[0];

    $("#lbNum").textContent = p.num;
    $("#lbTitle").textContent = lang === "ar" ? p.titleAr : p.titleEn;
    $("#lbCat").textContent = lang === "ar" ? p.catAr : p.catEn;
    $("#lbCounter").textContent = `${String(lbSlideIdx + 1).padStart(2, "0")} / ${String(p.slides.length).padStart(2, "0")}`;

    $("#lbChallenge").textContent = lang === "ar" ? p.challengeAr : p.challengeEn;
    $("#lbSolution").textContent = lang === "ar" ? p.solutionAr : p.solutionEn;
    $("#lbStack").innerHTML = p.stack.map((t) => `<span class="wcard-tag">${t}</span>`).join("");
    const repoLink = $("#lbRepo");
    if (repoLink) repoLink.href = p.github || C.owner.github;

    const img = $("#lbImg");
    if (img) {
      img.src = slideFull(slide);
      img.alt = `${lang === "ar" ? p.titleAr : p.titleEn} (${lbSlideIdx + 1})`;
      if (!RM && dir !== 0) {
        img.animate(
          [
            { opacity: 0, transform: `translate3d(${dir * -70}px, 0, 0) scale(0.97)` },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      }
    }

    [p.slides[(lbSlideIdx + 1) % p.slides.length], p.slides[(lbSlideIdx - 1 + p.slides.length) % p.slides.length]].forEach(
      (s) => {
        if (s) {
          const pre = new Image();
          pre.src = slideFull(s);
        }
      }
    );

    const thumbs = $("#lbThumbs");
    if (thumbs) {
      thumbs.innerHTML = p.slides
        .map(
          (s, i) =>
            `<button type="button" class="lb-thumb${i === lbSlideIdx ? " is-active" : ""}" data-si="${i}" aria-label="Slide ${i + 1}"><img src="${slideSm(s)}" alt=""></button>`
        )
        .join("");
      $$(".lb-thumb", thumbs).forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = parseInt(btn.dataset.si, 10);
          const d = next > lbSlideIdx ? 1 : -1;
          lbSlideIdx = next;
          renderLightbox(d);
        });
      });
    }
  }

  function stepLightbox(dir) {
    const p = C.projects[lbProjIdx];
    if (!p) return;
    lbSlideIdx = (lbSlideIdx + dir + p.slides.length) % p.slides.length;
    renderLightbox(dir);
  }

  function nextLightboxProject() {
    lbProjIdx = (lbProjIdx + 1) % C.projects.length;
    lbSlideIdx = 0;
    renderLightbox(1);
  }

  /* ========================================================================
     12. SIGNATURE #2: INFINITE DRIFTING DRAGGABLE ORIGAMI VIDEO RAIL + LIVE PREVIEW
     ======================================================================== */
  let origamiCards = [];
  let origamiLoopStarted = false;
  let origamiX = 0;
  let origamiSpeed = 95;
  let origamiHoveredCard = null;
  let origamiDragging = false;
  let origamiMoved = false;
  let origamiVisible = true;
  let origamiBound = false;

  function setSpriteFrame(el, frameIdx, cols = 4, rows = 3) {
    const f = Math.max(0, Math.min(cols * rows - 1, Math.round(frameIdx)));
    const col = f % cols;
    const row = Math.floor(f / cols);
    el.style.backgroundPosition = `${(col / (cols - 1)) * 100}% ${(row / (rows - 1)) * 100}%`;
  }

  function renderVideos() {
    const wrap = $("#origamiWrap");
    const track = $("#origamiRail");
    if (!wrap || !track) return;

    const cursorTxt = getDict().videos.cursorLabel;
    // Duplicate set twice for seamless infinite looping across ultra-wide displays
    const repeated = [...C.videos, ...C.videos];

    track.innerHTML = repeated
      .map(
        (v, idx) => `
      <button type="button" class="crc" data-vid-idx="${idx % C.videos.length}" data-cursor="${cursorTxt}">
        <div class="crs">
          <div class="origami-sprite" style="background-image:url('${v.crumple}')"></div>
          <video class="crv" muted loop playsinline preload="none" data-src="${v.src}" poster="${v.poster}"></video>
          <span class="origami-play" aria-hidden="true"><svg class="ico"><use href="#i-play"/></svg></span>
        </div>
        <div class="crc-cap">
          <b>${lang === "ar" ? v.titleAr : v.titleEn}</b>
          <time>${v.tagAr} · ${v.duration}</time>
        </div>
      </button>`
      )
      .join("");

    origamiHoveredCard = null;
    origamiCards = $$(".crc", track).map((el) => {
      const vid = C.videos[parseInt(el.dataset.vidIdx, 10)];
      const sprite = $(".origami-sprite", el);
      const videoEl = $(".crv", el);
      const state = {
        el,
        vid,
        sprite,
        videoEl,
        frame: RM ? 11 : 0,
        playing: false
      };
      setSpriteFrame(sprite, state.frame, 4, 3);

      if (FINE) {
        el.addEventListener("mouseenter", () => {
          origamiHoveredCard = state;
        });
        el.addEventListener("mouseleave", () => {
          if (origamiHoveredCard === state) origamiHoveredCard = null;
        });
      }

      el.addEventListener("click", () => {
        if (origamiMoved) return;
        openVideoModal(vid);
      });

      return state;
    });

    if (!origamiBound) {
      origamiBound = true;
      let lastX = 0;
      let downX = 0;

      wrap.addEventListener("pointerdown", (e) => {
        origamiDragging = true;
        origamiMoved = false;
        lastX = downX = e.clientX;
        wrap.classList.add("is-dragging");
      });

      window.addEventListener(
        "pointermove",
        (e) => {
          if (!origamiDragging) return;
          const dx = e.clientX - lastX;
          if (Math.abs(e.clientX - downX) > 6) origamiMoved = true;
          origamiX += dx;
          lastX = e.clientX;
        },
        { passive: true }
      );

      window.addEventListener("pointerup", () => {
        if (!origamiDragging) return;
        origamiDragging = false;
        wrap.classList.remove("is-dragging");
        setTimeout(() => {
          origamiMoved = false;
        }, 60);
      });

      const io = new IntersectionObserver((entries) => {
        origamiVisible = entries[0]?.isIntersecting ?? true;
      });
      io.observe(wrap);
    }

    if (!origamiLoopStarted) {
      origamiLoopStarted = true;
      let lastT = performance.now();

      function tickOrigami(now) {
        requestAnimationFrame(tickOrigami);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        if (!origamiVisible || !origamiCards.length) return;

        const halfW = track.scrollWidth / 2;
        if (halfW > 0) {
          const targetSpeed = RM || origamiDragging || origamiHoveredCard ? 0 : 95;
          origamiSpeed += (targetSpeed - origamiSpeed) * Math.min(1, dt * 4);
          if (!origamiDragging) origamiX -= origamiSpeed * dt;
          if (origamiX <= -halfW) origamiX += halfW;
          if (origamiX > 0) origamiX -= halfW;
          track.style.transform = `translate3d(${origamiX.toFixed(1)}px, 0, 0)`;
        }

        // Determine active card: hovered on desktop, or closest to horizontal viewport center!
        let active = origamiHoveredCard;
        if (!active) {
          const midX = window.innerWidth / 2;
          let bestDist = Infinity;
          for (const st of origamiCards) {
            const r = st.el.getBoundingClientRect();
            const d = Math.abs(r.left + r.width / 2 - midX);
            if (d < bestDist) {
              bestDist = d;
              active = st;
            }
          }
        }

        // Step 12-frame HD origami sprite at 30fps (~0.37s full unfold) & trigger live muted video preview
        for (const st of origamiCards) {
          const isTarget = st === active;
          st.el.classList.toggle("on", isTarget);
          const goal = isTarget || RM ? 11 : 0;
          if (st.frame !== goal) {
            const stepAmt = dt * 30;
            if (st.frame < goal) st.frame = Math.min(goal, st.frame + stepAmt);
            else st.frame = Math.max(goal, st.frame - stepAmt);
            setSpriteFrame(st.sprite, st.frame, 4, 3);
          }

          // Live muted video preview fades in cleanly once unfolded flat!
          const shouldPlay = isTarget && st.frame >= 10.7 && !RM;
          if (shouldPlay && !st.playing) {
            st.playing = true;
            if (!st.videoEl.src && st.videoEl.dataset.src) {
              st.videoEl.src = st.videoEl.dataset.src;
            }
            st.videoEl.play().catch(() => {});
            st.el.classList.add("is-playing");
          } else if (!shouldPlay && st.playing) {
            st.playing = false;
            st.el.classList.remove("is-playing");
            st.videoEl.pause();
          }
        }
      }
      requestAnimationFrame(tickOrigami);
    }
  }

  function openVideoModal(v) {
    const modal = $("#vmodal");
    const player = $("#vPlayer");
    if (!modal || !player) return;
    $("#vmodalTitle").textContent = lang === "ar" ? v.titleAr : v.titleEn;
    $("#vmodalDur").textContent = `${v.tagAr} · ${v.duration}`;
    player.poster = v.poster;
    player.src = v.src;
    modal.hidden = false;
    root.classList.add("lock");
    player.play().catch(() => {});
  }

  /* ========================================================================
     13. TIMELINE & DRAGGABLE TILTED PROOF MARQUEE (34 PX/S + MOMENTUM)
     ======================================================================== */
  let proofLoopStarted = false;
  let proofX = 0;
  let proofVel = 0;
  let proofDragging = false;
  let proofHovering = false;
  let proofBound = false;

  function renderTimelineAndProofs() {
    const tl = $("#timelineGrid");
    if (tl) {
      tl.innerHTML = C.timeline
        .map(
          (item, i) => `
        <article class="tl-card" data-reveal="up" style="transition-delay:${i * 75}ms">
          <span class="tl-period">${item.period}</span>
          <h3 class="tl-role">${lang === "ar" ? item.roleAr : item.roleEn}</h3>
          <p class="tl-org">${lang === "ar" ? item.orgAr : item.orgEn}</p>
          <p class="tl-desc">${lang === "ar" ? item.descAr : item.descEn}</p>
        </article>`
        )
        .join("");
      initReveals();
    }

    const row = $("#proofRow");
    const pt = $("#proofTrack");
    if (!row || !pt) return;

    const cards = C.proofs
      .map(
        (p) => `
      <div class="tcard">
        <article class="tcard-in" data-dir="${lang === "ar" ? "rtl" : "ltr"}">
          <div class="tcard-head">
            <span class="proof-metric">${p.metric}</span>
            <svg class="tq" aria-hidden="true"><use href="#i-quote"/></svg>
          </div>
          <h4 class="proof-label">${lang === "ar" ? p.labelAr : p.labelEn}</h4>
          <p class="proof-detail">${lang === "ar" ? p.detailAr : p.detailEn}</p>
        </article>
      </div>`
      )
      .join("");
    pt.innerHTML = cards + cards;

    if (!proofBound) {
      proofBound = true;
      let lastX = 0;

      row.addEventListener("mouseenter", () => {
        proofHovering = true;
      });
      row.addEventListener("mouseleave", () => {
        proofHovering = false;
      });

      row.addEventListener("pointerdown", (e) => {
        proofDragging = true;
        lastX = e.clientX;
        proofVel = 0;
        row.classList.add("is-dragging");
      });

      window.addEventListener(
        "pointermove",
        (e) => {
          if (!proofDragging) return;
          const dx = e.clientX - lastX;
          proofX += dx;
          proofVel = dx;
          lastX = e.clientX;
        },
        { passive: true }
      );

      window.addEventListener("pointerup", () => {
        if (!proofDragging) return;
        proofDragging = false;
        row.classList.remove("is-dragging");
      });
    }

    if (!proofLoopStarted && !RM) {
      proofLoopStarted = true;
      let lastT = performance.now();
      function stepProof(now) {
        requestAnimationFrame(stepProof);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const half = pt.scrollWidth / 2;
        if (half <= 0) return;

        if (!proofDragging) {
          const baseSpd = 34 * (proofHovering ? 0.3 : 1);
          proofX -= baseSpd * dt;
          proofX += proofVel;
          proofVel *= 0.92;
        }
        if (proofX <= -half) proofX += half;
        if (proofX > 0) proofX -= half;
        pt.style.transform = `translate3d(${proofX.toFixed(1)}px, 0, 0)`;
      }
      requestAnimationFrame(stepProof);
    }
  }

  /* ========================================================================
     13B. STAGGERED STICKY FILE-FOLDER VISUAL SHOWCASE (CYD STUMPEL INSPIRED)
     ======================================================================== */
  function renderShowcase() {
    const stack = $("#showcaseStack");
    if (!stack || !C.showcase) return;
    const d = getDict();

    stack.innerHTML = C.showcase
      .map((item, i) => {
        const list = lang === "ar" ? item.highlightsAr : item.highlightsEn;
        return `
        <article class="folder${item.align === "end" ? " is-end" : ""}" style="--fi:${i}">
          <div class="folder-tab-row">
            <span class="folder-tab">${item.tab}</span>
          </div>
          <div class="folder-card">
            <button type="button" class="folder-media" data-open-proj="${item.id}" data-cursor="${d.work.cursorLabel}" aria-label="${lang === "ar" ? item.titleAr : item.titleEn}">
              <img src="${showcaseImg(item)}" alt="${lang === "ar" ? item.titleAr : item.titleEn}" loading="lazy" decoding="async">
              <span class="folder-metric">${item.metric}</span>
            </button>
            <div class="folder-info">
              <h3 class="folder-title">${lang === "ar" ? item.titleAr : item.titleEn}</h3>
              <p class="folder-desc">${lang === "ar" ? item.descAr : item.descEn}</p>
              <ul class="folder-list">${list.map((li) => `<li>${li}</li>`).join("")}</ul>
              <div class="folder-foot">
                <div class="folder-tags">${item.stack.map((t) => `<span class="wcard-tag">${t}</span>`).join("")}</div>
                <button type="button" class="btn btn-primary magnetic" data-open-proj="${item.id}">
                  <span>${d.process.openCase}</span>
                  <svg class="ico ico-arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-open-proj]", stack).forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone(740, 0.05, 0.03);
        openLightbox(btn.dataset.openProj, 0);
      });
    });
    bindMagnetics(stack);
    bindSpotlights(".folder-card", stack);
  }

  function initSoundAndOrb() {
    const sndBtn = $("#soundToggle");
    sndBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      soundOn = !soundOn;
      sndBtn.classList.toggle("is-on", soundOn);
      sndBtn.setAttribute("aria-pressed", String(soundOn));
      if (soundOn) playChime();
      showToast(
        soundOn
          ? lang === "ar" ? "تم تفعيل المؤثرات الصوتية" : "Studio UI sounds enabled"
          : lang === "ar" ? "تم كتم المؤثرات الصوتية" : "UI sounds muted"
      );
    });

    $("#showreelOrb")?.addEventListener("click", () => {
      playChime();
      if (C.videos && C.videos[0]) openVideoModal(C.videos[0]);
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("#soundToggle")) return;
      if (e.target.closest("button, a")) playTone(540, 0.065, 0.13, "triangle");
    });

    let lastHoverSnd = 0;
    document.addEventListener("pointerover", (e) => {
      if (!soundOn) return;
      const now = performance.now();
      if (now - lastHoverSnd < 90) return;
      if (e.target.closest(".nav-link, .filter-pill, .view-btn, .cmd-chip, .srv-card, .wcard")) {
        lastHoverSnd = now;
        playTone(680, 0.055, 0.08, "sine");
      }
    });
  }

  function getConsoleResponse(cmd) {
    const responses = {
      help:
        lang === "ar"
          ? "الأوامر المتاحة: whoami | stack | projects | metrics | hire | clear"
          : "Available commands: whoami | stack | projects | metrics | hire | clear",
      whoami:
        lang === "ar"
          ? "إسلام خالد علي — مهندس برمجيات Full-Stack وذكاء اصطناعي، خريج منحة ITI لمدة 9 أشهر، مقيم في القاهرة."
          : "Islam Khaled Ali — AI & Full-Stack Software Engineer, ITI 9-Month Open Source graduate based in Cairo, Egypt.",
      stack:
        "Frontend: React 19, Next.js, TypeScript, Tailwind CSS\nBackend: Python (FastAPI, Django), C#/.NET 10, Node.js, Express\nAI & Data: Qdrant RAG, OpenRouter LLMs, XGBoost, SHAP, PostgreSQL, SQLite WAL, Docker",
      projects:
        lang === "ar"
          ? "01. AuraEva AI (IVF ML + Qdrant RAG)\n02. Nabda (Multi-Tenant Clinic SaaS · .NET 10 + SignalR)\n03. Rafiq POS (Offline Retail POS · 2,863 Tests)\n04. The Curator (AI Fashion eCommerce + Stripe)\n05. Dawaya · Trndk · Tawzea ERP · Salla Stores"
          : "01. AuraEva AI (Clinical ML + Qdrant RAG)\n02. Nabda (Multi-Tenant Clinic SaaS · .NET 10 + SignalR)\n03. Rafiq POS (Offline Desktop POS · 2,863 Tests)\n04. The Curator (AI Fashion eCommerce + Stripe)\n05. Dawaya · Trndk · Tawzea ERP · Salla Storefronts",
      metrics:
        lang === "ar"
          ? "• 34+ مستودع عام على GitHub\n• 2,863 اختبار آلي ناجح في Rafiq POS\n• 66 ترحيل قاعدة بيانات SQLite WAL آمن\n• شهادات HackerRank المعتمدة في React و Problem Solving"
          : "• 34+ public GitHub repositories\n• 2,863 passing automated tests in Rafiq POS\n• 66 rollback-safe SQLite WAL migrations\n• Verified HackerRank React & Problem Solving credentials",
      hire:
        lang === "ar"
          ? "متاح فوراً للعمل عن بُعد! تواصل معي مباشرة عبر Upwork."
          : "Immediately available for Remote projects! Please reach out directly via Upwork messages."
    };
    return responses[cmd] || null;
  }

  let consoleBound = false;
  function initConsoleAndClock() {
    const out = $("#consoleOut");
    const input = $("#consoleInput");
    const clock = $("#cairoClock");

    if (input) {
      input.placeholder = getDict().console.placeholder;
      input.dir = lang === "ar" ? "rtl" : "ltr";
    }
    if (out) {
      let welcomeEl = $(".console-welcome", out);
      if (!welcomeEl && !out.children.length) {
        welcomeEl = document.createElement("div");
        welcomeEl.className = "console-line-res console-welcome";
        out.appendChild(welcomeEl);
      }
      if (welcomeEl) {
        welcomeEl.className = `console-line-res console-welcome${lang === "en" ? " is-ltr" : ""}`;
        welcomeEl.textContent = getDict().console.welcome;
      }
      // Re-translate any already printed command outputs on AR <-> EN switch
      $$("[data-cmd]", out).forEach((el) => {
        const c = el.dataset.cmd;
        const known = getConsoleResponse(c);
        el.className = "console-line-res" + (c === "stack" || c === "projects" || lang === "en" ? " is-ltr" : "");
        el.textContent =
          known ||
          (lang === "ar" ? `أمر غير معروف: ${c} — جرّب: whoami أو stack أو projects أو hire` : `Unknown command: ${c} — try: whoami, stack, projects, or hire`);
      });
    }

    if (consoleBound) return;
    consoleBound = true;

    const typeInto = (el, fullText) => {
      if (RM) {
        el.textContent = fullText;
        out.scrollTop = out.scrollHeight;
        return;
      }
      let idx = 0;
      const step = Math.max(2, Math.ceil(fullText.length / 26));
      function next() {
        idx = Math.min(fullText.length, idx + step);
        el.textContent = fullText.slice(0, idx);
        out.scrollTop = out.scrollHeight;
        if (idx < fullText.length) requestAnimationFrame(next);
      }
      requestAnimationFrame(next);
    };

    const runCmd = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd || !out) return;
      $$(".cmd-chip", $("#consoleChips")).forEach((ch) => {
        ch.classList.toggle("is-active", ch.dataset.cmd === cmd);
      });
      if (cmd === "clear") {
        out.innerHTML = `<div class="console-line-res console-welcome${lang === "en" ? " is-ltr" : ""}">${getDict().console.welcome}</div>`;
        return;
      }

      const cmdDiv = document.createElement("div");
      cmdDiv.className = "console-line-cmd";
      cmdDiv.textContent = `islam@cairo:~$ ${cmd}`;
      const resDiv = document.createElement("div");
      resDiv.dataset.cmd = cmd;
      resDiv.className = "console-line-res" + (cmd === "stack" || cmd === "projects" || lang === "en" ? " is-ltr" : "");
      const text =
        getConsoleResponse(cmd) ||
        (lang === "ar" ? `أمر غير معروف: ${cmd} — جرّب: whoami أو stack أو projects أو hire` : `Unknown command: ${cmd} — try: whoami, stack, projects, or hire`);
      out.appendChild(cmdDiv);
      out.appendChild(resDiv);
      playTone(640, 0.04, 0.025);
      typeInto(resDiv, text);
    };

    $$(".cmd-chip", $("#consoleChips")).forEach((chip) => {
      chip.addEventListener("click", () => runCmd(chip.dataset.cmd));
    });

    $("#consoleForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input) return;
      runCmd(input.value);
      input.value = "";
    });

    // Live ticking Cairo (Africa/Cairo) local clock
    const updateClock = () => {
      if (!clock) return;
      try {
        clock.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date()) + " EET";
      } catch {
        clock.textContent = new Date().toLocaleTimeString();
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ========================================================================
     14. MODALS, PROJECT BRIEF COMPOSER & COMMAND PALETTE (Ctrl+K)
     ======================================================================== */
  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    root.classList.remove("lock");
    if (id === "vmodal") {
      const p = $("#vPlayer");
      if (p) {
        p.pause();
        p.removeAttribute("src");
        p.load();
      }
    }
  }

  function populateBriefTypes() {
    const sel = $("#briefType");
    if (!sel) return;
    sel.innerHTML = getDict().modalBrief.types.map((t) => `<option value="${t}">${t}</option>`).join("");
  }

  function initModalsAndActions() {
    $$("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    $("#lbPrev")?.addEventListener("click", () => stepLightbox(-1));
    $("#lbNext")?.addEventListener("click", () => stepLightbox(1));
    $("#lbNextProj")?.addEventListener("click", nextLightboxProject);

    const infoBtn = $("#lbInfoToggle");
    const drawer = $("#lbDrawer");
    infoBtn?.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      infoBtn.setAttribute("aria-expanded", String(open));
    });

    $("#copyEmailBtn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(C.owner.email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = C.owner.email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const lbl = $("#copyEmailLabel");
      if (lbl) lbl.textContent = getDict().contact.copiedEmail;
      showToast(`${getDict().contact.copiedEmail} (${C.owner.email})`);
      setTimeout(() => {
        if (lbl) lbl.textContent = getDict().contact.copyEmail;
      }, 2200);
    });

    $("#openBriefBtn")?.addEventListener("click", () => {
      populateBriefTypes();
      $("#briefErr").hidden = true;
      $("#briefModal").hidden = false;
      root.classList.add("lock");
      $("#briefName")?.focus();
    });

    const handleBriefSubmit = (channel) => {
      const name = ($("#briefName")?.value || "").trim();
      const type = $("#briefType")?.value || "";
      const details = ($("#briefDetails")?.value || "").trim();
      const err = $("#briefErr");
      if (!name || !details) {
        if (err) {
          err.textContent = getDict().modalBrief.errRequired;
          err.hidden = false;
        }
        return;
      }
      if (err) err.hidden = true;

      const msg =
        lang === "ar"
          ? `مرحبًا إسلام،\nالاسم: ${name}\nنوع المشروع: ${type}\nالتفاصيل: ${details}`
          : `Hi Islam,\nName: ${name}\nProject Type: ${type}\nDetails: ${details}`;

      if (channel === "mail") {
        window.open(C.owner.whatsapp, "_blank", "noopener,noreferrer");
      } else {
        window.open(C.owner.whatsapp, "_blank", "noopener,noreferrer");
      }
      closeModal("briefModal");
    };

    $("#briefForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      handleBriefSubmit("wa");
    });
    $("#briefMailBtn")?.addEventListener("click", () => handleBriefSubmit("mail"));

    const openCmd = () => {
      const modal = $("#cmdModal");
      const input = $("#cmdInput");
      if (!modal || !input) return;
      input.placeholder = getDict().cmd.placeholder;
      input.value = "";
      renderCmdList("");
      modal.hidden = false;
      root.classList.add("lock");
      setTimeout(() => input.focus(), 40);
    };

    $("#cmdBtn")?.addEventListener("click", openCmd);
    $("#footerCmdBtn")?.addEventListener("click", openCmd);
    $("#cmdInput")?.addEventListener("input", (e) => renderCmdList(e.target.value));

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const modal = $("#cmdModal");
        if (modal.hidden) openCmd();
        else closeModal("cmdModal");
        return;
      }
      if (e.key === "Escape") {
        ["cmdModal", "briefModal", "vmodal", "lb"].forEach(closeModal);
      }
      if (!$("#lb").hidden) {
        if (e.key === "ArrowLeft") stepLightbox(lang === "ar" ? 1 : -1);
        if (e.key === "ArrowRight") stepLightbox(lang === "ar" ? -1 : 1);
      }
    });
  }

  function renderCmdList(query) {
    const listEl = $("#cmdList");
    if (!listEl) return;
    const q = query.trim().toLowerCase();
    const d = getDict();

    const groups = [
      {
        title: d.cmd.groups.nav,
        items: ["home", "about", "services", "work", "videos", "engineering", "contact"].map((id) => ({
          label: d.nav[id],
          sub: `#${id}`,
          run: () => {
            closeModal("cmdModal");
            document.getElementById(id)?.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
          }
        }))
      },
      {
        title: d.cmd.groups.projects,
        items: C.projects.map((p) => ({
          label: lang === "ar" ? p.titleAr : p.titleEn,
          sub: p.num,
          run: () => {
            closeModal("cmdModal");
            openLightbox(p.id, 0);
          }
        }))
      },
      {
        title: d.cmd.groups.actions,
        items: [
          {
            label: lang === "ar" ? "تبديل اللغة إلى الإنجليزية (EN)" : "Switch Language to Arabic (العربية)",
            sub: "AR / EN",
            run: () => {
              closeModal("cmdModal");
              toggleLanguage();
            }
          },
          {
            label: "GitHub Profile",
            sub: "ISlamKhaledAli",
            run: () => {
              closeModal("cmdModal");
              window.open(C.owner.github, "_blank", "noopener,noreferrer");
            }
          },
          {
            label: "Message on Upwork",
            sub: "Upwork",
            run: () => {
              closeModal("cmdModal");
              window.open(C.owner.whatsapp, "_blank", "noopener,noreferrer");
            }
          }
        ]
      }
    ];

    listEl.innerHTML = "";
    let total = 0;
    groups.forEach((g) => {
      const matched = g.items.filter(
        (it) => !q || it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q)
      );
      if (!matched.length) return;
      total += matched.length;
      const head = document.createElement("div");
      head.className = "cmd-group-title";
      head.textContent = g.title;
      listEl.appendChild(head);

      matched.forEach((it) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item";
        btn.setAttribute("role", "option");
        btn.innerHTML = `<span>${it.label}</span><span class="cmd-item-sub">${it.sub}</span>`;
        btn.addEventListener("click", it.run);
        listEl.appendChild(btn);
      });
    });

    if (total === 0) {
      listEl.innerHTML = `<div class="cmd-empty">${d.cmd.empty}</div>`;
    }
  }

  /* ========================================================================
     15. BILINGUAL AR / EN SWITCHER
     ======================================================================== */
  function applyLanguage() {
    const d = getDict();
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.pageTitle;

    const skip = $(".skip-link");
    if (skip) skip.textContent = lang === "ar" ? "تخطّي إلى المحتوى" : "Skip to content";
    $("#home")?.setAttribute("aria-label", lang === "ar" ? "المقدمة" : "Hero");
    $("#heroImg")?.setAttribute(
      "alt",
      lang === "ar"
        ? "إسلام خالد: مهندس برمجيات Full-Stack وحلول الذكاء الاصطناعي"
        : "Islam Khaled: AI & Full-Stack Software Engineer"
    );
    $("#aboutPhoto")?.setAttribute("alt", lang === "ar" ? "إسلام خالد: بورتريه استوديو" : "Islam Khaled: Studio Portrait");
    if (navLinksWrap) navLinksWrap.setAttribute("aria-label", lang === "ar" ? "التنقل الرئيسي" : "Main navigation");
    $(".mnav-links")?.setAttribute("aria-label", lang === "ar" ? "قائمة الجوال" : "Mobile navigation");
    $("#burger")?.setAttribute("aria-label", lang === "ar" ? "القائمة" : "Menu");
    $("#soundToggle")?.setAttribute("aria-label", lang === "ar" ? "تبديل المؤثرات الصوتية" : "Toggle UI Sound");
    $("#soundToggle")?.setAttribute("title", lang === "ar" ? "المؤثرات الصوتية" : "UI Sound");
    $("#cmdBtn")?.setAttribute("aria-label", lang === "ar" ? "لوحة الأوامر السريعة (Ctrl+K)" : "Command Palette (Ctrl+K)");
    $("#langToggle")?.setAttribute("aria-label", lang === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
    $("#showreelOrb")?.setAttribute("aria-label", lang === "ar" ? "تشغيل الشوريل الرئيسي" : "Play Showreel");
    $("#consoleInput")?.setAttribute("aria-label", lang === "ar" ? "أمر الطرفية" : "Terminal Command");
    $("#workFilters")?.setAttribute("aria-label", lang === "ar" ? "تصنيف المشاريع" : "Filter projects");
    $(".view-switch")?.setAttribute("aria-label", lang === "ar" ? "طريقة العرض" : "View mode");
    $("#sphereStage")?.setAttribute("aria-label", lang === "ar" ? "معرض أعمال تفاعلي ثلاثي الأبعاد" : "Interactive 3D Work Sphere");
    $("#origamiWrap")?.setAttribute("aria-label", lang === "ar" ? "عروض فيديو تفاعلية" : "Interactive Video Demos");
    $(".scroll-cue")?.setAttribute("aria-label", lang === "ar" ? "التمرير للأسفل" : "Scroll down");
    $('button[data-close="lb"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Close");
    $("#lbPrev")?.setAttribute("aria-label", lang === "ar" ? "الصورة السابقة" : "Previous image");
    $("#lbNext")?.setAttribute("aria-label", lang === "ar" ? "الصورة التالية" : "Next image");
    $('button[data-close="vmodal"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق المشغل" : "Close player");
    $('button[data-close="briefModal"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Close");
    $("#cmdModal")?.setAttribute("aria-label", lang === "ar" ? "لوحة الأوامر السريعة" : "Command Palette");
    const cap = $("#sphereCaption");
    if (cap) {
      cap.textContent = "";
      cap.classList.remove("on");
    }
    if (cursorMode === "label") setCursorMode("default");

    $$("[data-i18n]").forEach((el) => {
      const val = resolveKey(d, el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    const lc = $("#langCode");
    if (lc) lc.textContent = lang === "ar" ? "EN" : "AR";

    renderAboutLead();
    renderStats();
    renderServices();
    renderShowcase();
    buildWorkFilters();
    renderWorkGrid();
    renderWorkIndex();
    initSphere();
    applyWorkFilter();
    renderVideos();
    renderTimelineAndProofs();
    bindSpotlights(".tl-card");
    initConsoleAndClock();
    populateBriefTypes();
    if (!$("#lb").hidden) renderLightbox(0);

    requestAnimationFrame(() => {
      fitAll();
      setActiveSection(activeSection);
    });
  }

  function toggleLanguage() {
    lang = lang === "ar" ? "en" : "ar";
    applyLanguage();
    showToast(lang === "ar" ? "تم التبديل إلى العربية" : "Switched to English");
  }

  /* ========================================================================
     16. BOOTSTRAP
     ======================================================================== */
  function boot() {
    const yr = $("#year");
    if (yr) yr.textContent = String(new Date().getFullYear());

    renderStack();
    initRibbons();
    applyLanguage();
    initNav();
    initHeroCanvas();
    initSoundAndOrb();
    initCursorAndMagnetics();
    initModalsAndActions();
    initReveals();
    initScrollChoreography();
    initIntro();

    $("#langToggle")?.addEventListener("click", toggleLanguage);

    let resizeRaf = 0;
    window.addEventListener(
      "resize",
      () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          fitAll();
          setActiveSection(activeSection);
        });
      },
      { passive: true }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fitAll();
        setActiveSection(activeSection);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
