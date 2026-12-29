/* ==========================================================================
   HARDIK SHARMA // WHARDIKSHARMA.IN — VERIFIED 2026 PORTFOLIO DATASET
   Every metric, project, and link is sourced directly from public records
   and active repositories.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Hardik Sharma",
    handle: "whardiksharma",
    role: "Assistant Developer & Product R&D Lead",
    org: "OmmNoMi",
    orgLegal: "OmmNoMi Automation LLP",
    location: "Karsog, Mandi, Himachal Pradesh, India",
    address: "1/1 Vill. Kalouta PO Mahun Teh. Karsog, Distt. Mandi, HP 175010",
    coords: "31.38° N · 77.20° E",
    timezone: "Asia/Kolkata",
    email: "me@whardiksharma.in",
    workEmail: "hardik@ommnomi.in",
    links: {
      linkedin: "https://www.linkedin.com/in/whardiksharma",
      github: "https://github.com/whardiksharma",
      x: "https://x.com/whardiksharma",
      instagram: "https://www.instagram.com/whardiksharma",
      ommnomi: "https://ommnomi.in/associate/whardiksharma",
      portal: "https://ommnomi.in",
      cardStudio: "./card-studio.html"
    }
  },

  projects: [
    {
      id: "orbit-hrms",
      index: "01",
      featured: true,
      code: "ORBIT_HRMS",
      version: "v2.0.0",
      status: "DEPLOYED",
      statusTone: "emerald",
      categories: ["appsheet", "automation"],
      eyebrow: "Enterprise System Integration · GCC",
      title: "Orbit HRMS",
      tagline: "Cross-border human resource operating system replacing legacy Zimyo across UAE, Qatar, and KSA.",
      summary: "Designed and deployed a unified cross-border HRMS for BLR World spanning three Gulf jurisdictions. Engineered 28+ production workflows that eliminated manual inbox chasing through interactive Gmail and Google Chat approvals, timezone-safe shift logic, and automated receipt filing.",
      client: "BLR World · UAE / Qatar / KSA",
      logo: "./assets/brand-logos/appsheet.png",
      logoAlt: "Google AppSheet",
      accent: "#38BDF8",
      metrics: [
        { label: "Workflows", value: "28+ Deployed" },
        { label: "Satisfaction", value: "83.3% Rate" },
        { label: "Regions", value: "UAE · QA · KSA" },
        { label: "Core Stack", value: "AppSheet + GCP" }
      ],
      stack: ["Google AppSheet", "Google Apps Script", "Gmail Interactive", "Google Chat", "Google Drive"],
      problem: "Multi-country teams across UAE, Qatar, and KSA operated on fragmented legacy HR tooling with slow approval cycles, manual receipt archiving, and shift-timezone attendance drift.",
      solution: "Architected a single multi-region AppSheet + Google Workspace core with strict geolocation check-in locking, dynamic shift timezone compensation, and one-click approvals straight inside Gmail and Google Chat.",
      highlights: [
        "1-Click interactive email & Google Chat approvals without switching tabs.",
        "MoveFinance auto-archiver bot organizing receipt uploads directly into Google Drive.",
        "Shift timezone compensations paired with strict geolocation check-in locking.",
        "Replaced legacy Zimyo workflows with 83.3% measured user satisfaction."
      ],
      pipeline: [
        { step: "INPUT", label: "Field Check-In", sub: "Geo-locked AppSheet" },
        { step: "LOGIC", label: "TZ Shift Engine", sub: "UAE / QA / KSA" },
        { step: "BOT", label: "Approval Bus", sub: "Gmail + Chat 1-Click" },
        { step: "ARCHIVE", label: "MoveFinance", sub: "Drive + Master Sheet" }
      ],
      externalUrl: null,
      externalLabel: "Private Client Deployment"
    },
    {
      id: "omnitrack",
      index: "02",
      featured: false,
      code: "OMNITRACK_OS",
      version: "v16",
      status: "ACTIVE",
      statusTone: "cyan",
      categories: ["frappe", "pwa"],
      eyebrow: "OmmNoMi Suite · Workforce OS",
      title: "OmniTrack",
      tagline: "Zero-surveillance workforce OS with discontinuous split-shifts and a Vue 3 focus workstation.",
      summary: "Built on Frappe Framework v15/v16 and Vue 3, OmniTrack orchestrates remote teams and multi-client agencies with flexible commitment hours, midnight-cutoff split-shift synthesis, persistent desk stopwatch controls, Redis-locked parked sessions, and scheduled client/team Meet flows.",
      client: "OmmNoMi Internal & Client Teams",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
      accent: "#60A5FA",
      metrics: [
        { label: "Surveillance", value: "0% Spyware" },
        { label: "Access", value: "WCAG 2.2 AA" },
        { label: "Runtime", value: "Frappe v15/v16" },
        { label: "Frontend", value: "Vue 3 PWA" }
      ],
      stack: ["Frappe Framework", "Vue 3", "Redis Locks", "MariaDB", "WCAG 2.2 AA"],
      problem: "Conventional time trackers rely on invasive spyware and flatten discontinuous remote workdays into inaccurate single-interval shifts.",
      solution: "Engineered a trust-first split-shift synthesizer preserving real breaks and midnight boundaries, paired with site-scoped Redis locking for race-free parked session switching and virtual Meet rooms.",
      highlights: [
        "Discontinuous split-shift engine with midnight cutoff synthesis.",
        "Persistent Desk navbar stopwatch with Ctrl+Shift+T keyboard control.",
        "Site-scoped Redis locks preventing race conditions on parked session swaps.",
        "Scheduled team & client Meets with timezone, permission, and AA contrast guards."
      ],
      pipeline: [
        { step: "WORKSTATION", label: "Vue 3 PWA", sub: "Stopwatch + Focus" },
        { step: "GUARD", label: "Redis Lock", sub: "Site-scoped Atomic" },
        { step: "ENGINE", label: "Split-Shift", sub: "Midnight Cutoff" },
        { step: "PERSIST", label: "Frappe v16", sub: "Project / Task Logs" }
      ],
      externalUrl: "https://github.com/OmmNoMi/omnitrack",
      externalLabel: "OmmNoMi / OmniTrack"
    },
    {
      id: "omniquery",
      index: "03",
      featured: false,
      code: "OMNIQUERY_WAL",
      version: "v16",
      status: "ACTIVE",
      statusTone: "emerald",
      categories: ["frappe", "pwa"],
      eyebrow: "OmmNoMi Suite · Offline Survey Engine",
      title: "OmniQuery",
      tagline: "Zero-data-loss offline-first dynamic survey engine & field inspection PWA for rural bandwidth.",
      summary: "Engineered for field research, social audits, and agricultural censuses running in disconnected zones. Combines Dexie.js IndexedDB Write-Ahead Logging (WAL), UUIDv4 idempotency keys, native Frappe submittable version amendments, and 10-language regional vernacular support.",
      client: "OmmNoMi Field Research Platforms",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
      accent: "#34D399",
      metrics: [
        { label: "Data Loss", value: "0% (WAL)" },
        { label: "Languages", value: "10 Vernacular" },
        { label: "Storage", value: "Dexie IndexedDB" },
        { label: "Access", value: "WCAG 2.1 AA" }
      ],
      stack: ["Frappe v16", "Dexie.js (WAL)", "UUIDv4 Idempotency", "i18n (10 Langs)", "MariaDB"],
      problem: "Rural enumerators routinely lose multi-section survey entries when mobile networks drop or live questionnaires are edited mid-collection.",
      solution: "Implemented client-side IndexedDB Write-Ahead Logging with UUIDv4 idempotency and Frappe's native submittable amendment lifecycle (docstatus = 1), guaranteeing zero offline rejections or duplicate inserts.",
      highlights: [
        "IndexedDB Write-Ahead Logging guarantees drafts survive crashes & reloads.",
        "Frappe submittable amendment versioning eliminates offline sync rejections.",
        "Client-side UUIDv4 idempotency keys block duplicate MariaDB ingestions.",
        "10-language Indian vernacular localization with WAI-ARIA roving tab navigation."
      ],
      pipeline: [
        { step: "CAPTURE", label: "Offline PWA", sub: "10 Vernacular Langs" },
        { step: "BUFFER", label: "Dexie WAL", sub: "UUIDv4 Idempotent" },
        { step: "SYNC", label: "Version Gate", sub: "docstatus = 1 Safe" },
        { step: "INSIGHTS", label: "MariaDB", sub: "Atomic Ingestion" }
      ],
      externalUrl: "https://omniquery.ommnomi.com",
      externalLabel: "omniquery.ommnomi.com"
    },
    {
      id: "omnistack",
      index: "04",
      featured: false,
      code: "OMNISTACK_CORE",
      version: "v0.1.0",
      status: "SHIPPED",
      statusTone: "violet",
      categories: ["frappe"],
      eyebrow: "OmmNoMi Suite · Multi-Tenant Engine",
      title: "OmniStack",
      tagline: "High-density multi-tenant ingress router and zero-leak company partitioning for Frappe v16.",
      summary: "Infrastructure-layer business engine for running multiple legal companies inside Frappe & ERPNext v16 without shared-database leakage. Delivers sub-15ms ingress domain routing, master record scoping, plan-based module gating, and zero-residue teardown.",
      client: "OmmNoMi Cloud Infrastructure",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
      accent: "#A78BFA",
      metrics: [
        { label: "Routing", value: "<15ms Ingress" },
        { label: "Isolation", value: "1-to-N Partition" },
        { label: "Teardown", value: "Zero Residue" },
        { label: "Target", value: "ERPNext v16" }
      ],
      stack: ["Frappe v16", "ERPNext v16", "Domain Router", "RBAC Scoping", "Python"],
      problem: "Operating separate ERP sites for every tenant increases infrastructure overhead, while naive multi-company setups risk cross-tenant data leakage.",
      solution: "Built an ingress domain routing and master-record partitioning engine natively on Frappe v16 with strict plan-based module gating and deterministic zero-residue cleanup.",
      highlights: [
        "Sub-15ms ingress domain routing mapping hosts to isolated tenant contexts.",
        "1-to-N legal company partitioning preventing cross-tenant query leaks.",
        "Plan-based module gating enabling dynamic commercial entitlements.",
        "Deterministic zero-residue teardown for clean lifecycle management."
      ],
      pipeline: [
        { step: "EDGE", label: "Ingress Router", sub: "<15ms Host Resolve" },
        { step: "SCOPE", label: "Company Gate", sub: "1-to-N Isolation" },
        { step: "ENTITLE", label: "Module Plan", sub: "Feature Gating" },
        { step: "CLEAN", label: "Teardown", sub: "Zero Residue" }
      ],
      externalUrl: "https://github.com/OmmNoMi/omnistack",
      externalLabel: "OmmNoMi / OmniStack"
    },
    {
      id: "yangon-broom",
      index: "05",
      featured: false,
      code: "YANGON_BROOM",
      version: "v1.0.0",
      status: "DEPLOYED",
      statusTone: "amber",
      categories: ["frappe", "automation"],
      eyebrow: "Cloud Infrastructure Transition",
      title: "Frappe ERP Transition",
      tagline: "Legacy React/AWS/Wix consolidation into a unified ERPNext & Frappe Cloud platform.",
      summary: "Orchestrated the full migration of Yangon Broom's fragmented operational stack—spanning Wix pages, custom spreadsheets, and unstable legacy React/AWS APIs—into a single open-source ERPNext/Frappe Cloud SQL ecosystem with Burmese & English localization.",
      client: "Yangon Broom",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
      accent: "#FBBF24",
      metrics: [
        { label: "Booking", value: "100% Automated" },
        { label: "Languages", value: "EN + Burmese" },
        { label: "Database", value: "Frappe Cloud SQL" },
        { label: "Scope", value: "CRM · HR · Billing" }
      ],
      stack: ["Frappe Cloud", "ERPNext", "SQL", "i18n (EN/MY)", "REST APIs"],
      problem: "Operations depended on brittle disconnected systems—Wix, sheets, and legacy React/AWS endpoints—causing booking friction and poor visibility.",
      solution: "Consolidated CRM, HR, scheduling, and invoicing into a single Frappe Cloud ERPNext backend with autonomous calendar booking and mobile-ready REST APIs.",
      highlights: [
        "Unified Wix, custom sheets, and legacy React APIs into one dashboard.",
        "Burmese & English multi-language (i18n) setup for cleaners and ops staff.",
        "Autonomous calendar booking pipeline with clean mobile-ready REST APIs."
      ],
      pipeline: [
        { step: "LEGACY", label: "Wix + React", sub: "Fragmented AWS" },
        { step: "MIGRATE", label: "ERPNext Core", sub: "CRM / HR / Billing" },
        { step: "I18N", label: "EN / Burmese", sub: "Ops Accessibility" },
        { step: "API", label: "REST Layer", sub: "Auto Bookings" }
      ],
      externalUrl: null,
      externalLabel: "Client Cloud Migration"
    },
    {
      id: "csv-exporter",
      index: "06",
      featured: false,
      code: "EXPORT_RBAC",
      version: "LIVE",
      status: "DEPLOYED",
      statusTone: "cyan",
      categories: ["automation", "appsheet"],
      eyebrow: "Feature Release & Security",
      title: "CSV Compliance Exporter",
      tagline: "Zero-latency role-validated browser CSV exporter for HR visa and compliance tracking.",
      summary: "Designed and programmed a native one-click compliance CSV exporter inside Orbit HRMS for HR administrators, compiling document metadata and expiry alerts directly in-browser with strict RBAC validation and read-only isolation of backend master records.",
      client: "Orbit HRMS · BLR World",
      logo: "./assets/brand-logos/apps_script.png",
      logoAlt: "Google Apps Script",
      accent: "#38BDF8",
      metrics: [
        { label: "Action", value: "Export_Documents" },
        { label: "Compilation", value: "In-Browser CSV" },
        { label: "Access", value: "4-Tier RBAC" },
        { label: "Writes", value: "100% Read-Only" }
      ],
      stack: ["Google Apps Script", "RBAC Guard", "Native CSV", "Orbit HRMS"],
      problem: "HR admins needed instant visa and compliance expiry snapshots without risking server read timeouts or accidental edits to master records.",
      solution: "Engineered a direct-to-browser read-only pull pipeline gated behind Admin, Manager, User, and Viewer permission validation.",
      highlights: [
        "Authorized 4-tier role validation (Admin, Manager, User, Viewer).",
        "Direct-to-browser CSV compilation eliminating server latency delays.",
        "100% read-only secure pull structure protecting master backend tables."
      ],
      pipeline: [
        { step: "AUTH", label: "RBAC Gate", sub: "4-Tier Role Check" },
        { step: "QUERY", label: "Read-Only Pull", sub: "Visa / Expiry Meta" },
        { step: "COMPILE", label: "CSV Builder", sub: "Zero Server Delay" },
        { step: "OUTPUT", label: "Instant File", sub: "Audit-Ready Export" }
      ],
      externalUrl: null,
      externalLabel: "Deployed Inside Orbit HRMS"
    }
  ],

  artifacts: [
    {
      badge: "LIVE TOOL",
      title: "Enterprise Card Studio",
      subtitle: "Interactive print & QR studio featuring live alignment canvas and dedicated Epson L3251 manual duplex registration.",
      tags: ["Live App", "QR Engine", "Duplex Print"],
      url: "./card-studio.html",
      internal: true
    },
    {
      badge: "ANALYTICS",
      title: "CmF Rajasthan Portal",
      subtitle: "RAJEEVIKA women entrepreneurs field assessment & interactive multi-district analytics portal.",
      tags: ["Dashboard", "Field Data", "GitHub"],
      url: "https://github.com/whardiksharma/cmf-rajasthan-dashboard",
      internal: false
    },
    {
      badge: "FRAPPE WEB",
      title: "Taniya D'silva Advisory",
      subtitle: "Multi-tenant Frappe v16 portfolio with host routing, Settings DocType, and four bespoke editorial design systems.",
      tags: ["Frappe v16", "Multi-Tenant", "Design"],
      url: "https://github.com/whardiksharma/taniya_dsilva",
      internal: false
    },
    {
      badge: "COMMERCE UI",
      title: "SHALIKUL Showcase",
      subtitle: "Automotive lubrication web showcase upgraded to WCAG 2.1 AA with fluid clamp typography and mobile spec cards.",
      tags: ["WCAG 2.1 AA", "Responsive", "Brand UI"],
      url: null,
      internal: false
    }
  ],

  capabilities: [
    {
      code: "DOMAIN 01",
      title: "Enterprise Platforms",
      accent: "cyan",
      summary: "End-to-end architecture for mission-critical operational systems built on open-source and Google stacks.",
      skills: [
        {
          name: "AppSheet Development",
          desc: "Advanced relational schemas, action loops, slices, security filters, and webhook integrations.",
          logo: "./assets/brand-logos/appsheet.png"
        },
        {
          name: "Frappe / ERPNext Ecosystem",
          desc: "Legacy-to-cloud migrations unifying CRM, HR, invoicing, submittable lifecycles, and multi-tenant routing.",
          logo: "./assets/brand-logos/frappe.svg"
        },
        {
          name: "Custom App Creator",
          desc: "Tailored business applications engineered to eliminate operational firefighting and boost adoption.",
          icon: "layers"
        }
      ]
    },
    {
      code: "DOMAIN 02",
      title: "Automation & AI Toolchains",
      accent: "emerald",
      summary: "Silent 24/7 orchestration connecting disparate cloud platforms, APIs, and emerging AI workflows.",
      skills: [
        {
          name: "Google Apps Script",
          desc: "Custom backend pipelines extending Workspace capabilities, automated bots, and secure REST bridges.",
          logo: "./assets/brand-logos/apps_script.png"
        },
        {
          name: "Google Workspace",
          desc: "Deep integration across Sheets, Docs, Drive, Forms, Gmail Interactive, and Google Chat ecosystems.",
          logo: "./assets/brand-logos/workspace.png"
        },
        {
          name: "AI Tools Integration",
          desc: "Evaluating and integrating next-gen AI toolchains to keep every product ahead of the curve.",
          icon: "cpu"
        }
      ]
    },
    {
      code: "DOMAIN 03",
      title: "Web & Interface Systems",
      accent: "violet",
      summary: "High-speed, accessible digital portals and executive dashboards crafted with spatial clarity.",
      skills: [
        {
          name: "Website Builder",
          desc: "Responsive, WCAG-compliant web applications and custom multi-tenant portals engineered for speed.",
          icon: "globe"
        },
        {
          name: "Dashboard Prototyping",
          desc: "Interactive executive dashboards translating dense operational telemetry into clear decisions.",
          icon: "grid"
        },
        {
          name: "SEO Boost & Optimization",
          desc: "Semantic architecture, structured JSON-LD data, meta hierarchies, and Core Web Vitals tuning.",
          icon: "trending"
        }
      ]
    },
    {
      code: "DOMAIN 04",
      title: "Adoption & Technical Media",
      accent: "amber",
      summary: "Software succeeds only when adopted. Turning intricate SOPs into cinematic, zero-friction blueprints.",
      skills: [
        {
          name: "Product Documentation",
          desc: "Distilling complex workflows into visual Study Guides, release notes, and zero-ambiguity SOPs.",
          icon: "file"
        },
        {
          name: "Cinematic Video Production",
          desc: "End-to-end technical tutorial direction — scripting, voiceover, and precision cinematic editing.",
          icon: "film"
        },
        {
          name: "Digital Branding & Strategy",
          desc: "Consistent design systems expressing Operational Excellence across every client touchpoint.",
          icon: "sparkles"
        }
      ]
    }
  ],

  timeline: [
    {
      phase: "PHASE 01",
      period: "Early 2026",
      title: "Orbit HRMS & Cross-Border Automation",
      detail: "Replaced Zimyo for BLR World across UAE, Qatar & KSA with 28+ AppSheet workflows, Gmail/Chat 1-click approvals, and the native RBAC CSV Compliance Exporter."
    },
    {
      phase: "PHASE 02",
      period: "Mid 2026",
      title: "Frappe Cloud & ERPNext Migrations",
      detail: "Migrated Yangon Broom from legacy React/AWS/Wix to unified Frappe Cloud SQL with EN/Burmese i18n, and built Timesheet Intelligence."
    },
    {
      phase: "PHASE 03",
      period: "Late 2026",
      title: "The OmmNoMi v16 Operating Suite",
      detail: "Shipped OmniTrack (split-shift Vue 3 PWA), OmniQuery (offline WAL 10-language survey engine), OmniStack (multi-tenant router), plus CmF, Taniya D'silva, and SHALIKUL web systems."
    },
    {
      phase: "PHASE 04",
      period: "2027 → 2050",
      title: "Autonomous Operational Ecosystems",
      detail: "Advancing AI-assisted workflow synthesis, resilient offline-first edge software, and human-centric interfaces where teams focus purely on judgment."
    }
  ],

  architectureNodes: [
    {
      id: "workspace",
      label: "Google Workspace",
      tag: "INPUT & COMMS",
      color: "#38BDF8",
      role: "Captures real-world inputs, approvals, documents, and team communication without introducing new browser tabs.",
      metrics: ["Gmail 1-Click Actions", "Drive Auto-Filing", "Sheets & Forms Bus"],
      usedIn: ["Orbit HRMS", "CSV Exporter"]
    },
    {
      id: "appsheet",
      label: "AppSheet Engine",
      tag: "RAPID APPS",
      color: "#34D399",
      role: "Delivers mobile-first operational interfaces with relational schemas, security filters, geo-locking, and offline capture.",
      metrics: ["28+ Live Workflows", "Multi-Region TZ Logic", "Idempotent Action Loops"],
      usedIn: ["Orbit HRMS", "Field Audits"]
    },
    {
      id: "appscript",
      label: "Apps Script API",
      tag: "AUTOMATION BUS",
      color: "#FBBF24",
      role: "Runs custom server-side automation, webhooks, compliance exports, and silent 24/7 synchronization between Google and Frappe.",
      metrics: ["RBAC CSV Compiler", "Receipt Archiver Bots", "Webhook Orchestration"],
      usedIn: ["Orbit HRMS", "CSV Exporter", "Timesheets"]
    },
    {
      id: "frappe",
      label: "Frappe / ERPNext v16",
      tag: "SYSTEM OF RECORD",
      color: "#A78BFA",
      role: "Unifies CRM, HR, accounting, submittable versions, and multi-tenant ingress routing on an open-source SQL foundation.",
      metrics: ["<15ms Tenant Router", "Redis Atomic Locks", "docstatus = 1 Safety"],
      usedIn: ["OmniTrack", "OmniQuery", "OmniStack", "Yangon Broom"]
    },
    {
      id: "pwa",
      label: "Offline-First PWAs",
      tag: "EDGE RUNTIME",
      color: "#60A5FA",
      role: "Brings zero-data-loss Vue 3 & Dexie.js IndexedDB Write-Ahead Logging experiences straight to low-bandwidth field devices.",
      metrics: ["UUIDv4 Idempotency", "10 Vernacular Langs", "WCAG 2.2 AA Ready"],
      usedIn: ["OmniTrack", "OmniQuery"]
    }
  ]
};
