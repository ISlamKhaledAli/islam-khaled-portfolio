/* Islam Khaled Portfolio — Clean Interaction, n8n Canvas & Motion Engine */
(() => {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  const root = document.documentElement;
  const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (FINE) root.classList.add("fine");
  if (RM) root.classList.add("rm");

  let lang = "ar";
  let activeCategory = "all";
  let activeView = "sphere";
  let activeSection = "home";
  let activeAutoCase = "support";
  let toastTimer = null;
  let lastFocusedEl = null;

  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const getDict = () => C.i18n[lang];
  const resolveKey = (obj, path) => path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);

  /* ========================================================================
     1. NON-BLOCKING TOP-CENTER TOAST
     ======================================================================== */
  const toastEl = $("#toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  /* ========================================================================
     2. AUTO-FIT MONUMENTAL DISPLAY TYPOGRAPHY
     ======================================================================== */
  function fitText(el) {
    const inner = el.firstElementChild || el;
    const availW = el.clientWidth;
    if (availW <= 0) return;

    const ratio = parseFloat(el.dataset.ratio || "0.92");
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
     3. QUICK INTRO PRELOADER & HERO ENTRANCE
     ======================================================================== */
  function initIntro() {
    const intro = $("#intro");
    const introTitle = $("#introTitle");
    const fill = $("#introFill");
    const count = $("#introCount");
    const heroWord = $("#heroWord > span");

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
            duration: 500,
            delay: 40 + idx * 28,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both"
          }
        );
      });
    }

    if (heroWord && !RM) {
      const wrapped = heroWord.textContent
        .trim()
        .split("")
        .map((ch) => `<span class="hero-char">${ch === " " ? "&nbsp;" : ch}</span>`)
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
              { opacity: 0, transform: "translate3d(0, 36px, 0) scale(0.94)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
            ],
            {
              duration: 640,
              delay: idx * 28,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both"
            }
          );
        });
      }
      $$(".hero-eyebrow, .hero-hello, .hero-role, .hero-lead, .hero-cta").forEach((el, idx) => {
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 20px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 560,
            delay: 100 + idx * 65,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both"
          }
        );
      });
      const fig = $("#heroFigure");
      if (fig) {
        fig.animate(
          [
            { opacity: 0, transform: "translate3d(0, 24px, 0) scale(0.97)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 760, delay: 60, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" }
        );
      }
    };

    if (!intro || RM) {
      if (intro) intro.remove();
      fitAll();
      return;
    }

    const start = performance.now();
    const duration = 900;
    let finished = false;
    let maxPct = 0;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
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
        setTimeout(() => {
          intro.classList.add("is-lifting");
          requestAnimationFrame(() => {
            intro.classList.add("is-done");
            setTimeout(animateHeroIn, 180);
            setTimeout(() => intro.remove(), 900);
          });
        }, 160);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     4. SUBTLE PLATINUM CONSTELLATION CANVAS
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
    const COUNT = window.innerWidth < 768 ? 18 : 40;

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
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.0 + Math.random() * 1.4
      });
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false;
    });
    io.observe(canvas);

    window.addEventListener("resize", resize, { passive: true });
    if (FINE) {
      window.addEventListener("pointermove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });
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
        if (dm < 140 && dm > 1) {
          a.x += (dxm / dm) * 0.45;
          a.y += (dym / dm) * 0.45;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(231, 234, 238, 0.30)";
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(208, 211, 215, ${(1 - dist / 135) * 0.14})`;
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

    const sections = ["home", "about", "services", "automation", "work", "videos", "engineering", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
      const mid = window.scrollY + window.innerHeight * 0.34;
      let current = "home";
      for (const sec of sections) {
        if (sec.offsetTop <= mid) current = sec.id;
      }
      if (current !== activeSection) setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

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
        el.style.transitionDelay = next ? `${50 + idx * 38}ms` : "0ms";
      });
    };

    burger?.addEventListener("click", () => toggleMobile());
    $$("a", mnav).forEach((a) => a.addEventListener("click", () => toggleMobile(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mnav.classList.contains("is-open")) toggleMobile(false);
    });
  }

  /* ========================================================================
     6. UNIFIED SCROLL CHOREOGRAPHY
     ======================================================================== */
  function initScrollChoreography() {
    const progBar = $("#scrollProgress");
    const heroWordWrap = $("#heroWordWrap");
    const heroFigure = $("#heroFigure");
    const aboutPhoto = $("#aboutPhoto");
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

      if (isDesktop && sy < vh * 1.1) {
        if (heroWordWrap) heroWordWrap.style.transform = `translate3d(0, ${(sy * -0.15).toFixed(1)}px, 0)`;
        if (heroFigure) heroFigure.style.transform = `translate3d(0, ${(sy * 0.06).toFixed(1)}px, 0)`;
      } else if (!isDesktop) {
        if (heroWordWrap) heroWordWrap.style.transform = "";
        if (heroFigure) heroFigure.style.transform = "";
      }

      if (aboutCard) {
        const r = aboutCard.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const prog = (vh - r.top) / (vh + r.height) - 0.5;
          if (aboutPhoto) {
            aboutPhoto.style.transform = `scale(1.1) translate3d(0, ${(prog * 52).toFixed(1)}px, 0)`;
          }
          floatBadges.forEach((b, idx) => {
            const spd = parseFloat(b.dataset.speed || "0.14");
            const idle = Math.sin(now * 0.0016 + idx * 1.7) * 4;
            b.style.transform = `translate3d(0, ${(-prog * 140 * spd + idle).toFixed(1)}px, 0)`;
          });
        }
      }

      megaScrolls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > -60 && r.top < vh + 60) {
          const t = Math.max(0, Math.min(1, (vh * 0.96 - r.top) / (vh * 0.55)));
          const e = 1 - Math.pow(1 - t, 3);
          el.style.transform = `translate3d(0, ${((1 - e) * 18).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * e).toFixed(3)})`;
        }
      });

      if (contactBig && contactSec) {
        const r = contactSec.getBoundingClientRect();
        if (r.top < vh + 60 && r.bottom > -60) {
          const t = Math.max(0, Math.min(1, (vh * 0.96 - r.top) / (vh * 0.6)));
          const e = 1 - Math.pow(1 - t, 3);
          contactBig.style.transform = `scale(${(0.84 + 0.16 * e).toFixed(3)})`;
        }
      }
    }

    requestAnimationFrame(updateScrollEffects);
  }

  /* ========================================================================
     7. CURSOR & MAGNETIC BUTTONS (SILENT — NO HOVER SOUNDS)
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

    if (mode === "label") cursorTargetScale = 2.35;
    else if (mode === "link") cursorTargetScale = 1.45;
    else if (mode === "card") cursorTargetScale = 1.25;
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
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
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

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursorEl?.classList.add("is-ready");
      cursorDotEl?.classList.add("is-ready");
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      cursorEl?.classList.remove("is-ready");
      cursorDotEl?.classList.remove("is-ready");
    });

    window.addEventListener("pointerdown", (e) => {
      cursorPressed = true;
      if (e.target.closest(".orbit-stage, .cr")) cursorEl?.classList.add("is-dragging");
    });
    window.addEventListener("pointerup", () => {
      cursorPressed = false;
      cursorEl?.classList.remove("is-dragging");
    });

    function tick() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      const goalScale = cursorTargetScale * (cursorPressed ? 0.85 : 1);
      cursorCurScale += (goalScale - cursorCurScale) * 0.22;
      if (cursorDotEl) {
        const dotScale = cursorPressed ? 1.5 : cursorMode === "link" ? 0.72 : 1;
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
      if (e.target.closest("input, textarea")) {
        setCursorMode("text");
        return;
      }
      if (e.target.closest("a, button, select")) {
        setCursorMode("link");
        return;
      }
      if (e.target.closest(".orbit-stage, .cr")) {
        setCursorMode("label", getDict().work.dragLabel);
        return;
      }
      if (e.target.closest(".srv-card, .tl-card, .stat-card, .stack-item, .about-frame, .case-card")) {
        setCursorMode("card");
        return;
      }
      setCursorMode("default");
    });

    bindMagnetics();
    bindSpotlights(".tl-card, .srv-card");

    const aboutFrame = $(".about-frame");
    if (aboutFrame && !RM) {
      aboutFrame.addEventListener("pointermove", (e) => {
        const r = aboutFrame.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        aboutFrame.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg)`;
      });
      aboutFrame.addEventListener("pointerleave", () => {
        aboutFrame.style.transform = "";
      });
    }
  }

  /* ========================================================================
     8. REVEALS, ABOUT MANIFESTO, STACK & BENTO STATS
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
      { threshold: 0.08 }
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
    const start = vh * 0.92;
    const end = vh * 0.30;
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
            const dur = 1000;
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

  function renderStack() {
    const grid = $("#stackGrid");
    if (!grid) return;
    grid.innerHTML = C.stack
      .map(
        (item) => `
      <div class="stack-item">
        <span class="stack-badge">${item.badge}</span>
        <div class="stack-meta">
          <div class="stack-name">${item.name}</div>
          <div class="stack-sub">${item.sub}</div>
        </div>
      </div>`
      )
      .join("");
  }

  /* ========================================================================
     9. CROSSED RIBBONS & SERVICES
     ======================================================================== */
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
      speed: parseFloat(el.dataset.speed || "54"),
      x: 0
    }));

    let lastT = performance.now();
    function step(now) {
      requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const boost = Math.min(220, Math.abs(scrollVel) * 7);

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
      <div class="srv-wrap" data-reveal="up" style="transition-delay:${idx * 45}ms">
        <article class="srv-card">
          <div class="srv-top">
            <span class="srv-num">${s.num}</span>
            <span class="srv-ico-box" aria-hidden="true"><svg class="ico"><use href="#${s.icon}"/></svg></span>
          </div>
          <h3 class="srv-title">${lang === "ar" ? s.titleAr : s.titleEn}</h3>
          <p class="srv-sub">${s.sub}</p>
          <p class="srv-desc">${lang === "ar" ? s.descAr : s.descEn}</p>
          <a href="${C.owner.whatsapp}?text=${encodeURIComponent(lang === "ar" ? `مرحبًا إسلام، أود الاستفسار عن خدمة: ${s.titleAr}` : `Hi Islam, I'd like to discuss: ${s.titleEn}`)}" target="_blank" rel="noopener noreferrer" class="srv-link">
            <span>${d.services.cta}</span>
            <svg class="ico ico-arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
          </a>
        </article>
      </div>`
      )
      .join("");

    initReveals();
    bindSpotlights(".srv-card", grid);

    if (FINE && !RM) {
      $$(".srv-card", grid).forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = ((0.5 - py) * 5).toFixed(2);
          const ry = ((px - 0.5) * 6).toFixed(2);
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
        });
        card.addEventListener("pointerleave", () => {
          card.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
        });
      });
    }
  }

  /* ========================================================================
     10. LIVE ANIMATED n8n AI & AUTOMATION WORKFLOW CANVAS
     ======================================================================== */
  let n8nBound = false;
  let n8nVisible = false;
  let n8nHovering = false;
  let n8nTimerIds = [];
  let n8nAutoInterval = null;

  function clearN8nExecution() {
    n8nTimerIds.forEach((id) => clearTimeout(id));
    n8nTimerIds = [];
    $$(".n8n-node").forEach((n) => n.classList.remove("is-executing"));
    $$("#n8nTrace .trace-step").forEach((s) => s.classList.remove("is-now", "is-done"));
    $("#n8nRunBtn")?.classList.remove("is-running");
  }

  function setN8nStatus(text) {
    const el = $("#n8nStatusTxt");
    if (el) el.textContent = text;
  }

  function setTraceStep(stepIdx) {
    $$("#n8nTrace .trace-step").forEach((s) => {
      const n = parseInt(s.dataset.step || "0", 10);
      s.classList.toggle("is-done", n < stepIdx);
      s.classList.toggle("is-now", n === stepIdx);
    });
  }

  function runN8nSimulation(manual = false) {
    if (RM && !manual) return;
    clearN8nExecution();
    const preset = C.automation.cases.find((c) => c.id === activeAutoCase) || C.automation.cases[0];
    const activeSet = new Set(preset.activeNodes);
    const runBtn = $("#n8nRunBtn");
    if (runBtn) runBtn.classList.add("is-running");

    const stages = [
      { step: 1, ms: 0, label: "1/4 TRIGGER", ids: ["trigger"] },
      { step: 2, ms: 520, label: "2/4 AGENT", ids: ["agent", "llm", "memory", "tools"].filter((id) => activeSet.has(id)) },
      { step: 3, ms: 1180, label: "3/4 ROUTER", ids: ["router"] },
      { step: 4, ms: 1680, label: "4/4 OUTPUT", ids: ["crm", "reply", "erp"].filter((id) => activeSet.has(id)) }
    ];

    stages.forEach((st) => {
      n8nTimerIds.push(
        setTimeout(() => {
          $$(".n8n-node").forEach((n) => n.classList.remove("is-executing"));
          st.ids.forEach((id) => {
            $(`.n8n-node[data-node-id="${id}"]`)?.classList.add("is-executing");
          });
          setTraceStep(st.step);
          setN8nStatus(st.label);
          if (!n8nHovering) {
            const focusNode = C.automation.nodes.find((n) => n.id === st.ids[0]);
            if (focusNode) showN8nTooltip(focusNode);
          }
        }, st.ms)
      );
    });

    n8nTimerIds.push(
      setTimeout(() => {
        $$(".n8n-node").forEach((n) => n.classList.remove("is-executing"));
        $$("#n8nTrace .trace-step").forEach((s) => {
          s.classList.remove("is-now");
          s.classList.add("is-done");
        });
        runBtn?.classList.remove("is-running");
        setN8nStatus(manual ? "OK · 842ms" : "LIVE");
      }, 2280)
    );
  }

  function updateN8nHighlight(caseId, triggerRun = false) {
    activeAutoCase = caseId;
    const preset = C.automation.cases.find((c) => c.id === caseId) || C.automation.cases[0];
    const activeSet = new Set(preset.activeNodes);

    $$(".n8n-node").forEach((node) => {
      const on = activeSet.has(node.dataset.nodeId);
      node.classList.toggle("is-active", on);
      node.classList.toggle("is-dim", !on);
    });

    $$("#n8nWires .wire, #n8nWires .wire-packet").forEach((el) => {
      const on = activeSet.has(el.dataset.from) && activeSet.has(el.dataset.to);
      el.classList.toggle("is-active", on);
      if (el.classList.contains("wire")) {
        el.classList.toggle("pulse", on && !RM);
      }
    });

    $$(".case-card").forEach((card) => {
      const on = card.dataset.caseId === caseId;
      card.classList.toggle("is-active", on);
      card.setAttribute("aria-selected", String(on));
    });

    const coreNode = C.automation.nodes.find((n) => n.id === "agent");
    if (coreNode) showN8nTooltip(coreNode);
    if (triggerRun) runN8nSimulation(true);
  }

  function showN8nTooltip(node) {
    const tag = $("#n8nTtTag");
    const title = $("#n8nTtTitle");
    const desc = $("#n8nTtDesc");
    if (!tag || !title || !desc) return;
    tag.textContent = lang === "ar" ? node.tagAr : node.tagEn;
    title.textContent = lang === "ar" ? node.titleAr : node.titleEn;
    desc.textContent = lang === "ar" ? node.descAr : node.descEn;
  }

  function renderAutomation() {
    const nodesWrap = $("#n8nNodes");
    const casesWrap = $("#autoCases");
    const pillarsWrap = $("#autoPillars");
    const canvas = $("#n8nCanvas");
    if (!nodesWrap || !casesWrap || !pillarsWrap || !C.automation) return;

    nodesWrap.innerHTML = C.automation.nodes
      .map((n) => {
        const leftPct = (n.x / 1000) * 100;
        const topPct = (n.y / 440) * 100;
        const roleClass = n.role === "core" ? " is-core" : n.role === "sub" ? " is-sub" : n.role === "trigger" ? " is-trigger" : n.role === "router" ? " is-router" : " is-out";
        return `
        <button type="button" class="n8n-node${roleClass}" data-node-id="${n.id}" style="left:${leftPct}%;top:${topPct}%" aria-label="${lang === "ar" ? n.titleAr : n.titleEn}">
          <span class="n8n-node-ico" aria-hidden="true"><svg class="ico"><use href="#${n.icon}"/></svg></span>
          <span class="n8n-node-label">${lang === "ar" ? n.titleAr : n.titleEn}</span>
          <span class="n8n-node-tag">${lang === "ar" ? n.tagAr : n.tagEn}</span>
        </button>`;
      })
      .join("");

    $$(".n8n-node", nodesWrap).forEach((btn) => {
      const node = C.automation.nodes.find((n) => n.id === btn.dataset.nodeId);
      if (!node) return;
      btn.addEventListener("pointerenter", () => {
        n8nHovering = true;
        showN8nTooltip(node);
      });
      btn.addEventListener("pointerleave", () => { n8nHovering = false; });
      btn.addEventListener("focus", () => {
        n8nHovering = true;
        showN8nTooltip(node);
      });
      btn.addEventListener("blur", () => { n8nHovering = false; });
      btn.addEventListener("click", () => showN8nTooltip(node));
    });

    casesWrap.innerHTML = C.automation.cases
      .map(
        (c) => `
      <button type="button" class="case-card${c.id === activeAutoCase ? " is-active" : ""}" role="tab" aria-selected="${c.id === activeAutoCase}" data-case-id="${c.id}">
        <div class="case-top">
          <span class="case-num">${c.num}</span>
          <span class="case-ico" aria-hidden="true"><svg class="ico"><use href="#${c.icon}"/></svg></span>
        </div>
        <h4 class="case-title">${lang === "ar" ? c.titleAr : c.titleEn}</h4>
        <p class="case-desc">${lang === "ar" ? c.descAr : c.descEn}</p>
      </button>`
      )
      .join("");

    $$(".case-card", casesWrap).forEach((card) => {
      card.addEventListener("click", () => updateN8nHighlight(card.dataset.caseId, true));
    });

    pillarsWrap.innerHTML = C.automation.pillars
      .map(
        (p) => `
      <div class="pillar-card">
        <span class="pillar-ico" aria-hidden="true"><svg class="ico"><use href="#${p.icon}"/></svg></span>
        <div>
          <h4 class="pillar-title">${lang === "ar" ? p.titleAr : p.titleEn}</h4>
          <p class="pillar-desc">${lang === "ar" ? p.descAr : p.descEn}</p>
        </div>
      </div>`
      )
      .join("");

    if (!n8nBound && canvas) {
      n8nBound = true;
      bindSpotlights(".n8n-canvas", document);
      $("#n8nRunBtn")?.addEventListener("click", () => runN8nSimulation(true));

      const io = new IntersectionObserver(
        (entries) => {
          n8nVisible = entries[0]?.isIntersecting ?? false;
          if (n8nVisible && !RM) runN8nSimulation(false);
        },
        { threshold: 0.2 }
      );
      io.observe(canvas);

      if (!RM) {
        n8nAutoInterval = setInterval(() => {
          if (n8nVisible && !n8nHovering && !document.hidden) {
            runN8nSimulation(false);
          }
        }, 4600);
      }
    }

    updateN8nHighlight(activeAutoCase, false);
  }

  /* ========================================================================
     11. MY WORK — BROWSER-MOCKUP GRID (DEFAULT), INDEX & 3D SPHERE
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
  let viewSwitchBound = false;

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
    if (!RM) sphereVelY = 0.025;
    renderWorkGrid();
    renderWorkIndex();
  }

  let reelActive = false;
  let reelLoopStarted = false;
  let reelLeaveBound = false;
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
      .map((p) => `<div class="reel-slide"><img src="${p.slides[0].sm}" alt="" loading="lazy" decoding="async"></div>`)
      .join("");

    $$(".idx-row", idxWrap).forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        const hoverIdx = parseInt(row.dataset.ridx, 10);
        reelStrip.style.transform = `translate3d(0, ${-hoverIdx * 200}px, 0)`;
        reelTX = e.clientX;
        reelTY = e.clientY;
        if (!reelActive) {
          reelCX = reelTX;
          reelCY = reelTY;
        }
        reelActive = true;
        reelFloat.classList.add("is-on");
      });
      row.addEventListener("pointermove", (e) => {
        reelTX = e.clientX;
        reelTY = e.clientY;
      });
      row.addEventListener("click", (e) => {
        reelActive = false;
        reelFloat.classList.remove("is-on");
        openLightbox(row.dataset.proj, 0, e.currentTarget);
      });
    });

    if (!reelLeaveBound) {
      reelLeaveBound = true;
      idxWrap.addEventListener("pointerleave", () => {
        reelActive = false;
        reelFloat.classList.remove("is-on");
      });
    }

    if (!reelLoopStarted && FINE && !RM) {
      reelLoopStarted = true;
      function tickReel() {
        requestAnimationFrame(tickReel);
        if (!reelActive && !reelFloat.classList.contains("is-on")) return;
        reelCX += (reelTX - reelCX) * 0.14;
        reelCY += (reelTY - reelCY) * 0.14;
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
        <div class="wcard-frame">
          <div class="wcard-bar" aria-hidden="true">
            <div class="wcard-dots"><span></span><span></span><span></span></div>
            <span class="wcard-url">${p.url || p.id}</span>
          </div>
          <div class="wcard-img">
            <img src="${p.slides[0].full}" alt="${lang === "ar" ? p.titleAr : p.titleEn}" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="wcard-body">
          <div class="wcard-meta">
            <span class="wcard-num">${p.num}</span>
            <span>${lang === "ar" ? p.catAr : p.catEn}</span>
          </div>
          <div class="wcard-head-row">
            <h3 class="wcard-title">${lang === "ar" ? p.titleAr : p.titleEn}</h3>
            <span class="wcard-arrow" aria-hidden="true"><svg class="ico ico-arrow"><use href="#i-arrow"/></svg></span>
          </div>
          <p class="wcard-summary">${lang === "ar" ? p.summaryAr : p.summaryEn}</p>
          <div class="wcard-tags">${p.stack
            .slice(0, 4)
            .map((t) => `<span class="wcard-tag">${t}</span>`)
            .join("")}</div>
        </div>
      </button>`
      )
      .join("");

    $$(".wcard", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => openLightbox(btn.dataset.proj, 0, e.currentTarget));
    });
  }

  let sphereListenersBound = false;
  function bindViewSwitcher() {
    if (viewSwitchBound) return;
    viewSwitchBound = true;
    const btnGrid = $("#btnViewGrid");
    const btnIndex = $("#btnViewIndex");
    const btnSphere = $("#btnViewSphere");
    const workGrid = $("#workGrid");
    const workIndex = $("#workIndex");
    const sphereWrap = $("#sphereWrap");

    const switchView = (mode) => {
      activeView = mode;
      const isGrid = mode === "grid";
      const isIndex = mode === "index";
      const isSphere = mode === "sphere";
      btnGrid?.classList.toggle("is-active", isGrid);
      btnGrid?.setAttribute("aria-pressed", String(isGrid));
      btnIndex?.classList.toggle("is-active", isIndex);
      btnIndex?.setAttribute("aria-pressed", String(isIndex));
      btnSphere?.classList.toggle("is-active", isSphere);
      btnSphere?.setAttribute("aria-pressed", String(isSphere));
      if (workGrid) workGrid.hidden = !isGrid;
      if (workIndex) workIndex.hidden = !isIndex;
      if (sphereWrap) sphereWrap.hidden = !isSphere;
      if (isSphere) sphereVisible = true;
      if (!isIndex) $("#reelFloat")?.classList.remove("is-on");
    };

    btnGrid?.addEventListener("click", () => switchView("grid"));
    btnIndex?.addEventListener("click", () => switchView("index"));
    btnSphere?.addEventListener("click", () => switchView("sphere"));
  }

  function initSphere() {
    const stage = $("#sphereStage");
    const caption = $("#sphereCaption");
    if (!stage) return;

    const allCards = [];
    C.projects.forEach((p) => {
      (p.featuredSlides || [0]).forEach((si) => {
        if (p.slides[si]) allCards.push({ project: p, slideIndex: si, slide: p.slides[si] });
      });
    });

    const MAX = window.innerWidth < 640 ? 18 : 24;
    const cardsData = allCards.slice(0, MAX);
    const N = cardsData.length;
    const ga = Math.PI * (3 - Math.sqrt(5));

    $$(".sphere-card", stage).forEach((n) => n.remove());
    sphereItems = [];

    const cursorTxt = getDict().work.cursorLabel;
    cardsData.forEach((entry, i) => {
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
      img.src = entry.slide.sm;
      img.alt = lang === "ar" ? entry.project.titleAr : entry.project.titleEn;
      img.loading = "lazy";
      img.decoding = "async";
      btn.appendChild(img);

      btn.addEventListener("mouseenter", () => {
        const p = entry.project;
        if (caption) {
          caption.textContent = `${lang === "ar" ? p.titleAr : p.titleEn} (${p.slides.length} ${getDict().work.slidesUnit})`;
          caption.classList.add("on");
        }
      });
      btn.addEventListener("mouseleave", () => caption?.classList.remove("on"));
      btn.addEventListener("click", (e) => {
        if (sphereMoved) return;
        openLightbox(entry.project.id, entry.slideIndex, e.currentTarget);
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

      stage.addEventListener("mouseenter", () => { sphereHovering = true; });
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

      window.addEventListener("pointermove", (e) => {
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
      }, { passive: true });

      window.addEventListener("pointerup", () => {
        if (!sphereDragging) return;
        sphereDragging = false;
        stage.classList.remove("is-dragging");
        setTimeout(() => { sphereMoved = false; }, 60);
      });

      stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") sphereVelY -= 0.025;
        if (e.key === "ArrowRight") sphereVelY += 0.025;
        if (e.key === "ArrowUp") sphereVelX -= 0.018;
        if (e.key === "ArrowDown") sphereVelX += 0.018;
      });

      const io = new IntersectionObserver((entries) => {
        sphereVisible = entries[0]?.isIntersecting ?? false;
      });
      io.observe(stage);
    }

    if (!sphereLoopStarted) {
      sphereLoopStarted = true;
      let lastT = performance.now();
      const AUTO_RAD_S = (Math.PI * 2) / 16;

      function renderSphereFrame(now) {
        requestAnimationFrame(renderSphereFrame);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        if (!sphereVisible || activeView !== "sphere") return;

        if (!sphereDragging && !RM) {
          sphereRotY += AUTO_RAD_S * (sphereHovering ? 0.35 : 1) * dt + sphereVelY;
          sphereRotX = Math.max(-0.7, Math.min(0.7, sphereRotX + sphereVelX));
          sphereVelY *= 0.94;
          sphereVelX *= 0.92;
        }

        const W = stage.clientWidth;
        const H = stage.clientHeight;
        if (W <= 0 || H <= 0) return;
        const isMob = W < 640;
        const rx = isMob ? W * 0.40 : Math.min(W * 0.38, H * 0.72);
        const ry = isMob ? H * 0.28 : H * 0.32;
        const base = isMob ? Math.max(96, Math.min(122, W * 0.27)) : Math.max(88, Math.min(176, Math.min(W, H) * 0.23));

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

          const d = (z2 + 1) / 2;
          const s = 0.44 + 0.56 * d;
          const op = 0.30 + 0.70 * d * d;
          const cardW = base;
          const cardH = cardW / Math.max(1.3, Math.min(1.8, it.ratio));

          it.el.style.width = `${cardW.toFixed(0)}px`;
          it.el.style.height = `${cardH.toFixed(0)}px`;
          it.el.style.marginLeft = `${(-cardW / 2).toFixed(1)}px`;
          it.el.style.marginTop = `${(-cardH / 2).toFixed(1)}px`;
          it.el.style.transform = `translate3d(${(x1 * rx).toFixed(1)}px, ${(y2 * ry).toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          it.el.style.zIndex = String(Math.round(d * 1000));
          it.el.style.opacity = op.toFixed(2);
        }
      }
      requestAnimationFrame(renderSphereFrame);
    }
  }

  /* ========================================================================
     12. PROJECT LIGHTBOX (WITH DRAWER RESET & FOCUS RESTORE)
     ======================================================================== */
  let lbProjIdx = 0;
  let lbSlideIdx = 0;

  function openLightbox(projId, slideIdx = 0, triggerEl = null) {
    const idx = C.projects.findIndex((p) => p.id === projId);
    if (idx < 0) return;
    lastFocusedEl = triggerEl || document.activeElement;
    lbProjIdx = idx;
    lbSlideIdx = slideIdx;

    // Reset case study drawer cleanly on every fresh open
    const drawer = $("#lbDrawer");
    const infoBtn = $("#lbInfoToggle");
    if (drawer) drawer.hidden = true;
    if (infoBtn) infoBtn.setAttribute("aria-expanded", "false");

    const modal = $("#lb");
    if (!modal) return;
    modal.hidden = false;
    root.classList.add("lock");
    renderLightbox(0);
    $('button[data-close="lb"]')?.focus();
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
      img.src = slide.full;
      img.alt = `${lang === "ar" ? p.titleAr : p.titleEn} (${lbSlideIdx + 1})`;
      if (!RM && dir !== 0) {
        img.animate(
          [
            { opacity: 0, transform: `translate3d(${dir * -60}px, 0, 0) scale(0.97)` },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 340, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      }
    }

    const thumbs = $("#lbThumbs");
    if (thumbs) {
      thumbs.innerHTML = p.slides
        .map(
          (s, i) =>
            `<button type="button" class="lb-thumb${i === lbSlideIdx ? " is-active" : ""}" data-si="${i}" aria-label="Slide ${i + 1}"><img src="${s.sm}" alt=""></button>`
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
     13. LIVE DEMOS — ORIGAMI VIDEO RAIL
     ======================================================================== */
  let origamiCards = [];
  let origamiLoopStarted = false;
  let origamiX = 0;
  let origamiSpeed = 76;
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
    const repeated = [...C.videos, ...C.videos];

    track.innerHTML = repeated
      .map(
        (v, idx) => `
      <button type="button" class="crc" data-vid-idx="${idx % C.videos.length}" data-cursor="${cursorTxt}">
        <div class="crs">
          <div class="origami-sprite" style="background-image:url('${v.crumple}')"></div>
          <video class="crv" aria-hidden="true" muted loop playsinline preload="none" data-src="${v.src}" poster="${v.poster}"></video>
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
        el.addEventListener("mouseenter", () => { origamiHoveredCard = state; });
        el.addEventListener("mouseleave", () => {
          if (origamiHoveredCard === state) origamiHoveredCard = null;
        });
      }

      el.addEventListener("click", (e) => {
        if (origamiMoved) return;
        openVideoModal(vid, e.currentTarget);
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

      window.addEventListener("pointermove", (e) => {
        if (!origamiDragging) return;
        const dx = e.clientX - lastX;
        if (Math.abs(e.clientX - downX) > 6) origamiMoved = true;
        origamiX += dx;
        lastX = e.clientX;
      }, { passive: true });

      window.addEventListener("pointerup", () => {
        if (!origamiDragging) return;
        origamiDragging = false;
        wrap.classList.remove("is-dragging");
        setTimeout(() => { origamiMoved = false; }, 60);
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
          const targetSpeed = RM || origamiDragging || origamiHoveredCard ? 0 : 76;
          origamiSpeed += (targetSpeed - origamiSpeed) * Math.min(1, dt * 4);
          if (!origamiDragging) origamiX -= origamiSpeed * dt;
          if (origamiX <= -halfW) origamiX += halfW;
          if (origamiX > 0) origamiX -= halfW;
          track.style.transform = `translate3d(${origamiX.toFixed(1)}px, 0, 0)`;
        }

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

        for (const st of origamiCards) {
          const isTarget = st === active;
          st.el.classList.toggle("on", isTarget);
          const goal = isTarget || RM ? 11 : 0;
          if (st.frame !== goal) {
            const stepAmt = dt * 30;
            st.frame = st.frame < goal ? Math.min(goal, st.frame + stepAmt) : Math.max(goal, st.frame - stepAmt);
            setSpriteFrame(st.sprite, st.frame, 4, 3);
          }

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

  function openVideoModal(v, triggerEl = null) {
    const modal = $("#vmodal");
    const player = $("#vPlayer");
    if (!modal || !player) return;
    lastFocusedEl = triggerEl || document.activeElement;
    $("#vmodalTitle").textContent = lang === "ar" ? v.titleAr : v.titleEn;
    $("#vmodalDur").textContent = `${v.tagAr} · ${v.duration}`;
    player.poster = v.poster;
    player.src = v.src;
    modal.hidden = false;
    root.classList.add("lock");
    player.play().catch(() => {});
    $('button[data-close="vmodal"]')?.focus();
  }

  /* ========================================================================
     14. TIMELINE, CONSOLE & LIVE CAIRO CLOCK
     ======================================================================== */
  function renderTimeline() {
    const tl = $("#timelineGrid");
    if (!tl) return;
    tl.innerHTML = C.timeline
      .map(
        (item, i) => `
      <article class="tl-card" data-reveal="up" style="transition-delay:${i * 60}ms">
        <span class="tl-period">${item.period}</span>
        <h3 class="tl-role">${lang === "ar" ? item.roleAr : item.roleEn}</h3>
        <p class="tl-org">${lang === "ar" ? item.orgAr : item.orgEn}</p>
        <p class="tl-desc">${lang === "ar" ? item.descAr : item.descEn}</p>
      </article>`
      )
      .join("");
    initReveals();
    bindSpotlights(".tl-card", tl);
  }

  function getConsoleResponse(cmd) {
    const responses = {
      help:
        lang === "ar"
          ? "الأوامر المتاحة: whoami | stack | n8n | metrics | hire | clear"
          : "Available commands: whoami | stack | n8n | metrics | hire | clear",
      whoami:
        lang === "ar"
          ? "إسلام خالد علي — مهندس برمجيات Full-Stack وذكاء اصطناعي وأتمتة n8n، خريج منحة ITI لمدة 9 أشهر، مقيم في القاهرة."
          : "Islam Khaled Ali — AI, n8n Automation & Full-Stack Engineer, ITI 9-Month Open Source graduate based in Cairo, Egypt.",
      stack:
        "Frontend: React 19, Next.js, TypeScript, Tailwind CSS\nBackend: Python (FastAPI, Django), C#/.NET 10, Node.js, Express\nAutomation & AI: n8n, Qdrant RAG, OpenRouter LLMs, XGBoost, SHAP, WhatsApp API\nData & Ops: PostgreSQL, SQL Server, SQLite WAL, Docker",
      n8n:
        lang === "ar"
          ? "مسارات n8n الإنتاجية:\n• دعم عملاء ووكيل RAG باللغتين العربية والإنجليزية\n• تأهيل الليدز والربط التلقائي مع الـ CRM\n• مزامنة طلبات المتجر و ERP وواتساب\n• تقارير يومية آلية ومعالجة أخطاء كاملة"
          : "Production n8n Workflows:\n• Bilingual Arabic & English RAG support agents\n• Automated lead qualification & CRM logging\n• Storefront, ERP & WhatsApp order sync\n• Daily KPI digests with retries & full handover",
      metrics:
        lang === "ar"
          ? "• 34+ مستودع عام على GitHub\n• 2,863 اختبار آلي ناجح في Rafiq POS\n• 66 ترحيل قاعدة بيانات SQLite WAL آمن\n• 7-YR OOS تحسين Profit Factor في AurumQuant من 1.17 إلى 1.43\n• شهادات HackerRank المعتمدة في React و Problem Solving"
          : "• 34+ public GitHub repositories\n• 2,863 passing automated tests in Rafiq POS\n• 66 rollback-safe SQLite WAL migrations\n• AurumQuant V3 OOS Profit Factor 1.17→1.43, MaxDD 20.39%→9.31%\n• Verified HackerRank React & Problem Solving credentials",
      hire:
        lang === "ar"
          ? "متاح فوراً للعمل عن بُعد أو في القاهرة.\nWhatsApp: +20 109 778 2965\nEmail: khaledislam9003@gmail.com"
          : "Immediately available for Remote & Cairo roles.\nWhatsApp: +20 109 778 2965\nEmail: khaledislam9003@gmail.com"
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
      $$("[data-cmd]", out).forEach((el) => {
        const c = el.dataset.cmd;
        const known = getConsoleResponse(c);
        el.className = "console-line-res" + (c === "stack" || lang === "en" ? " is-ltr" : "");
        el.textContent =
          known ||
          (lang === "ar" ? `أمر غير معروف: ${c} — جرّب: whoami أو stack أو n8n أو hire` : `Unknown command: ${c} — try: whoami, stack, n8n, or hire`);
      });
    }

    if (consoleBound) return;
    consoleBound = true;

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
      resDiv.className = "console-line-res" + (cmd === "stack" || lang === "en" ? " is-ltr" : "");
      resDiv.textContent =
        getConsoleResponse(cmd) ||
        (lang === "ar" ? `أمر غير معروف: ${cmd} — جرّب: whoami أو stack أو n8n أو hire` : `Unknown command: ${cmd} — try: whoami, stack, n8n, or hire`);
      out.appendChild(cmdDiv);
      out.appendChild(resDiv);
      out.scrollTop = out.scrollHeight;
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

    const updateClock = () => {
      if (!clock) return;
      try {
        clock.textContent =
          new Intl.DateTimeFormat("en-GB", {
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
     15. MODALS, PROJECT BRIEF & COMMAND PALETTE (Ctrl+K)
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
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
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
      showToast(`${getDict().contact.copiedEmail}: ${C.owner.email}`);
      setTimeout(() => {
        if (lbl) lbl.textContent = getDict().contact.copyEmail;
      }, 2200);
    });

    $("#openBriefBtn")?.addEventListener("click", (e) => {
      lastFocusedEl = e.currentTarget;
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
        window.location.href = `mailto:${C.owner.email}?subject=${encodeURIComponent(`${type} | ${name}`)}&body=${encodeURIComponent(msg)}`;
      } else {
        window.open(`${C.owner.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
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
      lastFocusedEl = document.activeElement;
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
        if ($("#cmdModal").hidden) openCmd();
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
        items: ["home", "about", "services", "automation", "work", "videos", "engineering", "contact"].map((id) => ({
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
            label: d.contact.cvBtn,
            sub: "PDF",
            run: () => {
              closeModal("cmdModal");
              window.open(C.owner.cvUrl, "_blank", "noopener,noreferrer");
            }
          },
          {
            label: d.contact.copyEmail,
            sub: C.owner.email,
            run: () => {
              closeModal("cmdModal");
              $("#copyEmailBtn")?.click();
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
     16. BILINGUAL AR / EN SWITCHER
     ======================================================================== */
  function applyLanguage() {
    const d = getDict();
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.pageTitle;

    const skip = $(".skip-link");
    if (skip) skip.textContent = lang === "ar" ? "تخطّي إلى المحتوى" : "Skip to content";
    $("#brandLink")?.setAttribute("aria-label", lang === "ar" ? "إسلام خالد — الرئيسية" : "Islam Khaled — Home");
    $("#home")?.setAttribute("aria-label", lang === "ar" ? "المقدمة" : "Hero");
    $("#heroImg")?.setAttribute(
      "alt",
      lang === "ar"
        ? "إسلام خالد: مهندس برمجيات Full-Stack وحلول الذكاء الاصطناعي وأتمتة n8n"
        : "Islam Khaled: AI, n8n & Full-Stack Software Engineer"
    );
    $("#aboutPhoto")?.setAttribute("alt", lang === "ar" ? "إسلام خالد: بورتريه استوديو" : "Islam Khaled: Studio Portrait");
    navLinksWrap?.setAttribute("aria-label", lang === "ar" ? "التنقل الرئيسي" : "Main navigation");
    $(".mnav-links")?.setAttribute("aria-label", lang === "ar" ? "قائمة الجوال" : "Mobile navigation");
    $("#burger")?.setAttribute("aria-label", lang === "ar" ? "القائمة" : "Menu");
    $("#cmdBtn")?.setAttribute("aria-label", lang === "ar" ? "لوحة الأوامر السريعة (Ctrl+K)" : "Command Palette (Ctrl+K)");
    $("#langToggle")?.setAttribute("aria-label", lang === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
    $("#consoleInput")?.setAttribute("aria-label", lang === "ar" ? "أمر الطرفية" : "Terminal Command");
    $("#workFilters")?.setAttribute("aria-label", lang === "ar" ? "تصنيف المشاريع" : "Filter projects");
    $(".view-switch")?.setAttribute("aria-label", lang === "ar" ? "طريقة العرض" : "View mode");
    $("#sphereStage")?.setAttribute("aria-label", lang === "ar" ? "معرض أعمال تفاعلي ثلاثي الأبعاد" : "Interactive 3D Work Sphere");
    $("#origamiWrap")?.setAttribute("aria-label", lang === "ar" ? "عروض فيديو تفاعلية" : "Interactive Video Demos");
    $("#autoCases")?.setAttribute("aria-label", lang === "ar" ? "سيناريوهات الأتمتة" : "Automation Use Cases");
    $(".scroll-cue")?.setAttribute("aria-label", lang === "ar" ? "التمرير للأسفل" : "Scroll down");
    $('button[data-close="lb"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Close");
    $("#lbPrev")?.setAttribute("aria-label", lang === "ar" ? "الصورة السابقة" : "Previous image");
    $("#lbNext")?.setAttribute("aria-label", lang === "ar" ? "الصورة التالية" : "Next image");
    $('button[data-close="vmodal"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق المشغل" : "Close player");
    $('button[data-close="briefModal"]')?.setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Close");
    $("#cmdModal")?.setAttribute("aria-label", lang === "ar" ? "لوحة الأوامر السريعة" : "Command Palette");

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
    renderAutomation();
    buildWorkFilters();
    renderWorkGrid();
    renderWorkIndex();
    initSphere();
    applyWorkFilter();
    renderVideos();
    renderTimeline();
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
     17. BOOTSTRAP
     ======================================================================== */
  function boot() {
    const yr = $("#year");
    if (yr) yr.textContent = String(new Date().getFullYear());

    renderStack();
    initRibbons();
    bindViewSwitcher();
    applyLanguage();
    initNav();
    initHeroCanvas();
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
