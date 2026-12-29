/* ==========================================================================
   WHARDIKSHARMA.IN x OMMNOMI AUTOMATION LLP // V2 2050 DATASET
   Verified public records & active repositories only.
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
      nomeshwer: "https://ommnomi.in/associate/nomeshwer",
      portal: "https://ommnomi.in",
      cardStudio: "./card-studio.html"
    }
  },

  ommPillars: [
    {
      code: "PILLAR 01",
      color: "#4285F4",
      cssTone: "blue",
      trait: "Ethical & Excellence",
      title: "Subset Architecture",
      symbol: "⊂",
      desc: "Inspired by the mathematical subset symbol in our mark: every solution we ship fits cleanly inside your existing business ecosystem, built on first principles, data privacy, and strict role-based security."
    },
    {
      code: "PILLAR 02",
      color: "#34A853",
      cssTone: "green",
      trait: "Ecological & Equity",
      title: "Inclusive Edge Systems",
      symbol: "Ω",
      desc: "Offline-first resilience for rural bandwidth, 10 Indian vernacular languages, and WCAG 2.2 AA accessibility so teams from metropolitan HQs to remote fields operate as equals."
    },
    {
      code: "PILLAR 03",
      color: "#EA4335",
      cssTone: "red",
      trait: "Entrepreneurial",
      title: "Total Operator Ownership",
      symbol: "Δ",
      desc: "We don't drop brittle code and vanish. Our high-velocity engineering model builds zero-surveillance, trust-first operating systems that teams actually love running."
    },
    {
      code: "PILLAR 04",
      color: "#673AB7",
      cssTone: "purple",
      trait: "Empowerment & Enthusiasm",
      title: "The Purple Dash Standard",
      symbol: "—",
      desc: "Bridging the unasked gap between 'good enough' and operational perfection. Pairing bold golden enthusiasm with proactive systems thinking before bottlenecks even appear."
    }
  ],

  ommSuite: [
    { name: "Orbit HRMS", tag: "GCC · AppSheet", color: "#4285F4", projectId: "orbit-hrms", desc: "28+ live cross-border HR workflows." },
    { name: "OmniTrack", tag: "Workforce OS", color: "#34A853", projectId: "omnitrack", desc: "Split-shift trust-first Vue 3 PWA." },
    { name: "OmniQuery", tag: "Offline WAL", color: "#FBBC05", projectId: "omniquery", desc: "Zero-loss 10-language field surveys." },
    { name: "OmniStack", tag: "Multi-Tenant", color: "#673AB7", projectId: "omnistack", desc: "Sub-15ms Frappe v16 ingress router." },
    { name: "Card Studio", tag: "Print Engine", color: "#EA4335", url: "./card-studio.html", desc: "Epson L3251 duplex card designer." },
    { name: "ERP Migrations", tag: "Frappe Cloud", color: "#4285F4", projectId: "yangon-broom", desc: "Legacy stacks unified into ERPNext." }
  ],

  workflowComparison: {
    hr: {
      label: "HR & Approvals",
      manual: {
        title: "Legacy Manual Operations",
        steps: [
          "Employee emails manager or chases approvals on WhatsApp",
          "Receipts lost across folders, chats, and local downloads",
          "Timezone mismatches corrupt cross-border shift logs",
          "Admin compiles visa expiry spreadsheets by hand"
        ],
        stats: { latency: "48h+", touches: "7 apps", risk: "High Drift" }
      },
      auto: {
        title: "OmmNoMi Autonomous Flow",
        steps: [
          "Geo-locked AppSheet check-in captures accurate shift TZ",
          "1-Click interactive approval straight inside Gmail & Chat",
          "MoveFinance bot auto-files receipts into structured Drive",
          "Read-only RBAC CSV exporter compiles audits instantly"
        ],
        stats: { latency: "<2 min", touches: "1 click", risk: "Zero Drift" }
      },
      recProject: "orbit-hrms",
      defaultPct: 65
    },
    survey: {
      label: "Field Surveys",
      manual: {
        title: "Legacy Manual Operations",
        steps: [
          "Paper forms or fragile web links crash on rural 2G drops",
          "Mid-campaign question edits break active surveyor forms",
          "Manual Excel transcription introduces duplicate rows",
          "English-only forms slow down vernacular enumerators"
        ],
        stats: { latency: "Weeks", touches: "5 handoffs", risk: "Data Loss" }
      },
      auto: {
        title: "OmmNoMi Autonomous Flow",
        steps: [
          "Dexie.js IndexedDB Write-Ahead Logging saves locally first",
          "Frappe submittable version amendments prevent rejections",
          "UUIDv4 idempotency keys block duplicate MariaDB inserts",
          "10 Indian vernacular languages + WCAG 2.1 AA navigation"
        ],
        stats: { latency: "Instant", touches: "Offline PWA", risk: "0% Loss" }
      },
      recProject: "omniquery",
      defaultPct: 72
    },
    erp: {
      label: "ERP & Multi-Tenant",
      manual: {
        title: "Legacy Manual Operations",
        steps: [
          "Wix pages, React APIs, and loose sheets fail to sync",
          "Duplicate data entry across CRM, HR, and invoicing",
          "Separate servers per client multiply cloud costs",
          "Manual booking confirmations delay customer turnaround"
        ],
        stats: { latency: "Days", touches: "4 silos", risk: "Out of Sync" }
      },
      auto: {
        title: "OmmNoMi Autonomous Flow",
        steps: [
          "Unified Frappe Cloud SQL core for CRM, HR & billing",
          "OmniStack routes domains in <15ms with 1-to-N isolation",
          "Multi-language EN / local i18n for operations staff",
          "Autonomous calendar booking with mobile-ready REST APIs"
        ],
        stats: { latency: "<15 ms", touches: "1 core", risk: "Isolated" }
      },
      recProject: "omnistack",
      defaultPct: 60
    },
    time: {
      label: "Workforce Time",
      manual: {
        title: "Legacy Manual Operations",
        steps: [
          "Invasive spyware trackers erode team autonomy & morale",
          "Split shifts with real breaks get flattened inaccurately",
          "Race conditions overwrite parallel project session logs",
          "Client meeting links scattered outside task context"
        ],
        stats: { latency: "End-of-day", touches: "Manual logs", risk: "Low Trust" }
      },
      auto: {
        title: "OmmNoMi Autonomous Flow",
        steps: [
          "Zero-surveillance Vue 3 focus workstation with stopwatch",
          "Midnight-cutoff split-shift synthesizer preserves breaks",
          "Site-scoped Redis locks guard parked session switches",
          "Integrated Meet scheduling linked to projects & tasks"
        ],
        stats: { latency: "Real-time", touches: "Ctrl+Shift+T", risk: "100% Trust" }
      },
      recProject: "omnitrack",
      defaultPct: 55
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
      statusColor: "#34A853",
      categories: ["appsheet", "automation"],
      eyebrow: "Enterprise System Integration · GCC",
      title: "Orbit HRMS",
      tagline: "Cross-border human resource operating system replacing legacy Zimyo across UAE, Qatar, and KSA.",
      summary: "Designed and deployed a unified cross-border HRMS for BLR World spanning three Gulf jurisdictions. Engineered 28+ production workflows that eliminated manual inbox chasing through interactive Gmail and Google Chat approvals, timezone-safe shift logic, and automated receipt filing.",
      client: "BLR World · UAE / Qatar / KSA",
      logo: "./assets/brand-logos/appsheet.png",
      logoAlt: "Google AppSheet",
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
      statusColor: "#4285F4",
      categories: ["frappe", "pwa"],
      eyebrow: "OmmNoMi Suite · Workforce OS",
      title: "OmniTrack",
      tagline: "Zero-surveillance workforce OS with discontinuous split-shifts and a Vue 3 focus workstation.",
      summary: "Built on Frappe Framework v15/v16 and Vue 3, OmniTrack orchestrates remote teams and multi-client agencies with flexible commitment hours, midnight-cutoff split-shift synthesis, persistent desk stopwatch controls, Redis-locked parked sessions, and scheduled client/team Meet flows.",
      client: "OmmNoMi Internal & Client Teams",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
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
      statusColor: "#34A853",
      categories: ["frappe", "pwa"],
      eyebrow: "OmmNoMi Suite · Offline Survey Engine",
      title: "OmniQuery",
      tagline: "Zero-data-loss offline-first dynamic survey engine & field inspection PWA for rural bandwidth.",
      summary: "Engineered for field research, social audits, and agricultural censuses running in disconnected zones. Combines Dexie.js IndexedDB Write-Ahead Logging (WAL), UUIDv4 idempotency keys, native Frappe submittable version amendments, and 10-language regional vernacular support.",
      client: "OmmNoMi Field Research Platforms",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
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
      statusColor: "#673AB7",
      categories: ["frappe"],
      eyebrow: "OmmNoMi Suite · Multi-Tenant Engine",
      title: "OmniStack",
      tagline: "High-density multi-tenant ingress router and zero-leak company partitioning for Frappe v16.",
      summary: "Infrastructure-layer business engine for running multiple legal companies inside Frappe & ERPNext v16 without shared-database leakage. Delivers sub-15ms ingress domain routing, master record scoping, plan-based module gating, and zero-residue teardown.",
      client: "OmmNoMi Cloud Infrastructure",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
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
      statusColor: "#FBBC05",
      categories: ["frappe", "automation"],
      eyebrow: "Cloud Infrastructure Transition",
      title: "Frappe ERP Transition",
      tagline: "Legacy React/AWS/Wix consolidation into a unified ERPNext & Frappe Cloud platform.",
      summary: "Orchestrated the full migration of Yangon Broom's fragmented operational stack—spanning Wix pages, custom spreadsheets, and unstable legacy React/AWS APIs—into a single open-source ERPNext/Frappe Cloud SQL ecosystem with Burmese & English localization.",
      client: "Yangon Broom",
      logo: "./assets/brand-logos/frappe.svg",
      logoAlt: "Frappe Framework",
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
      statusColor: "#EA4335",
      categories: ["automation", "appsheet"],
      eyebrow: "Feature Release & Security",
      title: "CSV Compliance Exporter",
      tagline: "Zero-latency role-validated browser CSV exporter for HR visa and compliance tracking.",
      summary: "Designed and programmed a native one-click compliance CSV exporter inside Orbit HRMS for HR administrators, compiling document metadata and expiry alerts directly in-browser with strict RBAC validation and read-only isolation of backend master records.",
      client: "Orbit HRMS · BLR World",
      logo: "./assets/brand-logos/apps_script.png",
      logoAlt: "Google Apps Script",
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
      color: "#EA4335",
      title: "Card Studio Pro v2",
      subtitle: "12 templates, official OmmNoMi logo, vCard QR, 300 DPI PNG export & Epson L3251 manual duplex engine.",
      tags: ["Live App", "Duplex Print", "vCard QR"],
      url: "./card-studio.html",
      internal: true
    },
    {
      badge: "ANALYTICS",
      color: "#4285F4",
      title: "CmF Rajasthan Portal",
      subtitle: "RAJEEVIKA women entrepreneurs field assessment & multi-district analytics portal.",
      tags: ["Dashboard", "Field Data"],
      url: "https://github.com/whardiksharma/cmf-rajasthan-dashboard",
      internal: false
    },
    {
      badge: "FRAPPE WEB",
      color: "#673AB7",
      title: "Taniya D'silva Advisory",
      subtitle: "Multi-tenant Frappe v16 portfolio with host routing, Settings DocType, and four editorial systems.",
      tags: ["Frappe v16", "Multi-Tenant"],
      url: "https://github.com/whardiksharma/taniya_dsilva",
      internal: false
    },
    {
      badge: "TIMESHEET APP",
      color: "#34A853",
      title: "Timesheet Intelligence",
      subtitle: "Automated cross-platform Frappe timesheet tracker with offline sync and multi-theme UI.",
      tags: ["Frappe", "Offline Sync"],
      url: "https://github.com/whardiksharma/timesheet_intelligence",
      internal: false
    }
  ],

  capabilities: [
    {
      code: "DOMAIN 01",
      title: "Enterprise Platforms",
      color: "#4285F4",
      summary: "Mission-critical operational systems built on open-source Frappe and Google AppSheet stacks.",
      skills: [
        { name: "AppSheet Development", desc: "Relational schemas, action loops, slices, security filters, and webhook integrations.", logo: "./assets/brand-logos/appsheet.png" },
        { name: "Frappe / ERPNext Ecosystem", desc: "Cloud migrations unifying CRM, HR, invoicing, submittable lifecycles, and tenant routing.", logo: "./assets/brand-logos/frappe.svg" },
        { name: "Custom App Creator", desc: "Tailored business apps built to eliminate operational firefighting and lift team adoption.", icon: "layers" }
      ]
    },
    {
      code: "DOMAIN 02",
      title: "Automation & AI Toolchains",
      color: "#34A853",
      summary: "Silent 24/7 orchestration linking cloud platforms, APIs, and next-gen AI workflows.",
      skills: [
        { name: "Google Apps Script", desc: "Custom backend pipelines extending Workspace, automated bots, and REST bridges.", logo: "./assets/brand-logos/apps_script.png" },
        { name: "Google Workspace", desc: "Deep integrations across Sheets, Docs, Drive, Forms, Gmail Interactive & Google Chat.", logo: "./assets/brand-logos/workspace.png" },
        { name: "AI Tools Integration", desc: "Researching and deploying modern AI toolchains to keep every system future-ready.", icon: "cpu" }
      ]
    },
    {
      code: "DOMAIN 03",
      title: "Web & Interface Systems",
      color: "#673AB7",
      summary: "High-speed, accessible web portals and executive dashboards engineered for clarity.",
      skills: [
        { name: "Website Builder", desc: "Responsive, WCAG-compliant portals and custom multi-tenant sites built for speed.", icon: "globe" },
        { name: "Dashboard Prototyping", desc: "Interactive executive dashboards turning operational telemetry into sharp decisions.", icon: "grid" },
        { name: "SEO Boost & Optimization", desc: "Semantic markup, JSON-LD knowledge graphs, and Core Web Vitals optimization.", icon: "trending" }
      ]
    },
    {
      code: "DOMAIN 04",
      title: "Adoption & Technical Media",
      color: "#EA4335",
      summary: "Software wins only when teams adopt it — turning SOPs into clear, cinematic blueprints.",
      skills: [
        { name: "Product Documentation", desc: "Visual Study Guides, release notes, and zero-ambiguity Standard Operating Procedures.", icon: "file" },
        { name: "Cinematic Video Production", desc: "End-to-end tutorial direction — scripting, voiceover, and precision editing.", icon: "film" },
        { name: "Digital Branding & Strategy", desc: "Cohesive visual systems carrying Operational Excellence across every touchpoint.", icon: "sparkles" }
      ]
    }
  ],

  timeline: [
    { phase: "01", color: "#4285F4", period: "Early 2026", title: "Orbit HRMS & GCC Rollout", detail: "Replaced Zimyo for BLR World across UAE, Qatar & KSA with 28+ workflows and RBAC CSV export." },
    { phase: "02", color: "#FBBC05", period: "Mid 2026", title: "Frappe Cloud Migrations", detail: "Moved Yangon Broom from React/AWS/Wix to unified ERPNext SQL with EN/Burmese i18n." },
    { phase: "03", color: "#34A853", period: "Late 2026", title: "OmmNoMi v16 Operating Suite", detail: "Shipped OmniTrack, OmniQuery WAL, OmniStack, CmF, Taniya D'silva & SHALIKUL builds." },
    { phase: "04", color: "#673AB7", period: "2027 → 2050", title: "Autonomous Ecosystems", detail: "Advancing AI-driven workflow synthesis, resilient edge PWAs & human-centered operations." }
  ]
};
