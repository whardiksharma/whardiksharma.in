/* ==========================================================================
   WHARDIKSHARMA.IN // 2050 SPATIAL OPERATING SYSTEM RUNTIME
   Zero external dependencies · Progressive enhancement · WCAG 2.1 AA+
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ICONS = {
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    trending: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    film: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowUpRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>'
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ========================================================================
     1. THEME SYSTEM (ORBITAL OBSIDIAN <-> HELIOS PORCELAIN)
     ======================================================================== */
  const THEME_KEY = "hs_theme_2050";

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", next === "light" ? "#F3F6FB" : "#05070B");
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.setAttribute("aria-label", next === "light" ? "Switch to dark Orbital theme" : "Switch to light Helios theme");
      btn.setAttribute("aria-pressed", next === "light" ? "true" : "false");
    });
  }

  function toggleTheme() {
    const curr = document.documentElement.getAttribute("data-theme") || "dark";
    const next = curr === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "light" ? "Helios Porcelain (Light) engaged" : "Orbital Obsidian (Dark) engaged");
  }

  function initTheme() {
    let saved = "dark";
    try { saved = localStorage.getItem(THEME_KEY) || "dark"; } catch (_) { /* ignore */ }
    applyTheme(saved);
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => btn.addEventListener("click", toggleTheme));
  }

  /* ========================================================================
     2. TOAST NOTIFICATION
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyEmail(addr) {
    const email = addr || DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Copied " + email + " to clipboard");
    } catch (_) {
      const inp = document.createElement("textarea");
      inp.value = email;
      inp.setAttribute("readonly", "");
      inp.style.position = "fixed";
      inp.style.opacity = "0";
      document.body.appendChild(inp);
      inp.select();
      try {
        document.execCommand("copy");
        showToast("Copied " + email + " to clipboard");
      } catch (e) {
        showToast("Email: " + email);
      }
      document.body.removeChild(inp);
    }
  }

  /* ========================================================================
     3. LIVE IST CLOCK (KARSOG, HP, INDIA)
     ======================================================================== */
  function initClock() {
    const nodes = document.querySelectorAll("[data-live-ist]");
    if (!nodes.length) return;
    function update() {
      let str = "";
      try {
        str = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date()) + " IST";
      } catch (_) {
        str = "UTC+05:30 IST";
      }
      nodes.forEach(el => { el.textContent = str; });
    }
    update();
    setInterval(update, 1000);
  }

  /* ========================================================================
     4. ORBITAL CONSTELLATION CANVAS (60FPS, REDUCED-MOTION & VISIBILITY SAFE)
     ======================================================================== */
  function initOrbitalCanvas() {
    const canvas = document.getElementById("orbital-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0, height = 0, dpr = 1;
    let nodes = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 28 : width < 1100 ? 44 : 62;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.9,
        phase: i * 0.6
      }));
    }

    function drawFrame() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, width, height);

      const dotColor = isLight ? "11, 87, 208" : "56, 189, 248";
      const lineColor = isLight ? "15, 23, 42" : "148, 179, 224";
      const linkDist = width < 640 ? 115 : 148;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < 180) {
              n.x += (dx / d) * 0.22;
              n.y += (dy / d) * 0.22;
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * (isLight ? 0.12 : 0.16);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${dotColor}, ${isLight ? 0.34 : 0.45})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      drawFrame();
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    }

    resize();
    drawFrame();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
      window.addEventListener("pointermove", e => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });
      window.addEventListener("pointerleave", () => { pointer.active = false; });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          cancelAnimationFrame(rafId);
        } else {
          rafId = requestAnimationFrame(loop);
        }
      });
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        drawFrame();
      }, 150);
    });
  }

  /* ========================================================================
     5. DYNAMIC RENDERERS (PROJECTS, ARTIFACTS, TIMELINE, CAPABILITIES, LAB)
     ======================================================================== */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = DATA.projects.map(p => {
      const catAttr = p.categories.join(" ");
      const toneClass = "tone-" + p.statusTone;
      const metricsHtml = p.metrics.map(m =>
        `<div class="pstat-box"><span class="pk">${escapeHTML(m.label)}</span><span class="pv">${escapeHTML(m.value)}</span></div>`
      ).join("");
      const tagsHtml = p.stack.slice(0, 4).map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join("");

      if (p.featured) {
        const pipeHtml = p.pipeline.map(n =>
          `<div class="pipe-node"><span class="ps">${escapeHTML(n.step)}</span><span class="pl">${escapeHTML(n.label)}</span><span class="pd">${escapeHTML(n.sub)}</span></div>`
        ).join("");
        return `
          <button type="button" class="project-card glass-surface featured" data-project-id="${escapeHTML(p.id)}" data-categories="${escapeHTML(catAttr)}" aria-label="Inspect ${escapeHTML(p.title)} system blueprint">
            <div class="project-body">
              <div class="project-meta-top">
                <span class="project-code"><img src="${escapeHTML(p.logo)}" alt="${escapeHTML(p.logoAlt)} logo"> ${escapeHTML(p.index)} // ${escapeHTML(p.code)} · ${escapeHTML(p.version)}</span>
                <span class="status-badge ${toneClass}">${escapeHTML(p.status)}</span>
              </div>
              <span class="project-eyebrow">${escapeHTML(p.eyebrow)}</span>
              <h3>${escapeHTML(p.title)}</h3>
              <p class="project-tagline">${escapeHTML(p.summary)}</p>
              <div class="stack-tags">${tagsHtml}</div>
              <div class="card-cta-row">
                <span>OPEN SYSTEM BLUEPRINT</span>
                ${ICONS.arrowUpRight}
              </div>
            </div>
            <div class="project-schematic">
              <div class="schematic-head">
                <span>ARCHITECTURE // ${escapeHTML(p.code)}</span>
                <span>${escapeHTML(p.client)}</span>
              </div>
              <div class="pipeline-strip">${pipeHtml}</div>
              <div class="project-stats-mini">${metricsHtml}</div>
            </div>
          </button>`;
      }

      return `
        <button type="button" class="project-card glass-surface" data-project-id="${escapeHTML(p.id)}" data-categories="${escapeHTML(catAttr)}" aria-label="Inspect ${escapeHTML(p.title)} system blueprint">
          <div class="project-meta-top">
            <span class="project-code"><img src="${escapeHTML(p.logo)}" alt="${escapeHTML(p.logoAlt)} logo"> ${escapeHTML(p.index)} // ${escapeHTML(p.code)} · ${escapeHTML(p.version)}</span>
            <span class="status-badge ${toneClass}">${escapeHTML(p.status)}</span>
          </div>
          <span class="project-eyebrow">${escapeHTML(p.eyebrow)}</span>
          <h3>${escapeHTML(p.title)}</h3>
          <p class="project-tagline">${escapeHTML(p.tagline)}</p>
          <div class="project-stats-mini">${metricsHtml}</div>
          <div class="stack-tags">${tagsHtml}</div>
          <div class="card-cta-row">
            <span>INSPECT ARCHITECTURE</span>
            ${ICONS.arrowUpRight}
          </div>
        </button>`;
    }).join("");

    grid.querySelectorAll("[data-project-id]").forEach(btn => {
      btn.addEventListener("click", () => openDossier(btn.dataset.projectId, btn));
    });
  }

  function renderArtifacts() {
    const el = document.getElementById("artifacts-grid");
    if (!el) return;
    el.innerHTML = DATA.artifacts.map(a => {
      const linkHtml = a.url
        ? `<a href="${escapeHTML(a.url)}" ${a.internal ? "" : 'target="_blank" rel="noopener noreferrer"'} class="artifact-link">${a.internal ? "Launch Studio" : "View Source"} ${ICONS.arrowUpRight}</a>`
        : `<span class="artifact-link" style="color:var(--text-muted)">Production Client Build</span>`;
      const tags = a.tags.map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join("");
      return `
        <article class="artifact-card glass-surface">
          <span class="artifact-badge">${escapeHTML(a.badge)}</span>
          <h4>${escapeHTML(a.title)}</h4>
          <p>${escapeHTML(a.subtitle)}</p>
          <div class="stack-tags">${tags}</div>
          ${linkHtml}
        </article>`;
    }).join("");
  }

  function renderTimeline() {
    const el = document.getElementById("timeline-grid");
    if (!el) return;
    el.innerHTML = DATA.timeline.map(t => `
      <article class="timeline-card glass-surface reveal">
        <div class="timeline-top">
          <span class="timeline-phase">${escapeHTML(t.phase)}</span>
          <span class="timeline-period">${escapeHTML(t.period)}</span>
        </div>
        <h3>${escapeHTML(t.title)}</h3>
        <p>${escapeHTML(t.detail)}</p>
      </article>`).join("");
  }

  function renderCapabilities() {
    const el = document.getElementById("capabilities-grid");
    if (!el) return;
    el.innerHTML = DATA.capabilities.map(d => {
      const rows = d.skills.map(s => {
        const icon = s.logo
          ? `<img src="${escapeHTML(s.logo)}" alt="${escapeHTML(s.name)} icon">`
          : (ICONS[s.icon] || ICONS.layers);
        return `
          <div class="skill-row">
            <div class="skill-row-icon" aria-hidden="true">${icon}</div>
            <div>
              <h4>${escapeHTML(s.name)}</h4>
              <p>${escapeHTML(s.desc)}</p>
            </div>
          </div>`;
      }).join("");
      return `
        <article class="domain-card glass-surface reveal">
          <div class="domain-head">
            <div>
              <span class="domain-code">${escapeHTML(d.code)}</span>
              <h3>${escapeHTML(d.title)}</h3>
            </div>
            <span class="status-badge tone-${escapeHTML(d.accent)}">${d.skills.length} CORE</span>
          </div>
          <p class="domain-summary">${escapeHTML(d.summary)}</p>
          <div class="domain-skills">${rows}</div>
        </article>`;
    }).join("");
  }

  function renderArchLab() {
    const bar = document.getElementById("arch-nodes-bar");
    const detail = document.getElementById("arch-detail");
    if (!bar || !detail) return;

    function selectNode(id) {
      const node = DATA.architectureNodes.find(n => n.id === id) || DATA.architectureNodes[0];
      bar.querySelectorAll(".arch-node-btn").forEach(btn => {
        const active = btn.dataset.nodeId === node.id;
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      detail.innerHTML = `
        <span class="arch-detail-tag" style="color:${escapeHTML(node.color)}">${escapeHTML(node.tag)}</span>
        <h4>${escapeHTML(node.label)}</h4>
        <p>${escapeHTML(node.role)}</p>
        <div class="arch-metrics-row">
          ${node.metrics.map(m => `<span class="arch-metric-chip">${escapeHTML(m)}</span>`).join("")}
        </div>
        <div class="stack-tags" style="margin-top:0.2rem">
          <span class="stack-tag" style="color:var(--text-accent);border-color:var(--border-accent)">Deployed in: ${escapeHTML(node.usedIn.join(" · "))}</span>
        </div>`;
    }

    bar.innerHTML = DATA.architectureNodes.map((n, idx) => `
      <button type="button" role="tab" class="arch-node-btn" data-node-id="${escapeHTML(n.id)}" aria-selected="${idx === 0 ? "true" : "false"}">
        <span class="ndot" style="background:${escapeHTML(n.color)}" aria-hidden="true"></span>
        ${escapeHTML(n.label)}
      </button>`).join("");

    bar.querySelectorAll(".arch-node-btn").forEach(btn => {
      btn.addEventListener("click", () => selectNode(btn.dataset.nodeId));
    });

    selectNode(DATA.architectureNodes[0].id);
  }

  /* ========================================================================
     6. PROJECT FILTER PILLS
     ======================================================================== */
  function initFilters() {
    const pills = document.querySelectorAll("[data-filter]");
    if (!pills.length) return;
    pills.forEach(pill => {
      pill.addEventListener("click", () => {
        const filter = pill.dataset.filter;
        pills.forEach(p => p.setAttribute("aria-pressed", p === pill ? "true" : "false"));
        document.querySelectorAll("[data-project-id]").forEach(card => {
          const cats = (card.dataset.categories || "").split(" ");
          const match = filter === "all" || cats.includes(filter);
          card.classList.toggle("hidden-card", !match);
        });
      });
    });
  }

  /* ========================================================================
     7. HERO DECK TABS & INTERACTIVE TERMINAL
     ======================================================================== */
  function initHeroDeck() {
    const tabs = document.querySelectorAll("[data-deck-tab]");
    const panels = document.querySelectorAll("[data-deck-panel]");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.deckTab;
        tabs.forEach(t => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
        panels.forEach(p => p.classList.toggle("active", p.dataset.deckPanel === target));
        if (target === "terminal") {
          const input = document.getElementById("term-input");
          if (input) setTimeout(() => input.focus(), 60);
        }
      });
    });

    document.querySelectorAll("[data-tele-open]").forEach(btn => {
      btn.addEventListener("click", () => openDossier(btn.dataset.teleOpen, btn));
    });

    // Interactive Terminal Logic
    const out = document.getElementById("term-output");
    const form = document.getElementById("term-form");
    const input = document.getElementById("term-input");
    if (!out || !form || !input) return;

    function appendLine(html) {
      const div = document.createElement("div");
      div.className = "term-line";
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function runCmd(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      appendLine(`<span class="term-prompt">hardik@2050:~$</span> <span class="term-cmd">${escapeHTML(raw.trim())}</span>`);

      switch (cmd) {
        case "help":
          appendLine(`<span class="term-dim">Commands:</span> whoami · projects · stack · contact · theme · card · cmd · clear`);
          break;
        case "whoami":
          appendLine(`<span class="term-highlight">Hardik Sharma</span> — Assistant Developer &amp; Product R&amp;D Lead @ OmmNoMi\nBase: Karsog, Mandi, HP, India (31.38° N, 77.20° E)\nMission: Turning complex backend ops into effortless systems.`);
          break;
        case "projects":
          DATA.projects.forEach(p => {
            appendLine(`  [${escapeHTML(p.index)}] <span class="term-cmd">${escapeHTML(p.title)}</span> — ${escapeHTML(p.status)} (${escapeHTML(p.version)})`);
          });
          appendLine(`<span class="term-dim">Tip: type "open orbit" or click any project card below.</span>`);
          break;
        case "open orbit":
        case "orbit":
          openDossier("orbit-hrms", input);
          appendLine(`<span class="term-prompt">-></span> Launching ORBIT_HRMS blueprint...`);
          break;
        case "open omnitrack":
        case "omnitrack":
          openDossier("omnitrack", input);
          appendLine(`<span class="term-prompt">-></span> Launching OMNITRACK_OS blueprint...`);
          break;
        case "open omniquery":
        case "omniquery":
          openDossier("omniquery", input);
          appendLine(`<span class="term-prompt">-></span> Launching OMNIQUERY_WAL blueprint...`);
          break;
        case "open omnistack":
        case "omnistack":
          openDossier("omnistack", input);
          appendLine(`<span class="term-prompt">-></span> Launching OMNISTACK_CORE blueprint...`);
          break;
        case "stack":
          appendLine(`<span class="term-cmd">Platforms:</span> AppSheet · Frappe v16 · ERPNext\n<span class="term-cmd">Runtime:</span> Vue 3 · Dexie WAL · Redis · MariaDB · Python\n<span class="term-cmd">Cloud:</span> Google Workspace · Apps Script · AI Toolchains`);
          break;
        case "contact":
          copyEmail(DATA.profile.email);
          appendLine(`Email copied: <span class="term-highlight">${escapeHTML(DATA.profile.email)}</span>\nGitHub: github.com/whardiksharma\nLinkedIn: linkedin.com/in/whardiksharma`);
          break;
        case "theme":
          toggleTheme();
          appendLine(`Theme toggled -> <span class="term-highlight">${escapeHTML(document.documentElement.getAttribute("data-theme"))}</span>`);
          break;
        case "card":
          appendLine(`<span class="term-prompt">-></span> Opening Card Studio...`);
          window.location.href = "./card-studio.html";
          break;
        case "cmd":
          openCmdPalette();
          break;
        case "clear":
          out.innerHTML = "";
          break;
        default:
          appendLine(`<span class="term-dim">Unknown command:</span> ${escapeHTML(cmd)}. Try <span class="term-cmd">help</span>.`);
      }
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      runCmd(input.value);
      input.value = "";
    });

    document.querySelectorAll("[data-term-chip]").forEach(chip => {
      chip.addEventListener("click", () => runCmd(chip.dataset.termChip));
    });
  }

  /* ========================================================================
     8. CASE STUDY BLUEPRINT DOSSIER MODAL (WITH DYNAMIC SVG PIPELINE)
     ======================================================================== */
  let lastTriggerEl = null;

  function buildPipelineSvg(pipeline) {
    const stepW = 160;
    const gap = 28;
    const totalW = pipeline.length * stepW + (pipeline.length - 1) * gap + 24;
    const boxes = pipeline.map((n, i) => {
      const x = 12 + i * (stepW + gap);
      const arrow = i < pipeline.length - 1
        ? `<line x1="${x + stepW + 3}" y1="45" x2="${x + stepW + gap - 5}" y2="45" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/><polygon points="${x + stepW + gap - 6},40 ${x + stepW + gap + 1},45 ${x + stepW + gap - 6},50" fill="#38BDF8"/>`
        : "";
      return `
        <g>
          <rect x="${x}" y="12" width="${stepW}" height="66" rx="12" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.42)" stroke-width="1.2"/>
          <text x="${x + 14}" y="31" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" letter-spacing="1">${escapeHTML(n.step)}</text>
          <text x="${x + 14}" y="51" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="13.5" font-weight="700">${escapeHTML(n.label)}</text>
          <text x="${x + 14}" y="67" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9.5">${escapeHTML(n.sub)}</text>
        </g>${arrow}`;
    }).join("");

    return `<svg viewBox="0 0 ${totalW} 90" width="100%" style="min-width:560px;height:auto;color:var(--text-primary)" role="img" aria-label="Architecture data pipeline diagram">${boxes}</svg>`;
  }

  function openDossier(id, triggerEl) {
    const p = DATA.projects.find(x => x.id === id);
    const backdrop = document.getElementById("dossier-modal");
    const content = document.getElementById("dossier-content");
    if (!p || !backdrop || !content) return;

    lastTriggerEl = triggerEl || document.activeElement;
    const toneClass = "tone-" + p.statusTone;

    content.innerHTML = `
      <div class="dossier-head">
        <div>
          <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap">
            <span class="project-code"><img src="${escapeHTML(p.logo)}" alt=""> ${escapeHTML(p.index)} // ${escapeHTML(p.code)} · ${escapeHTML(p.version)}</span>
            <span class="status-badge ${toneClass}">${escapeHTML(p.status)}</span>
          </div>
          <h3 class="dossier-title" id="dossier-title">${escapeHTML(p.title)}</h3>
          <p style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-muted);margin-top:0.25rem">${escapeHTML(p.client)}</p>
        </div>
        <button type="button" class="dossier-close" id="dossier-close-btn" aria-label="Close blueprint modal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <div class="dossier-metrics">
        ${p.metrics.map(m => `<div class="pstat-box"><span class="pk">${escapeHTML(m.label)}</span><span class="pv">${escapeHTML(m.value)}</span></div>`).join("")}
      </div>

      <div class="dossier-section">
        <h4>01 // Executive Overview</h4>
        <p>${escapeHTML(p.summary)}</p>
      </div>

      <div class="dossier-ps-grid">
        <div class="ps-box">
          <h4>Operational Friction</h4>
          <p>${escapeHTML(p.problem)}</p>
        </div>
        <div class="ps-box">
          <h4>Engineered Solution</h4>
          <p>${escapeHTML(p.solution)}</p>
        </div>
      </div>

      <div class="dossier-section">
        <h4>02 // System Pipeline Topology</h4>
        <div class="svg-pipeline-box">${buildPipelineSvg(p.pipeline)}</div>
      </div>

      <div class="dossier-section">
        <h4>03 // Shipped Engineering Highlights</h4>
        <ul class="dossier-list">
          ${p.highlights.map(h => `<li>${ICONS.check}<span>${escapeHTML(h)}</span></li>`).join("")}
        </ul>
      </div>

      <div class="dossier-foot">
        <div class="stack-tags">${p.stack.map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join("")}</div>
        ${p.externalUrl
          ? `<a href="${escapeHTML(p.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHTML(p.externalLabel)} ${ICONS.arrowUpRight}</a>`
          : `<span class="stack-tag" style="padding:0.55rem 0.9rem">${escapeHTML(p.externalLabel)}</span>`}
      </div>`;

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("dossier-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeDossier);
      setTimeout(() => closeBtn.focus(), 50);
    }
  }

  function closeDossier() {
    const backdrop = document.getElementById("dossier-modal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  /* ========================================================================
     9. COMMAND PALETTE (⌘K / CTRL+K)
     ======================================================================== */
  let cmdItems = [];
  let cmdSelectedIdx = 0;
  let lastCmdTrigger = null;

  function buildCmdIndex() {
    const items = [
      { title: "Jump to Identity & Bio", sub: "Biography, Himalayan coords & timeline", cat: "NAV", run: () => scrollToHash("#about") },
      { title: "Jump to Featured Systems", sub: "6 case studies + 4 shipped artifacts", cat: "NAV", run: () => scrollToHash("#projects") },
      { title: "Jump to Capabilities Matrix", sub: "4 domains · 12 engineering skills", cat: "NAV", run: () => scrollToHash("#skills") },
      { title: "Jump to Interactive Lab", sub: "Ecosystem graph & Card Studio preview", cat: "NAV", run: () => scrollToHash("#lab") },
      { title: "Jump to Transmission Gateway", sub: "Direct email, social links & location", cat: "NAV", run: () => scrollToHash("#contact") },
      { title: "Toggle Theme Polarity", sub: "Switch Dark (Orbital) ↔ Light (Helios)", cat: "SYSTEM", run: toggleTheme },
      { title: "Copy Email Address", sub: DATA.profile.email, cat: "ACTION", run: () => copyEmail(DATA.profile.email) },
      { title: "Open Business Card Studio", sub: "./card-studio.html (Live Print Engine)", cat: "TOOL", run: () => { window.location.href = "./card-studio.html"; } },
      { title: "Open LinkedIn Profile", sub: "linkedin.com/in/whardiksharma", cat: "LINK", run: () => window.open(DATA.profile.links.linkedin, "_blank", "noopener") },
      { title: "Open GitHub Profile", sub: "github.com/whardiksharma", cat: "LINK", run: () => window.open(DATA.profile.links.github, "_blank", "noopener") },
      { title: "Open OmmNoMi Associate Portal", sub: "ommnomi.in/associate/whardiksharma", cat: "LINK", run: () => window.open(DATA.profile.links.ommnomi, "_blank", "noopener") }
    ];

    DATA.projects.forEach(p => {
      items.push({
        title: "Inspect " + p.title,
        sub: p.eyebrow + " · " + p.version,
        cat: "BLUEPRINT",
        run: () => openDossier(p.id)
      });
    });

    return items;
  }

  function scrollToHash(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdResults(query) {
    const list = document.getElementById("cmd-results");
    if (!list) return;
    const q = (query || "").trim().toLowerCase();
    const filtered = !q
      ? cmdItems
      : cmdItems.filter(it =>
          it.title.toLowerCase().includes(q) ||
          it.sub.toLowerCase().includes(q) ||
          it.cat.toLowerCase().includes(q)
        );
    cmdSelectedIdx = 0;

    if (!filtered.length) {
      list.innerHTML = `<div style="padding:1.4rem;text-align:center;color:var(--text-muted);font-family:var(--font-mono);font-size:0.8rem">No matching actions for "${escapeHTML(q)}"</div>`;
      list._items = [];
      return;
    }

    list._items = filtered;
    list.innerHTML = filtered.map((it, i) => `
      <button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-cmd-idx="${i}">
        <div>
          <div class="cmd-item-title">${escapeHTML(it.title)}</div>
          <div class="cmd-item-sub">${escapeHTML(it.sub)}</div>
        </div>
        <span class="cmd-item-cat">${escapeHTML(it.cat)}</span>
      </button>`).join("");

    list.querySelectorAll(".cmd-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = filtered[Number(btn.dataset.cmdIdx)];
        closeCmdPalette(false);
        if (item) item.run();
      });
    });
  }

  function openCmdPalette(triggerEl) {
    const backdrop = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-input");
    if (!backdrop || !input) return;
    lastCmdTrigger = triggerEl || document.activeElement;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    input.value = "";
    renderCmdResults("");
    setTimeout(() => input.focus(), 40);
  }

  function closeCmdPalette(returnFocus) {
    const backdrop = document.getElementById("cmd-modal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (returnFocus !== false && lastCmdTrigger && typeof lastCmdTrigger.focus === "function") {
      lastCmdTrigger.focus();
    }
  }

  function initCommandPalette() {
    cmdItems = buildCmdIndex();
    const input = document.getElementById("cmd-input");
    const list = document.getElementById("cmd-results");
    const backdrop = document.getElementById("cmd-modal");
    const dossierBackdrop = document.getElementById("dossier-modal");

    document.querySelectorAll("[data-open-cmd]").forEach(btn => {
      btn.addEventListener("click", () => {
        closeMobileDrawer();
        openCmdPalette(btn);
      });
    });

    if (input) {
      input.addEventListener("input", () => renderCmdResults(input.value));
      input.addEventListener("keydown", e => {
        const items = list && list._items ? list._items : [];
        if (!items.length) return;
        const buttons = list.querySelectorAll(".cmd-item");
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
          buttons.forEach((b, i) => b.classList.toggle("selected", i === cmdSelectedIdx));
          buttons[cmdSelectedIdx]?.scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
          buttons.forEach((b, i) => b.classList.toggle("selected", i === cmdSelectedIdx));
          buttons[cmdSelectedIdx]?.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          const chosen = items[cmdSelectedIdx];
          closeCmdPalette(false);
          if (chosen) chosen.run();
        }
      });
    }

    if (backdrop) backdrop.addEventListener("click", e => { if (e.target === backdrop) closeCmdPalette(); });
    if (dossierBackdrop) dossierBackdrop.addEventListener("click", e => { if (e.target === dossierBackdrop) closeDossier(); });

    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const isOpen = backdrop && backdrop.classList.contains("open");
        if (isOpen) closeCmdPalette();
        else openCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        closeDossier();
        closeMobileDrawer();
      }
    });
  }

  /* ========================================================================
     10. HEADER, MOBILE DRAWER, SCROLL PROGRESS, ACTIVE NAV & COUNTERS
     ======================================================================== */
  function closeMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("menu-toggle");
    if (drawer) drawer.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function initChrome() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
        drawer.classList.toggle("open", !open);
      });
      drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMobileDrawer));
    }

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (y < 280) {
        document.querySelectorAll(".dock-nav a.active").forEach(a => a.classList.remove("active"));
      }
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progress.style.width = pct.toFixed(2) + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active section highlight in dock nav
    const navLinks = document.querySelectorAll(".dock-nav a[href^='#']");
    const sectionIds = Array.from(navLinks).map(a => a.getAttribute("href").slice(1));
    if ("IntersectionObserver" in window && sectionIds.length) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(a => {
              a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 });

      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) obs.observe(el);
      });
    }
  }

  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      reveals.forEach(r => r.classList.add("visible"));
      return;
    }

    const rObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          rObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    reveals.forEach(el => rObs.observe(el));

    // Animated tabular counters
    const counters = document.querySelectorAll("[data-count-to]");
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countTo);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(target * eased);
          el.innerHTML = `${escapeHTML(prefix)}${val}<span class="unit">${escapeHTML(suffix)}</span>`;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cObs.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(el => cObs.observe(el));
  }

  /* ========================================================================
     11. GLASS SPOTLIGHT & 3D TILT PHYSICS
     ======================================================================== */
  function initSpatialPhysics() {
    if (!supportsHover || reducedMotion) return;

    document.addEventListener("pointermove", e => {
      const card = e.target.closest(".glass-surface");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");
      }
    }, { passive: true });

    function attachTilt(el, maxDeg) {
      if (!el) return;
      el.addEventListener("pointermove", e => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `rotateY(${(px * maxDeg).toFixed(2)}deg) rotateX(${(-py * maxDeg).toFixed(2)}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    attachTilt(document.getElementById("holo-deck"), 5.5);
    attachTilt(document.getElementById("biz-card-preview"), 12);
  }

  /* ========================================================================
     12. BOOT SEQUENCE
     ======================================================================== */
  function boot() {
    initTheme();
    renderProjects();
    renderArtifacts();
    renderTimeline();
    renderCapabilities();
    renderArchLab();
    initFilters();
    initHeroDeck();
    initCommandPalette();
    initChrome();
    initClock();
    initOrbitalCanvas();
    initRevealsAndCounters();
    initSpatialPhysics();

    document.querySelectorAll("[data-copy-email]").forEach(btn => {
      btn.addEventListener("click", () => copyEmail(DATA.profile.email));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
