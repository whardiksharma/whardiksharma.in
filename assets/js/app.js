/* ==========================================================================
   WHARDIKSHARMA.IN x OMMNOMI AUTOMATION LLP — V2 2050 RUNTIME
   Dark/Light Sync · ROI Calculator · Workflow Diff · Blueprint Modal · vCard
   ========================================================================== */

(function () {
  "use strict";

  const D = window.PORTFOLIO_DATA;
  const THEME_KEY = "hs_theme_2050";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ICONS = {
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    trending: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    film: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34A853" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#EA4335" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrowUR: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* 1. Toast & Clipboard */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied " + (label || text));
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast("Copied " + (label || text)); }
      catch (e) { showToast(text); }
      document.body.removeChild(ta);
    }
  }

  /* 2. Download Hardik Sharma vCard (.vcf) */
  function downloadVCard() {
    const p = D.profile;
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Sharma;Hardik;;;",
      "FN:Hardik Sharma",
      "ORG:" + p.orgLegal,
      "TITLE:" + p.role,
      "EMAIL;TYPE=INTERNET:" + p.email,
      "EMAIL;TYPE=WORK:" + p.workEmail,
      "URL:https://whardiksharma.in",
      "URL:" + p.links.ommnomi,
      "ADR;TYPE=WORK:;;" + p.address + ";Mandi;Himachal Pradesh;175010;India",
      "NOTE:Product R&D Lead at OmmNoMi Automation LLP. Frappe v16, ERPNext, AppSheet & Offline PWAs.",
      "END:VCARD"
    ].join("\r\n");
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Hardik_Sharma_OmmNoMi.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Saved Hardik_Sharma_OmmNoMi.vcf");
  }

  /* 3. Dual-Polarity Theme System (Synced with Card Studio via localStorage!) */
  function setTheme(theme, silent) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#F5F7FB" : "#07090E");
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    document.querySelectorAll("[data-set-theme]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.setTheme === next ? "true" : "false");
    });
    if (!silent) showToast(next === "light" ? "Light Mode — Ceramic Daylight" : "Dark Mode — Obsidian Studio");
  }

  function initTheme() {
    let saved = "dark";
    try { saved = localStorage.getItem(THEME_KEY) || "dark"; } catch (_) { /* ignore */ }
    setTheme(saved, true);
    document.querySelectorAll("[data-set-theme]").forEach(btn => {
      btn.addEventListener("click", () => setTheme(btn.dataset.setTheme, false));
    });
  }

  /* 4. Live IST Clock */
  function initClock() {
    const els = document.querySelectorAll("[data-live-ist]");
    const tick = () => {
      let s = "UTC+05:30 IST";
      try {
        s = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        }).format(new Date()) + " IST";
      } catch (_) { /* ignore */ }
      els.forEach(el => { el.textContent = s; });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* 5. Spatial OmmNoMi Chroma Node Canvas */
  function initCanvas() {
    const c = document.getElementById("spatial-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const palette = ["66,133,244", "52,168,83", "251,188,5", "234,67,53", "103,58,183"];
    let w = 0, h = 0, pts = [], raf = null;
    const ptr = { x: -999, y: -999, on: false };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 22 : w < 1100 ? 38 : 54;
      pts = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.8 + 1,
        col: palette[i % palette.length]
      }));
    }

    function draw() {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, w, h);
      const maxD = w < 640 ? 110 : 145;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reducedMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -8) p.x = w + 8; if (p.x > w + 8) p.x = -8;
          if (p.y < -8) p.y = h + 8; if (p.y > h + 8) p.y = -8;
          if (ptr.on) {
            const dx = ptr.x - p.x, dy = ptr.y - p.y, d = Math.hypot(dx, dy);
            if (d > 28 && d < 170) { p.x += (dx / d) * 0.18; p.y += (dy / d) * 0.18; }
          }
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < maxD) {
            const a = (1 - d / maxD) * (light ? 0.11 : 0.15);
            ctx.strokeStyle = `rgba(${p.col},${a.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${p.col},${light ? 0.36 : 0.5})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    function loop() { draw(); if (!reducedMotion) raf = requestAnimationFrame(loop); }
    resize(); draw();
    if (!reducedMotion) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; }, { passive: true });
      window.addEventListener("pointerleave", () => { ptr.on = false; });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
      });
    }
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); draw(); }, 150); });
  }

  /* 6. Render OmmNoMi Pillars & Suite */
  function renderOmmNoMi() {
    const pEl = document.getElementById("omm-pillars-grid");
    if (pEl) {
      pEl.innerHTML = D.ommPillars.map(p => `
        <article class="pillar-card" style="--pc:${esc(p.color)}">
          <div class="pillar-head">
            <span class="pillar-symbol" aria-hidden="true">${esc(p.symbol)}</span>
            <span class="pillar-trait">${esc(p.trait)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
        </article>`).join("");
    }
    const sEl = document.getElementById("omm-suite-strip");
    if (sEl) {
      sEl.innerHTML = D.ommSuite.map(s => {
        if (s.url) {
          return `<a href="${esc(s.url)}" class="suite-tile">
            <span class="suite-dot" style="background:${esc(s.color)}" aria-hidden="true"></span>
            <strong>${esc(s.name)}</strong>
            <span>${esc(s.tag)}</span>
            <small>${esc(s.desc)}</small>
          </a>`;
        }
        return `<button type="button" class="suite-tile" data-suite-open="${esc(s.projectId)}">
          <span class="suite-dot" style="background:${esc(s.color)}" aria-hidden="true"></span>
          <strong>${esc(s.name)}</strong>
          <span>${esc(s.tag)}</span>
          <small>${esc(s.desc)}</small>
        </button>`;
      }).join("");
      sEl.querySelectorAll("[data-suite-open]").forEach(btn => {
        btn.addEventListener("click", () => openDossier(btn.dataset.suiteOpen, btn));
      });
    }
  }

  /* 7. Workflow Diff Simulator & ROI Calculator */
  function initSimulator() {
    const tabsEl = document.getElementById("sim-tabs");
    const diffEl = document.getElementById("diff-cols");
    const teamSlider = document.getElementById("roi-team");
    const hrsSlider = document.getElementById("roi-hrs");
    const pctSlider = document.getElementById("roi-pct");
    let currentKey = "hr";

    function updateROI() {
      if (!teamSlider || !hrsSlider || !pctSlider) return;
      const team = Number(teamSlider.value);
      const hrs = Number(hrsSlider.value);
      const pct = Number(pctSlider.value);
      document.getElementById("roi-team-val").textContent = team + " people";
      document.getElementById("roi-hrs-val").textContent = hrs + " hrs/wk";
      document.getElementById("roi-pct-val").textContent = pct + "%";

      const annualHrs = Math.round(team * hrs * 50 * (pct / 100));
      const fte = (annualHrs / 2000).toFixed(1);
      const wkHrs = Math.round(team * hrs * (pct / 100));
      const rec = D.projects.find(p => p.id === D.workflowComparison[currentKey].recProject);

      document.getElementById("roi-out-year").textContent = annualHrs.toLocaleString("en-IN") + " hrs";
      document.getElementById("roi-out-fte").textContent = fte + " FTE";
      document.getElementById("roi-out-week").textContent = wkHrs.toLocaleString("en-IN") + " hrs";
      document.getElementById("roi-out-rec").textContent = rec ? rec.title : "OmniStack";
      const recBtn = document.getElementById("roi-rec-btn");
      if (recBtn && rec) recBtn.onclick = () => openDossier(rec.id, recBtn);
    }

    function renderDiff(key) {
      currentKey = key;
      const wf = D.workflowComparison[key];
      if (!wf || !diffEl) return;
      if (tabsEl) {
        tabsEl.querySelectorAll(".sim-tab").forEach(b => b.setAttribute("aria-selected", b.dataset.sim === key ? "true" : "false"));
      }
      diffEl.innerHTML = `
        <div class="diff-box is-manual">
          <h4>${esc(wf.manual.title)}</h4>
          <ul class="diff-list">${wf.manual.steps.map(st => `<li>${ICONS.x}<span>${esc(st)}</span></li>`).join("")}</ul>
          <div class="diff-stats">
            <div><span>Latency</span><strong>${esc(wf.manual.stats.latency)}</strong></div>
            <div><span>Touchpoints</span><strong>${esc(wf.manual.stats.touches)}</strong></div>
            <div><span>Risk</span><strong>${esc(wf.manual.stats.risk)}</strong></div>
          </div>
        </div>
        <div class="diff-box is-auto">
          <h4>${esc(wf.auto.title)}</h4>
          <ul class="diff-list">${wf.auto.steps.map(st => `<li>${ICONS.check}<span>${esc(st)}</span></li>`).join("")}</ul>
          <div class="diff-stats">
            <div><span>Latency</span><strong>${esc(wf.auto.stats.latency)}</strong></div>
            <div><span>Touchpoints</span><strong>${esc(wf.auto.stats.touches)}</strong></div>
            <div><span>Risk</span><strong>${esc(wf.auto.stats.risk)}</strong></div>
          </div>
        </div>`;
      if (pctSlider) pctSlider.value = wf.defaultPct;
      updateROI();
    }

    if (tabsEl) {
      tabsEl.innerHTML = Object.entries(D.workflowComparison).map(([k, v], i) =>
        `<button type="button" role="tab" class="sim-tab" data-sim="${k}" aria-selected="${i === 0 ? "true" : "false"}">${esc(v.label)}</button>`
      ).join("");
      tabsEl.querySelectorAll(".sim-tab").forEach(btn => btn.addEventListener("click", () => renderDiff(btn.dataset.sim)));
    }
    [teamSlider, hrsSlider, pctSlider].forEach(sl => { if (sl) sl.addEventListener("input", updateROI); });
    renderDiff("hr");
  }

  /* 8. Render Featured Systems, Archive, Timeline & Capabilities */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.innerHTML = D.projects.map(p => {
      const mHtml = p.metrics.map(m => `<div class="pstat"><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`).join("");
      const tags = p.stack.slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join("");
      const cats = p.categories.join(" ");
      if (p.featured) {
        const pipe = p.pipeline.map(n => `<div class="p-pipe"><small>${esc(n.step)}</small><strong>${esc(n.label)}</strong><span>${esc(n.sub)}</span></div>`).join("");
        return `
          <button type="button" class="project-card bento-card featured" style="--p-accent:${esc(p.statusColor)}" data-project-id="${esc(p.id)}" data-categories="${esc(cats)}">
            <div style="display:flex;flex-direction:column;gap:0.8rem">
              <div class="p-top">
                <span class="p-code"><img src="${esc(p.logo)}" alt="${esc(p.logoAlt)} logo">${esc(p.index)} // ${esc(p.code)} · ${esc(p.version)}</span>
                <span class="status-chip">${esc(p.status)}</span>
              </div>
              <span class="p-eyebrow">${esc(p.eyebrow)}</span>
              <h3>${esc(p.title)}</h3>
              <p class="p-desc">${esc(p.summary)}</p>
              <div class="tag-row">${tags}</div>
              <div class="p-cta"><span>OPEN SYSTEM BLUEPRINT</span>${ICONS.arrowUR}</div>
            </div>
            <div class="p-schematic">
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:var(--ink-3);border-bottom:1px solid var(--line);padding-bottom:0.55rem">
                <span>PIPELINE // ${esc(p.code)}</span><span>${esc(p.client)}</span>
              </div>
              <div class="p-pipe-grid">${pipe}</div>
              <div class="p-metrics">${mHtml}</div>
            </div>
          </button>`;
      }
      return `
        <button type="button" class="project-card bento-card" style="--p-accent:${esc(p.statusColor)}" data-project-id="${esc(p.id)}" data-categories="${esc(cats)}">
          <div class="p-top">
            <span class="p-code"><img src="${esc(p.logo)}" alt="${esc(p.logoAlt)} logo">${esc(p.index)} // ${esc(p.code)} · ${esc(p.version)}</span>
            <span class="status-chip">${esc(p.status)}</span>
          </div>
          <span class="p-eyebrow">${esc(p.eyebrow)}</span>
          <h3>${esc(p.title)}</h3>
          <p class="p-desc">${esc(p.tagline)}</p>
          <div class="p-metrics">${mHtml}</div>
          <div class="tag-row">${tags}</div>
          <div class="p-cta"><span>INSPECT ARCHITECTURE</span>${ICONS.arrowUR}</div>
        </button>`;
    }).join("");
    grid.querySelectorAll("[data-project-id]").forEach(btn => btn.addEventListener("click", () => openDossier(btn.dataset.projectId, btn)));

    // Filters & Grid/List toggle
    const pills = document.querySelectorAll("[data-filter]");
    pills.forEach(pill => pill.addEventListener("click", () => {
      const f = pill.dataset.filter;
      pills.forEach(p => p.setAttribute("aria-pressed", p === pill ? "true" : "false"));
      grid.querySelectorAll("[data-project-id]").forEach(c => {
        c.classList.toggle("hidden-card", f !== "all" && !c.dataset.categories.split(" ").includes(f));
      });
    }));

    document.querySelectorAll("[data-view-mode]").forEach(btn => btn.addEventListener("click", () => {
      const isList = btn.dataset.viewMode === "list";
      grid.classList.toggle("list-mode", isList);
      document.querySelectorAll("[data-view-mode]").forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    }));
  }

  function renderRest() {
    const aEl = document.getElementById("artifacts-grid");
    if (aEl) {
      aEl.innerHTML = D.artifacts.map(a => `
        <article class="artifact-card bento-card" style="--a-c:${esc(a.color)}">
          <span class="p-eyebrow" style="color:${esc(a.color)}">${esc(a.badge)}</span>
          <h4>${esc(a.title)}</h4>
          <p>${esc(a.subtitle)}</p>
          <div class="tag-row">${a.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <a href="${esc(a.url)}" ${a.internal ? "" : 'target="_blank" rel="noopener noreferrer"'} class="artifact-link">${a.internal ? "Launch Tool" : "View Repository"} ${ICONS.arrowUR}</a>
        </article>`).join("");
    }

    const tlEl = document.getElementById("timeline-grid");
    if (tlEl) {
      tlEl.innerHTML = D.timeline.map(t => `
        <article class="tl-card bento-card reveal" style="--tc:${esc(t.color)}">
          <div class="tl-meta"><span>PHASE ${esc(t.phase)}</span><span>${esc(t.period)}</span></div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.detail)}</p>
        </article>`).join("");
    }

    const capEl = document.getElementById("cap-grid");
    if (capEl) {
      capEl.innerHTML = D.capabilities.map(d => `
        <article class="domain-card bento-card reveal" style="--dc:${esc(d.color)}">
          <div>
            <span class="domain-code" style="color:${esc(d.color)}">${esc(d.code)}</span>
            <h3>${esc(d.title)}</h3>
            <p style="font-size:0.88rem;color:var(--ink-3);margin-top:0.2rem">${esc(d.summary)}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.55rem">
            ${d.skills.map(s => `
              <div class="skill-row">
                <div class="skill-ico" aria-hidden="true">${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}">` : (ICONS[s.icon] || ICONS.layers)}</div>
                <div><h4>${esc(s.name)}</h4><p>${esc(s.desc)}</p></div>
              </div>`).join("")}
          </div>
        </article>`).join("");
    }
  }

  /* 9. Mini Card Studio 3D Flip */
  function initMiniCard() {
    const card = document.getElementById("mini-flip-card");
    const btn = document.getElementById("mini-flip-btn");
    if (!card) return;
    const flip = () => card.classList.toggle("flipped");
    card.addEventListener("click", flip);
    if (btn) btn.addEventListener("click", flip);
  }

  /* 10. Interactive Terminal Shell */
  function initShell() {
    const out = document.getElementById("shell-out");
    const form = document.getElementById("shell-form");
    const inp = document.getElementById("shell-input");
    if (!out || !form || !inp) return;

    const print = html => {
      const d = document.createElement("div");
      d.style.whiteSpace = "pre-wrap";
      d.innerHTML = html;
      out.appendChild(d);
      out.scrollTop = out.scrollHeight;
    };

    function exec(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      print(`<span style="color:#34A853">hardik@ommnomi:~$</span> <span style="color:#6EA8FE">${esc(raw.trim())}</span>`);
      switch (cmd) {
        case "help": print("whoami · ommnomi · projects · dark · light · card · vcard · email · clear"); break;
        case "whoami": print("Hardik Sharma — Assistant Developer & Product R&D Lead @ OmmNoMi Automation LLP\nKarsog, Mandi, HP, India (31.38° N, 77.20° E)"); break;
        case "ommnomi": print("OmmNoMi Automation LLP — \"Be the boss of the robots, or be replaced by them.\"\nPortal: https://ommnomi.in | Leads: Nomeshwer Sharma & Hardik Sharma"); break;
        case "projects": D.projects.forEach(p => print(` [${esc(p.index)}] <span style="color:#6EA8FE">${esc(p.title)}</span> (${esc(p.version)}) — ${esc(p.status)}`)); break;
        case "dark": setTheme("dark"); print("Switched to Dark Mode (Obsidian Studio)."); break;
        case "light": setTheme("light"); print("Switched to Light Mode (Ceramic Daylight)."); break;
        case "card": window.location.href = "./card-studio.html"; break;
        case "vcard": downloadVCard(); print("Downloaded Hardik_Sharma_OmmNoMi.vcf"); break;
        case "email": copyText(D.profile.email, D.profile.email); print("Email copied: " + esc(D.profile.email)); break;
        case "clear": out.innerHTML = ""; break;
        default: print(`Unknown command: ${esc(cmd)}. Type <span style="color:#FBBC05">help</span>.`);
      }
    }
    form.addEventListener("submit", e => { e.preventDefault(); exec(inp.value); inp.value = ""; });
    document.querySelectorAll("[data-shell-chip]").forEach(b => b.addEventListener("click", () => exec(b.dataset.shellChip)));
  }

  /* 11. Blueprint Dossier Modal */
  let lastTrigger = null;
  function pipelineSvg(pipe) {
    const w = 160, g = 28, tw = pipe.length * w + (pipe.length - 1) * g + 24;
    const body = pipe.map((n, i) => {
      const x = 12 + i * (w + g);
      const arr = i < pipe.length - 1
        ? `<line x1="${x + w + 3}" y1="45" x2="${x + w + g - 5}" y2="45" stroke="#4285F4" stroke-width="2" stroke-dasharray="4 3"/><polygon points="${x + w + g - 6},40 ${x + w + g + 1},45 ${x + w + g - 6},50" fill="#4285F4"/>` : "";
      return `<rect x="${x}" y="12" width="${w}" height="66" rx="12" fill="rgba(66,133,244,0.09)" stroke="rgba(66,133,244,0.45)" stroke-width="1.2"/>
        <text x="${x + 14}" y="31" fill="#6EA8FE" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700">${esc(n.step)}</text>
        <text x="${x + 14}" y="51" fill="currentColor" font-family="Space Grotesk,sans-serif" font-size="13.5" font-weight="700">${esc(n.label)}</text>
        <text x="${x + 14}" y="67" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="9.5">${esc(n.sub)}</text>${arr}`;
    }).join("");
    return `<svg viewBox="0 0 ${tw} 90" width="100%" style="min-width:560px;height:auto;color:var(--ink)" role="img" aria-label="Architecture pipeline">${body}</svg>`;
  }

  function openDossier(id, trigger) {
    const p = D.projects.find(x => x.id === id);
    const modal = document.getElementById("dossier-modal");
    const box = document.getElementById("dossier-content");
    if (!p || !modal || !box) return;
    lastTrigger = trigger || document.activeElement;
    box.innerHTML = `
      <div class="dossier-head">
        <div>
          <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap">
            <span class="p-code"><img src="${esc(p.logo)}" alt="">${esc(p.index)} // ${esc(p.code)} · ${esc(p.version)}</span>
            <span class="status-chip" style="border-color:${esc(p.statusColor)}">${esc(p.status)}</span>
          </div>
          <h3 id="dossier-title" style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2.1rem);margin-top:0.35rem">${esc(p.title)}</h3>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-3)">${esc(p.client)}</p>
        </div>
        <button type="button" class="dossier-close" id="dossier-close" aria-label="Close blueprint">${ICONS.x}</button>
      </div>
      <div class="dossier-metrics">${p.metrics.map(m => `<div class="pstat"><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`).join("")}</div>
      <div class="d-sec"><h4>01 // Executive Overview</h4><p>${esc(p.summary)}</p></div>
      <div class="dossier-ps">
        <div class="ps-box"><h4>Operational Friction</h4><p>${esc(p.problem)}</p></div>
        <div class="ps-box"><h4>Engineered Solution</h4><p>${esc(p.solution)}</p></div>
      </div>
      <div class="d-sec"><h4>02 // System Pipeline Topology</h4><div class="svg-pipe-wrap">${pipelineSvg(p.pipeline)}</div></div>
      <div class="d-sec"><h4>03 // Shipped Highlights</h4><ul class="d-list">${p.highlights.map(h => `<li>${ICONS.check}<span>${esc(h)}</span></li>`).join("")}</ul></div>
      <div class="d-foot">
        <div class="tag-row">${p.stack.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-sm" id="dossier-copy">Copy Summary</button>
          ${p.externalUrl ? `<a href="${esc(p.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${esc(p.externalLabel)} ${ICONS.arrowUR}</a>` : `<span class="tag" style="padding:0.5rem 0.85rem">${esc(p.externalLabel)}</span>`}
        </div>
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("dossier-close").addEventListener("click", closeDossier);
    document.getElementById("dossier-copy").addEventListener("click", () => copyText(`${p.title} (${p.version}) — ${p.tagline} | Built by Hardik Sharma / OmmNoMi Automation LLP`, p.title + " summary"));
    setTimeout(() => document.getElementById("dossier-close").focus(), 40);
  }

  function closeDossier() {
    const modal = document.getElementById("dossier-modal");
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  /* 12. Command Palette (⌘K) */
  let cmdList = [], cmdIdx = 0, lastCmdBtn = null;
  function initCmd() {
    cmdList = [
      { t: "OmmNoMi Automation LLP Showcase", s: "4 pillars, suite & leadership", c: "ORG", r: () => document.querySelector("#ommnomi").scrollIntoView({ behavior: "smooth" }) },
      { t: "Workflow Simulator & ROI Calculator", s: "Legacy vs OmmNoMi + live savings", c: "TOOL", r: () => document.querySelector("#simulator").scrollIntoView({ behavior: "smooth" }) },
      { t: "Featured Systems", s: "6 architectures + filter & grid/list", c: "WORK", r: () => document.querySelector("#projects").scrollIntoView({ behavior: "smooth" }) },
      { t: "Open Business Card Studio Pro", s: "12 themes, official logo, Epson duplex", c: "STUDIO", r: () => { window.location.href = "./card-studio.html"; } },
      { t: "Identity, Capabilities & Shell", s: "Biography, timeline & 12 skills", c: "ABOUT", r: () => document.querySelector("#about").scrollIntoView({ behavior: "smooth" }) },
      { t: "Switch to Dark Mode (Obsidian)", s: "Synced with Card Studio", c: "THEME", r: () => setTheme("dark") },
      { t: "Switch to Light Mode (Ceramic)", s: "Synced with Card Studio", c: "THEME", r: () => setTheme("light") },
      { t: "Save Hardik Sharma vCard (.vcf)", s: "Instant phone contact file", c: "ACTION", r: downloadVCard },
      { t: "Copy Email (me@whardiksharma.in)", s: "Copy to clipboard", c: "ACTION", r: () => copyText(D.profile.email, D.profile.email) },
      { t: "Visit ommnomi.in", s: "Official OmmNoMi portal", c: "LINK", r: () => window.open("https://ommnomi.in", "_blank", "noopener") },
      ...D.projects.map(p => ({ t: "Inspect " + p.title, s: p.eyebrow + " · " + p.version, c: "BLUEPRINT", r: () => openDossier(p.id) }))
    ];

    const modal = document.getElementById("cmd-modal");
    const inp = document.getElementById("cmd-input");
    const res = document.getElementById("cmd-results");

    function render(q) {
      const s = (q || "").trim().toLowerCase();
      const hits = !s ? cmdList : cmdList.filter(i => (i.t + " " + i.s + " " + i.c).toLowerCase().includes(s));
      cmdIdx = 0;
      res._hits = hits;
      res.innerHTML = hits.length
        ? hits.map((h, i) => `<button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-ci="${i}"><div><strong>${esc(h.t)}</strong><small>${esc(h.s)}</small></div><span class="cmd-cat">${esc(h.c)}</span></button>`).join("")
        : `<div style="padding:1.2rem;text-align:center;font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-3)">No matches</div>`;
      res.querySelectorAll(".cmd-item").forEach(b => b.addEventListener("click", () => {
        const it = hits[Number(b.dataset.ci)]; closeCmd(false); if (it) it.r();
      }));
    }

    function openCmd(btn) {
      lastCmdBtn = btn || document.activeElement;
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      inp.value = ""; render(""); setTimeout(() => inp.focus(), 30);
    }
    function closeCmd(rf) {
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (rf !== false && lastCmdBtn && lastCmdBtn.focus) lastCmdBtn.focus();
    }

    document.querySelectorAll("[data-open-cmd]").forEach(b => b.addEventListener("click", () => { closeDrawer(); openCmd(b); }));
    inp.addEventListener("input", () => render(inp.value));
    inp.addEventListener("keydown", e => {
      const hits = res._hits || [];
      if (!hits.length) return;
      const btns = res.querySelectorAll(".cmd-item");
      if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = (cmdIdx + 1) % hits.length; btns.forEach((b, i) => b.classList.toggle("selected", i === cmdIdx)); btns[cmdIdx]?.scrollIntoView({ block: "nearest" }); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = (cmdIdx - 1 + hits.length) % hits.length; btns.forEach((b, i) => b.classList.toggle("selected", i === cmdIdx)); btns[cmdIdx]?.scrollIntoView({ block: "nearest" }); }
      else if (e.key === "Enter") { e.preventDefault(); const it = hits[cmdIdx]; closeCmd(false); if (it) it.r(); }
    });
    modal.addEventListener("click", e => { if (e.target === modal) closeCmd(); });
    document.getElementById("dossier-modal").addEventListener("click", e => { if (e.target.id === "dossier-modal") closeDossier(); });
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); modal.classList.contains("open") ? closeCmd() : openCmd();
      } else if (e.key === "Escape") { closeCmd(); closeDossier(); closeDrawer(); }
    });
  }

  /* 13. Chrome, Active Nav, Reveals & Spotlight */
  function closeDrawer() {
    document.getElementById("mobile-drawer")?.classList.remove("open");
    document.getElementById("menu-toggle")?.setAttribute("aria-expanded", "false");
  }

  function initChrome() {
    const hdr = document.getElementById("site-header");
    const prog = document.getElementById("scroll-progress");
    const tog = document.getElementById("menu-toggle");
    const drw = document.getElementById("mobile-drawer");
    if (tog && drw) {
      tog.addEventListener("click", () => {
        const open = tog.getAttribute("aria-expanded") === "true";
        tog.setAttribute("aria-expanded", open ? "false" : "true");
        drw.classList.toggle("open", !open);
      });
      drw.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));
    }

    const onScroll = () => {
      const y = window.scrollY;
      hdr?.classList.toggle("scrolled", y > 24);
      if (y < 240) document.querySelectorAll(".dock-nav a.active").forEach(a => a.classList.remove("active"));
      if (prog) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0).toFixed(2) + "%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = document.querySelectorAll(".dock-nav a[href^='#']");
    if ("IntersectionObserver" in window && links.length) {
      const obs = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }), { rootMargin: "-32% 0px -56% 0px", threshold: 0.01 });
      links.forEach(a => { const s = document.getElementById(a.getAttribute("href").slice(1)); if (s) obs.observe(s); });
    }

    const rev = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) rev.forEach(r => r.classList.add("visible"));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); ro.unobserve(e.target); }
      }), { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
      rev.forEach(el => ro.observe(el));
    }

    if (finePointer && !reducedMotion) {
      document.addEventListener("pointermove", e => {
        const c = e.target.closest(".bento-card");
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      }, { passive: true });
    }
  }

  function boot() {
    initTheme();
    renderOmmNoMi();
    initSimulator();
    renderProjects();
    renderRest();
    initMiniCard();
    initShell();
    initCmd();
    initClock();
    initCanvas();
    initChrome();

    document.querySelectorAll("[data-copy-email]").forEach(b => b.addEventListener("click", () => copyText(D.profile.email, D.profile.email)));
    document.querySelectorAll("[data-download-vcard]").forEach(b => b.addEventListener("click", downloadVCard));
    document.querySelectorAll("[data-open-terminal]").forEach(b => b.addEventListener("click", () => {
      document.querySelector("#shell-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => document.getElementById("shell-input")?.focus(), 420);
    }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
