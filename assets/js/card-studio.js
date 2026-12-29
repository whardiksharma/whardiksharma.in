/* ==========================================================================
   OMMNOMI CARD STUDIO PRO V2 — ENGINE & EPSON L3251 DUPLEX PRINT SYSTEM
   Official OmmNoMi Logo · Dark/Light Sync · vCard QR · 300 DPI PNG Export
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "hs_theme_2050";
  const SAVE_KEY = "ommnomi_card_studio_v2";
  const CALIB_KEY = "ommnomi_epson_calib";

  const LOGO_PRESETS = {
    official: "./assets/ommnomi_logo.png",
    lockup: "./assets/ommnomi_official_lockup.png",
    hardik: "./assets/horizontal"
  };

  const PROFILES = {
    hardik: {
      name: "Hardik Sharma",
      badge: "R&D LEAD",
      role: "Assistant Developer & Product R&D Lead",
      subskills: "Frappe v16 · AppSheet · Offline PWAs · AI R&D",
      tags: "Frappe v16, AppSheet, Workspace, AI Toolchains",
      email: "hardik@ommnomi.in",
      phone: "whardiksharma.in",
      website: "ommnomi.in",
      qrMode: "url",
      qrLink: "https://whardiksharma.in",
      headline: "Get back control in your business.",
      slogan: "Engineering self-sustaining, intelligent operational ecosystems.",
      address: "1/1 Vill. Kalouta, PO Mahunag, Teh. Karsog, Distt. Mandi, HP 175010",
      global: "Karsog, HP · India · Global",
      photoUrl: "./assets/whardiksharma.png",
      logoKey: "official"
    },
    nomeshwer: {
      name: "Nomeshwer Sharma",
      badge: "FOUNDER",
      role: "Founder & Automation Architect",
      subskills: "Frappe & ERPNext · AppSheet · Rational Workflows",
      tags: "ERPNext, Workspace, Strategy, Automation",
      email: "nomeshwer@ommnomi.in",
      phone: "ommnomi.in/associate/nomeshwer",
      website: "ommnomi.in",
      qrMode: "url",
      qrLink: "https://ommnomi.in/associate/nomeshwer",
      headline: "Get back control in your business.",
      slogan: "Be the boss of the robots, or be replaced by them.",
      address: "1/1 Vill. Kalouta, PO Mahunag, Teh. Karsog, Distt. Mandi, HP 175010",
      global: "India · GCC · Global",
      photoUrl: "./assets/ommnomi_icon.jpg",
      logoKey: "official"
    },
    blank: {
      name: "Your Full Name",
      badge: "ASSOCIATE",
      role: "Your Role / Title",
      subskills: "Core Skill 1 · Core Skill 2 · Core Skill 3",
      tags: "Strategy, Systems, Cloud, Design",
      email: "you@company.com",
      phone: "+91 —",
      website: "company.com",
      qrMode: "vcard",
      qrLink: "https://ommnomi.in",
      headline: "Your bold brand statement.",
      slogan: "Short mission or value proposition line.",
      address: "Office Address, City, State, Country",
      global: "Global Operations",
      photoUrl: "./assets/ommnomi_icon.jpg",
      logoKey: "official"
    }
  };

  const DARK_TEMPLATES = new Set(["style-tpl-11", "style-tpl-12"]);

  const state = Object.assign({}, PROFILES.hardik, {
    currentTheme: "style-tpl-12",
    frontLogoCustom: null,
    backLogoCustom: null
  });

  const printState = {
    flipMode: "inverted",
    pageMode: "both",
    gridMode: "zero-gap", // "zero-gap" (8) | "spaced" (8 spaced) | "10cards" (10)
    cutLineMode: "hairline",
    calibX: 0.0,
    calibY: 0.0
  };

  const $ = id => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* 1. Theme Sync */
  function setTheme(theme, silent) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    document.querySelectorAll("[data-set-theme]").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.setTheme === next ? "true" : "false");
    });
    if (!silent) showToast(next === "light" ? "Light Studio enabled" : "Dark Studio enabled");
  }

  /* 2. Tabs */
  function initTabs() {
    document.querySelectorAll("[data-stab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.stab;
        document.querySelectorAll("[data-stab]").forEach(b => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
        document.querySelectorAll("[data-spanel]").forEach(p => p.classList.toggle("active", p.dataset.spanel === target));
      });
    });
  }

  /* 3. Flip Controls */
  function flipTo(back) {
    const card = $("main-card-element");
    card.classList.toggle("is-flipped", back);
    $("btn-tab-front").classList.toggle("active", !back);
    $("btn-tab-back").classList.toggle("active", back);
  }
  function toggleFlip() {
    flipTo(!$("main-card-element").classList.contains("is-flipped"));
  }

  /* 4. Apply Template */
  function applyTemplate(tplClass, btn) {
    state.currentTheme = tplClass;
    const card = $("main-card-element");
    const isFlipped = card.classList.contains("is-flipped");
    const isDark = DARK_TEMPLATES.has(tplClass);
    card.className = `card-flipper ${tplClass}${isDark ? " is-dark-card" : ""}${isFlipped ? " is-flipped" : ""}`;
    document.querySelectorAll(".tpl-btn").forEach(b => b.classList.toggle("active", b === btn || b.dataset.tpl === tplClass));
    persistDesign();
    if ($("print-sheet-modal").classList.contains("is-visible")) populateA4Grids();
  }

  /* 5. Load Profile Preset */
  function applyProfile(key) {
    const p = PROFILES[key];
    if (!p) return;
    Object.assign(state, p);
    state.frontLogoCustom = null;
    state.backLogoCustom = null;
    syncInputsFromState();
    document.querySelectorAll(".preset-btn").forEach(b => b.classList.toggle("active", b.dataset.preset === key));
    renderCard();
    persistDesign();
    showToast("Loaded " + p.name + " preset");
  }

  function syncInputsFromState() {
    $("inp-name").value = state.name;
    $("inp-badge").value = state.badge;
    $("inp-role").value = state.role;
    $("inp-subskills").value = state.subskills;
    $("inp-tags").value = state.tags;
    $("inp-email").value = state.email;
    $("inp-phone").value = state.phone;
    $("inp-website").value = state.website;
    $("inp-qr-mode").value = state.qrMode || "url";
    $("inp-qr-link").value = state.qrLink;
    $("inp-headline").value = state.headline;
    $("inp-slogan").value = state.slogan;
    $("inp-address").value = state.address;
    $("inp-global").value = state.global;
    $("thumb-photo").src = state.photoUrl;
    $("card-photo-img").src = state.photoUrl;
    document.querySelectorAll("[data-logo-preset]").forEach(c => c.classList.toggle("active", c.dataset.logoPreset === state.logoKey));
  }

  /* 6. Build QR Payload (URL or Offline vCard!) */
  function getQrPayload() {
    if (state.qrMode === "vcard") {
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "FN:" + state.name,
        "ORG:OmmNoMi Automation LLP",
        "TITLE:" + state.role,
        "EMAIL:" + state.email,
        "URL:" + (state.qrLink || "https://" + state.website),
        "END:VCARD"
      ].join("\n");
    }
    let u = (state.qrLink || "").trim();
    if (!u) u = "https://whardiksharma.in";
    else if (!/^https?:\/\//i.test(u)) u = "https://" + u;
    return u;
  }

  function buildQRCode() {
    const el = $("qrcode-target");
    if (!el) return;
    el.innerHTML = "";
    const payload = getQrPayload();

    // Prefer local QRCodeJS so it works 100% offline with zero broken CORS during PNG export!
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(el, {
          text: payload,
          width: 120,
          height: 120,
          colorDark: "#000000",
          colorLight: "#FFFFFF",
          correctLevel: window.QRCode.CorrectLevel.M
        });
        const cv = el.querySelector("canvas");
        if (cv) {
          const img = document.createElement("img");
          img.src = cv.toDataURL("image/png");
          img.alt = state.qrMode === "vcard" ? "vCard Contact QR" : "Website QR";
          el.innerHTML = "";
          el.appendChild(img);
          return;
        }
      } catch (_) { /* fall through */ }
    }

    const fallback = document.createElement("img");
    fallback.alt = "QR Code";
    fallback.crossOrigin = "anonymous";
    fallback.src = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=1&data=" + encodeURIComponent(payload);
    el.appendChild(fallback);
  }

  /* 7. Render Card Live */
  function renderCard() {
    state.name = $("inp-name").value;
    state.badge = $("inp-badge").value;
    state.role = $("inp-role").value;
    state.subskills = $("inp-subskills").value;
    state.tags = $("inp-tags").value;
    state.email = $("inp-email").value;
    state.phone = $("inp-phone").value;
    state.website = $("inp-website").value;
    state.qrMode = $("inp-qr-mode").value;
    state.qrLink = $("inp-qr-link").value;
    state.headline = $("inp-headline").value;
    state.slogan = $("inp-slogan").value;
    state.address = $("inp-address").value;
    state.global = $("inp-global").value;

    $("card-name-text").textContent = state.name || "Your Name";
    $("card-founder-pill").textContent = state.badge || "TEAM";
    $("card-role-text").textContent = state.role || "";
    $("card-subskills-text").textContent = state.subskills || "";
    $("card-email-text").textContent = state.email || "";
    $("card-phone-text").textContent = state.phone || "";
    $("card-headline-text").textContent = state.headline || "";
    $("card-slogan-text").textContent = state.slogan || "";
    $("card-address-text").textContent = state.address || "";
    $("card-site-text").textContent = state.website || "";
    $("card-global-text").textContent = state.global || "";

    const tagContainer = $("card-tags-container");
    tagContainer.innerHTML = "";
    (state.tags || "").split(",").map(s => s.trim()).filter(Boolean).slice(0, 5).forEach(tag => {
      const span = document.createElement("span");
      span.className = "tech-tag-pill";
      span.textContent = tag;
      tagContainer.appendChild(span);
    });

    const frontLogo = state.frontLogoCustom || LOGO_PRESETS[state.logoKey] || LOGO_PRESETS.official;
    const backLogo = state.backLogoCustom || LOGO_PRESETS[state.logoKey] || LOGO_PRESETS.official;
    $("front-logo-img").src = frontLogo;
    $("back-logo-img").src = backLogo;

    buildQRCode();
    persistDesign();
  }

  /* 8. Alignment Sliders */
  const SLIDERS = [
    ["slider-back-logo-size", "val-back-logo-size", "--back-logo-h", "px", 40],
    ["slider-back-logo-w", "val-back-logo-w", "--back-logo-w", "px", 380],
    ["slider-back-logo-y", "val-back-logo-y", "--back-logo-y", "px", 0],
    ["slider-back-logo-x", "val-back-logo-x", "--back-logo-x", "px", 0],
    ["slider-back-gap", "val-back-gap", "--back-gap", "px", 10],
    ["slider-back-text-y", "val-back-text-y", "--back-text-y", "px", 0],
    ["slider-back-font-size", "val-back-font-size", "--back-font-size", "rem100", 106],
    ["slider-back-address-y", "val-back-address-y", "--back-address-y", "px", 0],
    ["slider-back-address-x", "val-back-address-x", "--back-address-x", "px", 0],
    ["slider-back-address-size", "val-back-address-size", "--back-address-size", "rem100", 56],
    ["slider-back-line-y", "val-back-line-y", "--back-line-y", "px", 0],
    ["slider-back-line-opacity", "val-back-line-opacity", "--back-line-opacity", "pct", 22],
    ["slider-back-footer-y", "val-back-footer-y", "--back-footer-y", "px", 0],
    ["slider-photo-size", "val-photo-size", "--front-photo-scale", "pct", 100],
    ["slider-photo-x", "val-photo-x", "--front-photo-x", "px", 0],
    ["slider-photo-y", "val-photo-y", "--front-photo-y", "px", 0],
    ["slider-front-logo-size", "val-front-logo-size", "--front-logo-h", "px", 22],
    ["slider-front-logo-w", "val-front-logo-w", "--front-logo-w", "px", 220],
    ["slider-front-logo-y", "val-front-logo-y", "--front-logo-y", "px", 0],
    ["slider-front-top-line-y", "val-front-top-line-y", "--front-top-line-y", "px", 0],
    ["slider-front-text-y", "val-front-text-y", "--front-text-y", "px", 0],
    ["slider-front-tags-y", "val-front-tags-y", "--front-tags-y", "px", 0],
    ["slider-front-contact-y", "val-front-contact-y", "--front-contact-y", "px", 0],
    ["slider-front-bottom-line-y", "val-front-bottom-line-y", "--front-bottom-line-y", "px", 0],
    ["slider-front-lines-opacity", "val-front-lines-opacity", "--front-top-line-opacity", "pctBoth", 25],
    ["slider-front-qr-size", "val-front-qr-size", "--front-qr-size", "px", 64],
    ["slider-front-qr-y", "val-front-qr-y", "--front-qr-y", "px", 0],
    ["slider-front-qr-x", "val-front-qr-x", "--front-qr-x", "px", 0]
  ];

  function applyAdjustments() {
    const root = document.documentElement;
    SLIDERS.forEach(([id, valId, cssVar, mode]) => {
      const el = $(id);
      const lbl = $(valId);
      if (!el) return;
      const v = Number(el.value);
      if (mode === "px") {
        root.style.setProperty(cssVar, v + "px");
        if (lbl) lbl.textContent = (v > 0 && cssVar.includes("-") && (id.includes("-x") || id.includes("-y")) ? "+" : "") + v + "px";
      } else if (mode === "rem100") {
        const r = (v / 100).toFixed(2) + "rem";
        root.style.setProperty(cssVar, r);
        if (lbl) lbl.textContent = r;
      } else if (mode === "pct") {
        root.style.setProperty(cssVar, String(v / 100));
        if (lbl) lbl.textContent = v + "%";
      } else if (mode === "pctBoth") {
        root.style.setProperty("--front-top-line-opacity", String(v / 100));
        root.style.setProperty("--front-bottom-line-opacity", String(v / 100));
        if (lbl) lbl.textContent = v + "%";
      }
    });
  }

  function resetAdjustments() {
    SLIDERS.forEach(([id, , , , def]) => {
      const el = $(id);
      if (el) el.value = def;
    });
    applyAdjustments();
    showToast("Alignment reset to defaults");
  }

  /* 9. Uploads */
  function readFileTo(input, cb) {
    const f = input.files && input.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => cb(ev.target.result);
    r.readAsDataURL(f);
  }

  /* 10. Save / Load Design + vCard Export */
  function persistDesign() {
    try {
      const save = Object.assign({}, state);
      // Avoid blowing localStorage quota on giant uploaded photos
      if (save.photoUrl && save.photoUrl.length > 250000) delete save.photoUrl;
      if (save.frontLogoCustom && save.frontLogoCustom.length > 250000) delete save.frontLogoCustom;
      if (save.backLogoCustom && save.backLogoCustom.length > 250000) delete save.backLogoCustom;
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (_) { /* ignore */ }
  }

  function restoreDesign() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") Object.assign(state, saved);
    } catch (_) { /* ignore */ }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (state.name || "card").toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_card.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 800);
    showToast("Exported card design JSON");
  }

  function downloadVCard() {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:" + state.name,
      "ORG:OmmNoMi Automation LLP",
      "TITLE:" + state.role,
      "EMAIL:" + state.email,
      "TEL:" + state.phone,
      "URL:" + (state.qrLink || "https://" + state.website),
      "ADR;TYPE=WORK:;;" + state.address,
      "END:VCARD"
    ].join("\r\n");
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (state.name || "contact").replace(/[^a-z0-9]+/gi, "_") + ".vcf";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 800);
    showToast("Saved vCard (.vcf)");
  }

  /* 11. High-Res 3x PNG Export (Pure Native Canvas — Offline Zero-Failure!) */
  function loadImg(src) {
    return new Promise(res => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => res(img);
      img.onerror = () => res(null);
      img.src = src;
    });
  }

  async function exportCardPNG(side) {
    const W = 1050, H = 600; // 3.5" x 2.0" @ 300 DPI!
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");

    const isDark = DARK_TEMPLATES.has(state.currentTheme);
    const cardBgMap = {
      "style-tpl-1": ["#FFFDF9", "#FAF5EB"],
      "style-tpl-2": ["#FFFFFF", "#EEF4FF"],
      "style-tpl-3": ["#FFFFFF", "#F8FAFC"],
      "style-tpl-4": ["#F0FDF4", "#DCFCE7"],
      "style-tpl-5": ["#F0F9FF", "#E0F2FE"],
      "style-tpl-6": ["#FFFDF5", "#FEF9C3"],
      "style-tpl-7": ["#FFFFFF", "#FFFFFF"],
      "style-tpl-8": ["#F8FAFC", "#EFF6FF"],
      "style-tpl-9": ["#FAF5FF", "#F3E8FF"],
      "style-tpl-10": ["#FFFFFF", "#F8FAFC"],
      "style-tpl-11": ["#1C1C22", "#07070A"],
      "style-tpl-12": ["#0D1526", "#060911"]
    };
    const [c1, c2] = cardBgMap[state.currentTheme] || ["#FFFFFF", "#F1F5F9"];
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, c1); grad.addColorStop(1, c2);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    if (state.currentTheme === "style-tpl-10" || state.currentTheme === "style-tpl-12") {
      const sg = ctx.createLinearGradient(0, 0, W, 0);
      sg.addColorStop(0, "#4285F4"); sg.addColorStop(0.26, "#34A853");
      sg.addColorStop(0.52, "#FBBC05"); sg.addColorStop(0.76, "#EA4335");
      sg.addColorStop(1, "#673AB7");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 10);
    } else if (state.currentTheme === "style-tpl-11") {
      ctx.fillStyle = "#D4AF37"; ctx.fillRect(0, 0, 18, H);
    }

    const ink = isDark ? "#F8FAFC" : "#0B1220";
    const sub = isDark ? "#CBD5E1" : "#475569";
    const accent = state.currentTheme === "style-tpl-11" ? "#FCD34D" : (isDark ? "#38BDF8" : "#0B57D0");

    const logoSrc = (side === "front" ? state.frontLogoCustom : state.backLogoCustom) || LOGO_PRESETS[state.logoKey] || LOGO_PRESETS.official;
    const logoImg = await loadImg(logoSrc);

    if (side === "front") {
      // Logo top left
      if (logoImg) {
        const lh = 44;
        const lw = Math.min(430, (logoImg.width / logoImg.height) * lh);
        if (isDark) {
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.roundRect(46, 36, lw + 26, lh + 16, 10); ctx.fill();
          ctx.drawImage(logoImg, 59, 44, lw, lh);
        } else {
          ctx.drawImage(logoImg, 48, 44, lw, lh);
        }
      }
      ctx.fillStyle = sub; ctx.font = "700 18px 'JetBrains Mono', monospace";
      ctx.textAlign = "right"; ctx.fillText("ENTERPRISE SOLUTIONS", W - 48, 72);
      ctx.textAlign = "left";

      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.28)" : "rgba(15,23,42,0.14)";
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(48, 114); ctx.lineTo(W - 48, 114); ctx.stroke();

      // Portrait
      const photo = await loadImg(state.photoUrl);
      if (photo) {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(48, 152, 180, 200, 18); ctx.clip();
        ctx.drawImage(photo, 48, 152, 180, 200);
        ctx.restore();
        ctx.strokeStyle = accent; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.roundRect(48, 152, 180, 200, 18); ctx.stroke();
      }
      ctx.fillStyle = accent; ctx.beginPath(); ctx.roundRect(72, 366, 132, 32, 8); ctx.fill();
      ctx.fillStyle = isDark ? "#031320" : "#FFFFFF"; ctx.font = "800 17px 'JetBrains Mono', monospace";
      ctx.textAlign = "center"; ctx.fillText((state.badge || "R&D").toUpperCase(), 138, 388);
      ctx.textAlign = "left";

      // Text
      ctx.fillStyle = ink; ctx.font = "700 50px 'Space Grotesk', sans-serif";
      ctx.fillText(state.name, 260, 210);
      ctx.fillStyle = accent; ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(state.role, 260, 252);
      ctx.fillStyle = sub; ctx.font = "600 20px 'JetBrains Mono', monospace";
      ctx.fillText(state.subskills.slice(0, 56), 260, 294);

      // Tags
      let tx = 260;
      ctx.font = "700 17px 'JetBrains Mono', monospace";
      (state.tags || "").split(",").map(s => s.trim()).filter(Boolean).slice(0, 4).forEach(tag => {
        const tw = ctx.measureText(tag).width + 24;
        ctx.fillStyle = isDark ? "#131D30" : "#F1F5F9";
        ctx.strokeStyle = isDark ? "rgba(148,163,184,0.3)" : "#CBD5E1";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(tx, 324, tw, 34, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isDark ? "#E2E8F0" : "#1E293B";
        ctx.fillText(tag, tx + 12, 347);
        tx += tw + 10;
      });

      // Bottom Line & Contact
      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.28)" : "rgba(15,23,42,0.14)";
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(48, 434); ctx.lineTo(W - 48, 434); ctx.stroke();

      ctx.fillStyle = ink; ctx.font = "600 24px 'JetBrains Mono', monospace";
      ctx.fillText(state.email, 48, 492);
      ctx.fillStyle = sub; ctx.fillText(state.phone, 48, 532);

      // QR
      const qrEl = $("qrcode-target").querySelector("img");
      if (qrEl && qrEl.complete) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.roundRect(W - 180, 452, 132, 132, 12); ctx.fill();
        ctx.drawImage(qrEl, W - 170, 462, 112, 112);
      }
    } else {
      // Back Side Centered
      if (logoImg) {
        const lh = 72;
        const lw = Math.min(720, (logoImg.width / logoImg.height) * lh);
        const lx = (W - lw) / 2;
        if (isDark) {
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.roundRect(lx - 22, 148, lw + 44, lh + 28, 14); ctx.fill();
          ctx.drawImage(logoImg, lx, 162, lw, lh);
        } else {
          ctx.drawImage(logoImg, lx, 162, lw, lh);
        }
      }
      ctx.textAlign = "center";
      ctx.fillStyle = ink; ctx.font = "700 42px 'Space Grotesk', sans-serif";
      ctx.fillText(state.headline, W / 2, 316);
      ctx.fillStyle = sub; ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(state.slogan, W / 2, 362);

      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.28)" : "rgba(15,23,42,0.14)";
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(80, 468); ctx.lineTo(W - 80, 468); ctx.stroke();

      ctx.fillStyle = sub; ctx.font = "600 18px 'JetBrains Mono', monospace";
      ctx.fillText(state.address, W / 2, 506);
      ctx.fillStyle = accent; ctx.font = "800 24px 'JetBrains Mono', monospace";
      ctx.fillText(state.website + "   ·   " + state.global, W / 2, 548);
      ctx.textAlign = "left";
    }

    try {
      const a = document.createElement("a");
      a.download = `${(state.name || "card").toLowerCase().replace(/[^a-z0-9]+/g, "_")}_${side}_300dpi.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      showToast(`Exported ${side.toUpperCase()} PNG (1050×600 @ 300 DPI)`);
    } catch (e) {
      showToast("Export blocked by remote image CORS — upload local photo/logo");
    }
  }

  /* 12. EPSON L3251 Manual Duplex Print Engine */
  function loadCalib() {
    try {
      const c = JSON.parse(localStorage.getItem(CALIB_KEY) || "null");
      if (c) {
        if (typeof c.x === "number") printState.calibX = c.x;
        if (typeof c.y === "number") printState.calibY = c.y;
      }
    } catch (_) { /* ignore */ }
  }
  function saveCalib() {
    try { localStorage.setItem(CALIB_KEY, JSON.stringify({ x: printState.calibX, y: printState.calibY })); } catch (_) { /* ignore */ }
  }
  function updateCalibUI() {
    $("val-calib-x").textContent = (printState.calibX > 0 ? "+" : "") + printState.calibX.toFixed(1) + " mm";
    $("val-calib-y").textContent = (printState.calibY > 0 ? "+" : "") + printState.calibY.toFixed(1) + " mm";
    const back = $("grid-container-back");
    if (!back) return;
    const rot = printState.flipMode === "inverted" ? "rotate(180deg)" : "";
    back.style.transform = `translate(${printState.calibX}mm, ${printState.calibY}mm) ${rot}`.trim();
  }
  function nudgeCalib(axis, d) {
    if (axis === "x") printState.calibX = Math.round((printState.calibX + d) * 10) / 10;
    else printState.calibY = Math.round((printState.calibY + d) * 10) / 10;
    updateCalibUI(); saveCalib();
  }
  function setFlipMode(mode) {
    printState.flipMode = mode;
    $("btn-flip-normal").className = `btn btn-sm ${mode === "normal" ? "btn-primary" : "btn-secondary"}`;
    $("btn-flip-inverted").className = `btn btn-sm ${mode === "inverted" ? "btn-primary" : "btn-secondary"}`;
    updateCalibUI();
  }
  function setPageMode(mode) {
    printState.pageMode = mode;
    const p1 = $("print-sheet-page-1"), p2 = $("print-sheet-page-2");
    p1.classList.toggle("hide-in-preview", mode === "back");
    p1.classList.toggle("hide-in-print", mode === "back");
    p2.classList.toggle("hide-in-preview", mode === "front");
    p2.classList.toggle("hide-in-print", mode === "front");
  }
  function populateA4Grids() {
    const fGrid = $("grid-fronts-target"), bGrid = $("grid-backs-target");
    if (!fGrid || !bGrid) return;
    const cls = `a4-cards-grid${printState.gridMode === "spaced" ? " mode-spaced" : ""}`;
    fGrid.className = cls; bGrid.className = cls;
    const count = printState.gridMode === "10cards" ? 10 : 8;
    const cutCls = printState.cutLineMode === "dashed" ? "dashed-cut" : (printState.cutLineMode === "none" ? "no-cut-lines" : "");
    const darkCls = DARK_TEMPLATES.has(state.currentTheme) ? " is-dark-card" : "";

    const tmpF = document.createElement("div");
    tmpF.innerHTML = document.querySelector(".side-front").innerHTML;
    tmpF.querySelector(".card-bg-overlay")?.remove();
    const tmpB = document.createElement("div");
    tmpB.innerHTML = document.querySelector(".side-back").innerHTML;
    tmpB.querySelector(".card-bg-overlay")?.remove();

    fGrid.innerHTML = ""; bGrid.innerHTML = "";
    for (let i = 0; i < count; i++) {
      fGrid.insertAdjacentHTML("beforeend", `<div class="print-card-box ${state.currentTheme}${darkCls} ${cutCls}"><div class="print-card-scaler ${state.currentTheme}${darkCls}">${tmpF.innerHTML}</div></div>`);
      bGrid.insertAdjacentHTML("beforeend", `<div class="print-card-box ${state.currentTheme}${darkCls} ${cutCls}"><div class="print-card-scaler ${state.currentTheme}${darkCls}">${tmpB.innerHTML}</div></div>`);
    }
    updateCalibUI();
    setPageMode(printState.pageMode);
  }
  function openPrintModal() {
    $("print-sheet-modal").classList.add("is-visible");
    $("print-sheet-modal").classList.remove("xray-mode");
    setFlipMode(printState.flipMode);
    setPageMode("both");
    populateA4Grids();
  }
  function closePrintModal() {
    $("print-sheet-modal").classList.remove("is-visible", "xray-mode");
  }
  function quickPrintPage(n) {
    setPageMode(n === 1 ? "front" : (n === 2 ? "back" : "both"));
    setTimeout(() => window.print(), 120);
  }

  /* 13. Boot */
  function boot() {
    let savedTheme = "dark";
    try { savedTheme = localStorage.getItem(THEME_KEY) || "dark"; } catch (_) { /* ignore */ }
    setTheme(savedTheme, true);
    document.querySelectorAll("[data-set-theme]").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.setTheme)));

    restoreDesign();
    loadCalib();
    initTabs();
    syncInputsFromState();
    applyTemplate(state.currentTheme || "style-tpl-12");
    renderCard();
    applyAdjustments();

    // Events
    $("btn-tab-front").addEventListener("click", () => flipTo(false));
    $("btn-tab-back").addEventListener("click", () => flipTo(true));
    $("btn-flip-3d").addEventListener("click", toggleFlip);
    $("main-card-element").addEventListener("click", toggleFlip);

    document.querySelectorAll(".preset-btn").forEach(b => b.addEventListener("click", () => applyProfile(b.dataset.preset)));
    document.querySelectorAll(".tpl-btn").forEach(b => b.addEventListener("click", () => applyTemplate(b.dataset.tpl, b)));
    document.querySelectorAll("[data-logo-preset]").forEach(b => b.addEventListener("click", () => {
      state.logoKey = b.dataset.logoPreset;
      state.frontLogoCustom = null;
      state.backLogoCustom = null;
      document.querySelectorAll("[data-logo-preset]").forEach(x => x.classList.toggle("active", x === b));
      renderCard();
      showToast("Logo set to " + b.textContent.trim());
    }));

    ["inp-name","inp-badge","inp-role","inp-subskills","inp-tags","inp-email","inp-phone","inp-website","inp-qr-mode","inp-qr-link","inp-headline","inp-slogan","inp-address","inp-global"]
      .forEach(id => { const el = $(id); el?.addEventListener("input", renderCard); el?.addEventListener("change", renderCard); });

    SLIDERS.forEach(([id]) => $(id)?.addEventListener("input", applyAdjustments));
    $("btn-reset-align")?.addEventListener("click", resetAdjustments);

    $("upload-photo").addEventListener("change", e => readFileTo(e.target, url => { state.photoUrl = url; $("card-photo-img").src = url; $("thumb-photo").src = url; persistDesign(); }));
    $("upload-front-logo").addEventListener("change", e => readFileTo(e.target, url => { state.frontLogoCustom = url; renderCard(); }));
    $("upload-back-logo").addEventListener("change", e => readFileTo(e.target, url => { state.backLogoCustom = url; renderCard(); }));

    $("btn-export-front").addEventListener("click", () => exportCardPNG("front"));
    $("btn-export-back").addEventListener("click", () => exportCardPNG("back"));
    $("btn-export-vcf").addEventListener("click", downloadVCard);
    $("btn-export-json").addEventListener("click", exportJson);
    $("inp-import-json").addEventListener("change", e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        try {
          Object.assign(state, JSON.parse(ev.target.result));
          syncInputsFromState(); applyTemplate(state.currentTheme); renderCard();
          showToast("Design JSON imported");
        } catch (_) { showToast("Invalid JSON file"); }
      };
      r.readAsText(f);
    });

    // Print Engine Events
    $("btn-open-print").addEventListener("click", openPrintModal);
    $("btn-close-print").addEventListener("click", closePrintModal);
    $("btn-print-p1").addEventListener("click", () => quickPrintPage(1));
    $("btn-print-p2").addEventListener("click", () => quickPrintPage(2));
    $("btn-print-both").addEventListener("click", () => quickPrintPage(0));
    $("btn-flip-normal").addEventListener("click", () => setFlipMode("normal"));
    $("btn-flip-inverted").addEventListener("click", () => setFlipMode("inverted"));
    $("btn-xray").addEventListener("click", () => {
      const on = $("print-sheet-modal").classList.toggle("xray-mode");
      $("btn-xray").textContent = on ? "Exit X-Ray" : "X-Ray Overlay";
    });
    $("sel-grid-mode").addEventListener("change", e => { printState.gridMode = e.target.value; populateA4Grids(); });
    $("sel-cut-mode").addEventListener("change", e => { printState.cutLineMode = e.target.value; populateA4Grids(); });
    document.querySelectorAll("[data-nudge]").forEach(b => b.addEventListener("click", () => {
      const [axis, delta] = b.dataset.nudge.split(":");
      nudgeCalib(axis, Number(delta));
    }));
    $("btn-reset-calib").addEventListener("click", () => { printState.calibX = 0; printState.calibY = 0; updateCalibUI(); saveCalib(); showToast("Calibration centered (0, 0)"); });
    window.addEventListener("afterprint", () => setPageMode("both"));

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (e.key === "Escape") closePrintModal();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "p") { e.preventDefault(); openPrintModal(); }
      if (!["INPUT","TEXTAREA","SELECT"].includes(tag) && e.key.toLowerCase() === "f") toggleFlip();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
