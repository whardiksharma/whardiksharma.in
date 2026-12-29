/* ==========================================================================
   WHARDIKSHARMA.IN — NEXT-GEN INTERACTIVE RUNTIME
   Pure-CSS scroll animations + autonomous core nodes + drawer + inquiry
   ========================================================================== */

(function () {
  "use strict";

  const D = window.SITE_DATA;
  const THEME_KEY = "hs_theme_2030";
  const finePtr = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* Toast */
  let tt;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* Theme: manual toggle -> OS preference -> Light fallback */
  function applyTheme(theme, persist) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#F4F7FC" : "#0B0F1A");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    }
    document.querySelectorAll("[data-theme-set]").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.themeSet === next ? "true" : "false");
    });
  }

  /* Live 12-Hour IST Clock (AM/PM per India standard) */
  function initClock() {
    const els = document.querySelectorAll("[data-live-ist]");
    const tick = () => {
      let s = "UTC+05:30 IST";
      try {
        s = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        }).format(new Date()).toUpperCase() + " IST";
      } catch (_) {}
      els.forEach(e => { e.textContent = s; });
    };
    tick(); setInterval(tick, 1000);
  }

  /* Pure-CSS Live Miniature System Simulations */
  function simHtml(id) {
    switch (id) {
      case "global-hrms":
        return `<div class="sim-sim-inner">
          <div class="sim-flow">
            <span class="sim-node">AppSheet</span>
            <span class="sim-node">Gmail 1-Click</span>
            <span class="sim-node">Drive</span>
            <span class="sim-packet" aria-hidden="true"></span>
          </div>
          <div class="sim-tz-row" style="margin-top:16px"><span>TZ-A</span><span>·</span><span>TZ-B</span><span>·</span><span>TZ-C</span></div>
        </div>`;
      case "omnitrack":
        return `<div class="sim-gantt">
          <div class="g-track"><div class="g-bar" style="left:6%;width:32%"></div><div class="g-bar" style="left:46%;width:22%;background:linear-gradient(90deg,#34D399,#38BDF8)"></div><div class="g-bar" style="left:75%;width:18%"></div></div>
          <div class="g-track"><div class="g-bar" style="left:16%;width:44%;background:linear-gradient(90deg,#818CF8,#38BDF8)"></div><div class="g-bar" style="left:68%;width:24%"></div></div>
          <div class="g-playhead" aria-hidden="true"></div>
        </div>`;
      case "omniquery":
        return `<div class="sim-wal">
          ${[0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2].map((d, i) => `<div class="wal-bar" style="height:${32 + (i % 3) * 14}px;animation-delay:${d}s"></div>`).join("")}
        </div>`;
      case "omnistack":
        return `<div class="sim-lanes">
          <div class="lane"><span>tenant-a</span><div class="lane-line"><i style="animation-delay:0s"></i></div><span>&lt;15ms</span></div>
          <div class="lane"><span>tenant-b</span><div class="lane-line"><i style="animation-delay:0.5s;background:#38BDF8"></i></div><span>&lt;15ms</span></div>
          <div class="lane"><span>tenant-c</span><div class="lane-line"><i style="animation-delay:1s;background:#34D399"></i></div><span>&lt;15ms</span></div>
        </div>`;
      case "erp-consolidation":
        return `<div class="sim-merge">
          <div class="sim-stack"><span class="sim-chip">Web CMS</span><span class="sim-chip">Legacy API</span><span class="sim-chip">Sheets</span></div>
          <span style="color:var(--amber);font-weight:700">→</span>
          <div class="sim-core">ERPNext SQL<br><small style="font-weight:500">Multilingual</small></div>
        </div>`;
      default:
        return `<div class="sim-rbac">
          <div class="rbac-row"><span>ADMIN · MANAGER</span><span style="color:var(--green)">READ EXPORT ✓</span></div>
          <div class="rbac-row"><span>MASTER TABLES</span><span style="color:var(--amber)">WRITE LOCKED</span></div>
          <div class="rbac-row"><span>COMPILATION</span><span style="color:var(--cyan)">IN-BROWSER CSV</span></div>
        </div>`;
    }
  }

  function bindSystems() {
    const grid = document.getElementById("systems-grid");
    if (!grid) return;

    // Progressively enhance static SEO/AI-readable cards (fallback to render if empty)
    if (!grid.querySelector(".sys-card")) {
      grid.innerHTML = D.caseStudies.map(c => `
        <button type="button" class="sys-card liquid-glass scroll-rise" data-case="${esc(c.id)}" data-cat="${esc(c.category)}">
          <div class="sys-sim" aria-hidden="true">
            <span class="sim-label">LIVE FLOW</span>
            ${simHtml(c.id)}
          </div>
          <div class="sys-top">
            <span>${esc(c.num)} // ${esc(c.stack)}</span>
            <span class="st-pill">${esc(c.status)}</span>
          </div>
          <h3>${esc(c.title)}</h3>
          <p class="sys-p">${esc(c.headline)}</p>
          <div class="sys-stats">
            ${c.metrics.slice(0, 2).map(m => `<div class="ss"><small>${esc(m.label)}</small><strong>${esc(m.value)}</strong></div>`).join("")}
          </div>
          <div class="sys-foot"><span>OPEN ARCHITECTURE BRIEF</span><span>→</span></div>
        </button>`).join("");
    }

    grid.querySelectorAll("[data-case]").forEach(btn => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.case, btn));
    });

    const filters = document.querySelectorAll("[data-filter]");
    filters.forEach(btn => btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      grid.querySelectorAll(".sys-card").forEach(c => {
        c.classList.toggle("hidden-card", f !== "all" && c.dataset.cat !== f);
      });
    }));
  }

  function renderCapabilities() {
    const el = document.getElementById("cap-grid");
    if (!el || el.querySelector(".cap-box")) return;
    el.innerHTML = D.capabilities.map(g => `
      <article class="cap-box liquid-glass scroll-rise">
        <h3>${esc(g.group)}</h3>
        <ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`).join("");
  }

  /* Blueprint Drawer */
  let lastTrigger = null;
  function openDrawer(id, trigger) {
    const c = D.caseStudies.find(x => x.id === id);
    const bg = document.getElementById("drawer-bg");
    const box = document.getElementById("drawer-box");
    if (!c || !bg || !box) return;
    lastTrigger = trigger || document.activeElement;

    box.innerHTML = `
      <div class="dr-top">
        <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-3)">BLUEPRINT ${esc(c.num)} · ${esc(c.categoryLabel)} · ${esc(c.year)}</span>
        <button type="button" class="dr-close" id="dr-close">Close ✕</button>
      </div>
      <h2 class="dr-title" id="dr-title">${esc(c.title)}</h2>
      <p style="color:var(--ink-2);font-size:1.05rem">${esc(c.headline)}</p>
      <div class="dr-snap">
        <div class="ss"><small>Client</small><strong>${esc(c.client)}</strong></div>
        <div class="ss"><small>Status</small><strong>${esc(c.status)}</strong></div>
        ${c.metrics.slice(0, 2).map(m => `<div class="ss"><small>${esc(m.label)}</small><strong>${esc(m.value)}</strong></div>`).join("")}
      </div>
      <div class="dr-sec"><h4>01 // Operational Reality</h4><p>${esc(c.before)}</p></div>
      <div class="dr-sec">
        <h4>02 // Solution Architecture</h4>
        <p>${esc(c.architecture)}</p>
        <div class="dr-pipe">${c.diagram.map(d => `<div class="dp-cell"><small>${esc(d.tier)}</small><strong>${esc(d.title)}</strong><span>${esc(d.note)}</span></div>`).join("")}</div>
      </div>
      <div class="dr-sec"><h4>03 // Shipped Outcomes</h4><ul class="dr-list">${c.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>
      <div class="dr-sec"><h4>04 // Technical Note</h4><p>${esc(c.techNote)}</p></div>
      <div class="dr-foot">
        ${c.sourceUrl ? `<a href="${esc(c.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">${esc(c.sourceLabel)} ↗</a>` : `<span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-3)">${esc(c.sourceLabel)}</span>`}
        <a href="#contact" class="btn btn-glow" id="dr-cta">Connect on Social →</a>
      </div>`;

    bg.classList.add("open"); bg.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    document.getElementById("dr-close").addEventListener("click", closeDrawer);
    document.getElementById("dr-cta").addEventListener("click", closeDrawer);
    setTimeout(() => document.getElementById("dr-close").focus(), 40);
  }
  window.openCaseStudy = openDrawer;

  function closeDrawer() {
    const bg = document.getElementById("drawer-bg");
    if (!bg || !bg.classList.contains("open")) return;
    bg.classList.remove("open"); bg.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  /* Magnetic Spotlight & Spring Cursor Orb */
  function initPointerFX() {
    if (!finePtr) return;
    const orb = document.getElementById("cursor-orb");
    let tx = -100, ty = -100, ox = -100, oy = -100;

    document.addEventListener("pointermove", e => {
      tx = e.clientX; ty = e.clientY;
      orb?.classList.add("active");
      const hoverEl = e.target.closest("a, button, .sys-card");
      orb?.classList.toggle("hovering", !!hoverEl);
      const glass = e.target.closest(".liquid-glass");
      if (glass) {
        const r = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", (e.clientX - r.left) + "px");
        glass.style.setProperty("--my", (e.clientY - r.top) + "px");
      }
    }, { passive: true });
    document.addEventListener("pointerleave", () => orb?.classList.remove("active"));

    function loop() {
      ox += (tx - ox) * 0.16;
      oy += (ty - oy) * 0.16;
      if (orb) { orb.style.left = ox + "px"; orb.style.top = oy + "px"; }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* Boot */
  function boot() {
    const mqDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    const initialTheme = (saved === "light" || saved === "dark") ? saved : (mqDark && mqDark.matches ? "dark" : "light");
    applyTheme(initialTheme, false);
    document.querySelectorAll("[data-theme-set]").forEach(b => b.addEventListener("click", () => applyTheme(b.dataset.themeSet, true)));
    if (mqDark && mqDark.addEventListener) {
      mqDark.addEventListener("change", e => {
        let manual = null;
        try { manual = localStorage.getItem(THEME_KEY); } catch (_) {}
        if (manual !== "light" && manual !== "dark") applyTheme(e.matches ? "dark" : "light", false);
      });
    }

    // Hero Constellation Node Clicks -> Architecture Blueprint Drawer
    document.querySelectorAll("[data-open-case]").forEach(btn => btn.addEventListener("click", () => {
      openDrawer(btn.dataset.openCase, btn);
    }));

    // Hero Stack Chips -> Scroll to Systems & Apply Filter
    document.querySelectorAll("[data-jump-filter]").forEach(b => b.addEventListener("click", () => {
      const f = b.dataset.jumpFilter;
      const targetFilter = document.querySelector(`[data-filter="${f}"]`);
      if (targetFilter) targetFilter.click();
      document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
      toast("Filtered systems: " + b.textContent.trim());
    }));

    // Subtle 3D spatial tilt on the Hero Systems Core (fine pointer only)
    const core = document.getElementById("core-stage");
    if (core && finePtr && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      core.addEventListener("pointermove", e => {
        const r = core.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        core.style.transform = `perspective(1200px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
      }, { passive: true });
      core.addEventListener("pointerleave", () => { core.style.transform = ""; });
    }

    const mBtn = document.getElementById("menu-btn");
    const mNav = document.getElementById("mobile-menu");
    const closeMenu = () => {
      if (!mBtn || !mNav) return;
      mBtn.setAttribute("aria-expanded", "false");
      mNav.classList.remove("open");
    };
    if (mBtn && mNav) {
      mBtn.addEventListener("click", () => {
        const open = mBtn.getAttribute("aria-expanded") === "true";
        mBtn.setAttribute("aria-expanded", open ? "false" : "true");
        mNav.classList.toggle("open", !open);
      });
      mNav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
      document.addEventListener("click", e => {
        if (mNav.classList.contains("open") && !mNav.contains(e.target) && !mBtn.contains(e.target)) closeMenu();
      });
      window.addEventListener("resize", () => {
        if (window.innerWidth > 780) closeMenu();
      }, { passive: true });
    }

    document.getElementById("drawer-bg")?.addEventListener("click", e => { if (e.target.id === "drawer-bg") closeDrawer(); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeDrawer();
        closeMenu();
        return;
      }
      // Keyboard Tab focus trap inside open blueprint drawer
      if (e.key === "Tab") {
        const bg = document.getElementById("drawer-bg");
        if (!bg || !bg.classList.contains("open")) return;
        const focusables = bg.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Scroll spy nav (clear highlight when scrolled near top hero)
    const links = document.querySelectorAll(".nav a[href^='#']");
    if ("IntersectionObserver" in window && links.length) {
      const obs = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }), { rootMargin: "-30% 0px -58% 0px" });
      links.forEach(a => { const s = document.getElementById(a.getAttribute("href").slice(1)); if (s) obs.observe(s); });
    }

    // Smart auto-hide header: hide on scroll down, reveal on scroll up (+ focusin safety for WCAG 2.2)
    const header = document.querySelector(".site-header");
    if (header) header.addEventListener("focusin", () => header.classList.remove("nav-hidden"));
    let lastScrollY = window.scrollY || 0;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY || 0);
        if (y < 200) links.forEach(a => a.classList.remove("active"));
        if (header) {
          const menuOpen = mNav && mNav.classList.contains("open");
          const drawerOpen = document.body.classList.contains("drawer-open");
          if (y < 80 || menuOpen || drawerOpen) {
            header.classList.remove("nav-hidden");
          } else if (y > lastScrollY + 6) {
            header.classList.add("nav-hidden");
          } else if (y < lastScrollY - 6) {
            header.classList.remove("nav-hidden");
          }
        }
        lastScrollY = y;
        ticking = false;
      });
    }, { passive: true });

    initClock();
    bindSystems();
    renderCapabilities();
    initPointerFX();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
