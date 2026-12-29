/* ==========================================================================
   HARDIK SHARMA — EDITORIAL PORTFOLIO RUNTIME
   Calm, fast, zero external dependencies, accessible keyboard interactions.
   ========================================================================== */

(function () {
  "use strict";

  const D = window.SITE_DATA;
  const THEME_KEY = "hs_theme_editorial";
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

  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); toast("Copied " + (label || text)); }
    catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Copied " + (label || text)); } catch (e) { toast(text); }
      document.body.removeChild(ta);
    }
  }

  /* Light (default) / Dark toggle */
  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0F1012" : "#F9F8F6");
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = next === "dark" ? "Light" : "Dark";
      btn.setAttribute("aria-label", next === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  /* Render Case Study Index */
  function renderWork() {
    const list = document.getElementById("work-index");
    if (!list) return;
    list.innerHTML = D.caseStudies.map(c => `
      <button type="button" class="work-row" data-case="${esc(c.id)}" data-cat="${esc(c.category)}">
        <span class="wr-num">${esc(c.num)}</span>
        <span>
          <span class="wr-title">${esc(c.title)}</span>
          <span class="wr-sub">${esc(c.headline)}</span>
        </span>
        <span class="wr-stack">${esc(c.stack)}</span>
        <span class="wr-outcome">${esc(c.outcomeShort)}</span>
        <span class="wr-arrow">Read →</span>
      </button>`).join("");

    list.querySelectorAll(".work-row").forEach(row => {
      row.addEventListener("click", () => openDrawer(row.dataset.case, row));
    });

    const filters = document.querySelectorAll("[data-filter]");
    filters.forEach(btn => btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      list.querySelectorAll(".work-row").forEach(r => {
        r.classList.toggle("hidden-row", f !== "all" && r.dataset.cat !== f);
      });
    }));

    const more = document.getElementById("more-grid");
    if (more) {
      more.innerHTML = D.additionalWork.map(w => `
        <article class="more-item">
          <span>${esc(w.tag)}</span>
          <h3>${esc(w.title)}</h3>
          <p>${esc(w.desc)}</p>
          <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">View repository ↗</a>
        </article>`).join("");
    }
  }

  function renderPractice() {
    const pl = document.getElementById("principles-list");
    if (pl) {
      pl.innerHTML = D.deliveryPrinciples.map(p => `
        <div class="principle-row" style="--pc:${esc(p.accent)}">
          <span class="pr-num">${esc(p.num)}</span>
          <div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></div>
        </div>`).join("");
    }
    const cc = document.getElementById("cap-columns");
    if (cc) {
      cc.innerHTML = D.capabilities.map(g => `
        <div class="cap-col">
          <h3>${esc(g.group)}</h3>
          <ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
        </div>`).join("");
    }
    const pr = document.getElementById("process-row");
    if (pr) {
      pr.innerHTML = D.process.map(s => `
        <div class="proc-step">
          <span>STEP ${esc(s.step)}</span>
          <h4>${esc(s.title)}</h4>
          <p>${esc(s.text)}</p>
        </div>`).join("");
    }
  }

  /* Case Study Monograph Drawer */
  let lastFocused = null;
  function openDrawer(id, trigger) {
    const c = D.caseStudies.find(x => x.id === id);
    const wrap = document.getElementById("drawer-backdrop");
    const box = document.getElementById("drawer-content");
    if (!c || !wrap || !box) return;
    lastFocused = trigger || document.activeElement;

    box.innerHTML = `
      <div class="dr-top">
        <span class="dr-kicker">Case Study ${esc(c.num)} · ${esc(c.categoryLabel)} · ${esc(c.year)}</span>
        <button type="button" class="dr-close" id="dr-close" aria-label="Close case study">Close ✕</button>
      </div>
      <h2 class="dr-title" id="dr-title">${esc(c.title)}</h2>
      <p class="dr-headline">${esc(c.headline)}</p>

      <div class="dr-snapshot">
        <div><span>Client</span><strong>${esc(c.client)}</strong></div>
        <div><span>Status</span><strong>${esc(c.status)}</strong></div>
        ${c.metrics.slice(0, 2).map(m => `<div><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`).join("")}
      </div>

      <div class="dr-sec">
        <h4>01 · The Operational Reality (Before)</h4>
        <p>${esc(c.before)}</p>
      </div>

      <div class="dr-sec">
        <h4>02 · Solution Architecture</h4>
        <p style="margin-bottom:1rem">${esc(c.architecture)}</p>
        <div class="dr-diagram">
          ${c.diagram.map(d => `<div class="dg-cell"><small>${esc(d.tier)}</small><strong>${esc(d.title)}</strong><span>${esc(d.note)}</span></div>`).join("")}
        </div>
      </div>

      <div class="dr-sec">
        <h4>03 · Key Outcomes &amp; Deliverables</h4>
        <ul class="dr-list">${c.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      </div>

      <details class="dr-tech">
        <summary>Technical Note &amp; Safeguards</summary>
        <p>${esc(c.techNote)}</p>
      </details>

      <div class="dr-foot">
        <div>
          ${c.sourceUrl
            ? `<a href="${esc(c.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(c.sourceLabel)} ↗</a>`
            : `<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-3)">${esc(c.sourceLabel)}</span>`}
        </div>
        <a href="#contact" class="btn-primary" id="dr-inquire">Discuss a similar system →</a>
      </div>`;

    wrap.classList.add("open");
    wrap.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    document.getElementById("dr-close").addEventListener("click", closeDrawer);
    document.getElementById("dr-inquire").addEventListener("click", closeDrawer);
    setTimeout(() => document.getElementById("dr-close").focus(), 40);
  }

  function closeDrawer() {
    const wrap = document.getElementById("drawer-backdrop");
    if (!wrap || !wrap.classList.contains("open")) return;
    wrap.classList.remove("open");
    wrap.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  /* Direct Mailto Inquiry Composer */
  function initForm() {
    const form = document.getElementById("inquiry-form");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("inq-name").value.trim();
      const org = document.getElementById("inq-org").value.trim();
      const topic = document.getElementById("inq-topic").value;
      const msg = document.getElementById("inq-msg").value.trim();
      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}${org ? " (" + org + ")" : ""}`);
      const body = encodeURIComponent(`Hi Hardik,\n\n${msg}\n\n— ${name}${org ? "\n" + org : ""}`);
      window.location.href = `mailto:${D.profile.email}?subject=${subject}&body=${body}`;
      toast("Opening your mail app with the inquiry draft...");
    });
  }

  /* Boot */
  function boot() {
    let saved = "light";
    try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch (_) { /* ignore */ }
    setTheme(saved);

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      setTheme(cur === "dark" ? "light" : "dark");
    });

    const mBtn = document.getElementById("menu-btn");
    const mNav = document.getElementById("mobile-menu");
    if (mBtn && mNav) {
      mBtn.addEventListener("click", () => {
        const open = mBtn.getAttribute("aria-expanded") === "true";
        mBtn.setAttribute("aria-expanded", open ? "false" : "true");
        mNav.classList.toggle("open", !open);
      });
      mNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
        mBtn.setAttribute("aria-expanded", "false");
        mNav.classList.remove("open");
      }));
    }

    document.getElementById("drawer-backdrop")?.addEventListener("click", e => {
      if (e.target.id === "drawer-backdrop") closeDrawer();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

    document.querySelectorAll("[data-copy-email]").forEach(b => b.addEventListener("click", () => copy(D.profile.email, D.profile.email)));
    document.querySelectorAll("[data-copy-work]").forEach(b => b.addEventListener("click", () => copy(D.profile.workEmail, D.profile.workEmail)));

    // Active section nav tracking
    const navLinks = document.querySelectorAll(".nav a[href^='#']");
    if ("IntersectionObserver" in window && navLinks.length) {
      const obs = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }), { rootMargin: "-30% 0px -60% 0px" });
      navLinks.forEach(a => { const s = document.getElementById(a.getAttribute("href").slice(1)); if (s) obs.observe(s); });
    }

    renderWork();
    renderPractice();
    initForm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
