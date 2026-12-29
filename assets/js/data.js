/* ==========================================================================
   HARDIK SHARMA — VERIFIED CASE STUDIES & PRACTICE DATA
   Strictly factual, outcome-first structure modeled on advisory monographs.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    name: "Hardik Sharma",
    role: "Assistant Developer & Product R&D Lead",
    org: "OmmNoMi",
    orgLegal: "OmmNoMi Automation LLP",
    base: "Mahunag, Karsog, Mandi, Himachal Pradesh, India",
    address: "1/1 Vill. Kalouta PO Mahun Teh. Karsog, Distt. Mandi, HP 175010",
    links: {
      linkedin: "https://www.linkedin.com/in/whardiksharma",
      github: "https://github.com/whardiksharma",
      x: "https://x.com/whardiksharma",
      instagram: "https://www.instagram.com/whardiksharma",
      ommnomiAssociate: "https://ommnomi.in/associate/whardiksharma",
      nomeshwerAssociate: "https://ommnomi.in/associate/nomeshwer",
      ommnomiSite: "https://ommnomi.in"
    }
  },

  caseStudies: [
    {
      id: "global-hrms",
      num: "01",
      title: "Multi-Region HRMS Platform",
      headline: "Consolidating fragmented regional HR operations into 28+ automated workflows.",
      category: "appsheet",
      categoryLabel: "AppSheet & Workspace",
      stack: "Google AppSheet · Apps Script · GCP",
      outcomeShort: "28+ workflows · multi-timezone",
      year: "2026",
      client: "Enterprise Client (Confidential)",
      status: "In Production",
      role: "Architecture, Workflow Automation & Deployment",
      metrics: [
        { label: "Live Workflows", value: "28+" },
        { label: "Approvals", value: "1-Click Inline" },
        { label: "Rollout Scope", value: "Multi-Region" },
        { label: "Platform", value: "AppSheet + GCP" }
      ],
      before: "Distributed teams operating across multiple timezones relied on disconnected legacy HR software and manual threads. Approvals stalled in crowded inboxes, expense receipts piled up in ad-hoc folders, and timezone drift created recurring attendance mismatches.",
      architecture: "Engineered a unified multi-region operational core on Google AppSheet extended with Google Apps Script. Approvals execute inline inside Gmail and Google Chat via one-click actions rather than forcing context switches. Shift timestamps normalize automatically per region, paired with geo-validated check-ins and an automated receipt-archiving pipeline straight to Google Drive.",
      diagram: [
        { tier: "01 / Capture", title: "AppSheet Mobile", note: "Geo-locked check-ins" },
        { tier: "02 / Normalize", title: "TZ Shift Engine", note: "Multi-region rules" },
        { tier: "03 / Approve", title: "Gmail & Chat Bus", note: "1-click action dispatch" },
        { tier: "04 / Archive", title: "Filing Bot", note: "Drive + master ledger" }
      ],
      highlights: [
        "1-click interactive email and Google Chat approvals eliminating approval back-and-forth.",
        "Automated bot classifies and archives expense documents into structured Drive folders.",
        "Multi-country shift timezone compensation with strict geolocation check-in validation.",
        "Replaced legacy HR subscriptions with high adoption and streamlined daily workflows."
      ],
      techNote: "Built on decoupled relational tables with idempotent bot guards to prevent duplicate ledger inserts during concurrent edits or delayed mobile syncs.",
      sourceUrl: null,
      sourceLabel: "Private enterprise deployment"
    },
    {
      id: "omnitrack",
      num: "02",
      title: "OmniTrack",
      headline: "A zero-surveillance workforce operating system for remote and multi-client teams.",
      category: "frappe",
      categoryLabel: "Frappe / ERPNext",
      stack: "Frappe v15/v16 · Vue 3 PWA · Redis",
      outcomeShort: "0% spyware · WCAG 2.2 AA",
      year: "2026",
      client: "OmmNoMi Internal & Client Teams",
      status: "Active Suite",
      role: "Product R&D, Split-Shift Engine & PWA Engineering",
      metrics: [
        { label: "Surveillance", value: "None" },
        { label: "Accessibility", value: "WCAG 2.2 AA" },
        { label: "Backend", value: "Frappe v15/v16" },
        { label: "Client App", value: "Vue 3 PWA" }
      ],
      before: "Traditional remote time trackers rely on screenshot spyware that breaks team trust—and flatten discontinuous workdays into single continuous blocks, misrepresenting split shifts, breaks, and overnight sessions.",
      architecture: "Engineered a Frappe-native workforce OS paired with a distraction-free Vue 3 Progressive Web App workstation. A dedicated split-shift synthesizer preserves discontinuous work segments across midnight boundaries. Parked session switches are wrapped in site-scoped Redis locks to eliminate race conditions, while scheduled team and client Meets cross-file cleanly against projects and tasks.",
      diagram: [
        { tier: "01 / Focus UI", title: "Vue 3 Workstation", note: "Ctrl+Shift+T stopwatch" },
        { tier: "02 / Concurrency", title: "Redis Lock Guard", note: "Site-scoped atomic swap" },
        { tier: "03 / Synthesis", title: "Split-Shift Core", note: "Midnight cutoff safe" },
        { tier: "04 / Ledger", title: "Frappe v16 DB", note: "Project & task records" }
      ],
      highlights: [
        "Discontinuous split-shift engine preserving genuine breaks and overnight cutoffs.",
        "Persistent Desk navbar stopwatch with keyboard shortcut control (Ctrl+Shift+T).",
        "Site-scoped Redis locking preventing race conditions on parked session transitions.",
        "Scheduled Meet workflows with timezone validation, client-block guards, and AA contrast."
      ],
      techNote: "Strict permission boundaries ensure guest and client accounts cannot inspect internal virtual room status or heartbeat endpoints.",
      sourceUrl: "https://github.com/OmmNoMi/omnitrack",
      sourceLabel: "View repository on GitHub"
    },
    {
      id: "omniquery",
      num: "03",
      title: "OmniQuery",
      headline: "Zero-data-loss offline field survey platform for low-bandwidth research teams.",
      category: "pwa",
      categoryLabel: "Offline-First PWA",
      stack: "Frappe v16 · Dexie.js WAL · MariaDB",
      outcomeShort: "0% data loss · 10 languages",
      year: "2026",
      client: "OmmNoMi Field Research Platforms",
      status: "Active Suite",
      role: "Offline Sync Architecture, i18n & Accessibility",
      metrics: [
        { label: "Data Loss", value: "0% (WAL)" },
        { label: "Languages", value: "10 Vernacular" },
        { label: "Local Store", value: "IndexedDB / Dexie" },
        { label: "Accessibility", value: "WCAG 2.1 AA" }
      ],
      before: "Enumerators working in rural or disconnected areas routinely lost multi-section survey interviews whenever cellular connections dropped, browser tabs reloaded, or live questionnaires changed mid-campaign.",
      architecture: "Paired a Frappe v16 backend with an offline-first PWA powered by Dexie.js Write-Ahead Logging (WAL). Every draft persists locally in IndexedDB before touching the network. Submissions carry client-generated UUIDv4 idempotency keys to block duplicate inserts on retry. Templates leverage Frappe's native submittable amendment lifecycle (docstatus = 1) so live updates never reject in-flight offline responses.",
      diagram: [
        { tier: "01 / Capture", title: "Field PWA", note: "10 Indian languages" },
        { tier: "02 / Persist", title: "Dexie.js WAL", note: "IndexedDB + UUIDv4" },
        { tier: "03 / Version", title: "Amendment Gate", note: "docstatus = 1 locked" },
        { tier: "04 / Ingest", title: "MariaDB Atomic", note: "Zero duplicate rows" }
      ],
      highlights: [
        "Write-Ahead Logging guarantees multi-section drafts survive browser reloads and drops.",
        "UUIDv4 idempotency keys eliminate duplicate submissions on flaky rural networks.",
        "Native Frappe amendment versioning prevents offline rejection when surveys update.",
        "10 Indian regional vernacular languages with WAI-ARIA roving tabindex navigation."
      ],
      techNote: "Reactive UI payloads are sanitized prior to IndexedDB serialization to eliminate DataCloneError failures on submit or offline draft saves.",
      sourceUrl: "https://omniquery.ommnomi.com",
      sourceLabel: "Visit omniquery.ommnomi.com"
    },
    {
      id: "omnistack",
      num: "04",
      title: "OmniStack",
      headline: "High-density multi-tenant routing and zero-leak company isolation for Frappe v16.",
      category: "frappe",
      categoryLabel: "Frappe / ERPNext",
      stack: "Frappe v16 · ERPNext v16 · Python",
      outcomeShort: "<15ms ingress · 1-to-N isolation",
      year: "2026",
      client: "OmmNoMi Cloud Infrastructure",
      status: "v0.1.0 Shipped",
      role: "Multi-Tenant Core & Domain Routing Design",
      metrics: [
        { label: "Ingress Latency", value: "<15 ms" },
        { label: "Partitioning", value: "1-to-N Companies" },
        { label: "Teardown", value: "Zero Residue" },
        { label: "Compatibility", value: "ERPNext v16" }
      ],
      before: "Provisioning isolated Frappe sites per client drives up server maintenance overhead, while naive multi-company setups risk cross-tenant master-record leakage and messy uninstall leftovers.",
      architecture: "Designed an infrastructure layer on Frappe v16 delivering sub-15ms ingress domain routing, 1-to-N legal company partitioning, master record scoping, and plan-based module gating—with deterministic zero-residue teardown when tenants offboard.",
      diagram: [
        { tier: "01 / Edge", title: "Domain Router", note: "<15ms host resolution" },
        { tier: "02 / Partition", title: "Company Scope", note: "1-to-N data boundary" },
        { tier: "03 / Govern", title: "Module Entitlement", note: "Plan-based gating" },
        { tier: "04 / Lifecycle", title: "Clean Teardown", note: "Zero leftover residue" }
      ],
      highlights: [
        "Sub-15ms ingress domain router mapping custom domains to isolated tenant scopes.",
        "Strict 1-to-N legal company partitioning protecting shared-database deployments.",
        "Plan-based module gating aligning platform capabilities with commercial tiers.",
        "Deterministic teardown cleanly removing tenant artifacts with zero residue."
      ],
      techNote: "Built natively on Frappe Framework v16 primitives to preserve standard bench migrations and upstream ERPNext compatibility.",
      sourceUrl: "https://github.com/OmmNoMi/omnistack",
      sourceLabel: "View repository on GitHub"
    },
    {
      id: "erp-consolidation",
      num: "05",
      title: "Cloud ERP Consolidation",
      headline: "Consolidating fragmented web portals, spreadsheets, and legacy APIs into one ERPNext core.",
      category: "frappe",
      categoryLabel: "Frappe / ERPNext",
      stack: "Frappe Cloud · ERPNext · SQL · i18n",
      outcomeShort: "Unified CRM, HR & billing · i18n",
      year: "2026",
      client: "Service Business (Confidential)",
      status: "Deployed",
      role: "Migration Architecture & Localization",
      metrics: [
        { label: "Booking Goal", value: "100% Automated" },
        { label: "Localization", value: "Multilingual i18n" },
        { label: "Database", value: "Frappe Cloud SQL" },
        { label: "Unified Scope", value: "CRM · HR · Billing" }
      ],
      before: "Day-to-day operations were split across brittle disconnected web pages, manual spreadsheets, and unstable legacy cloud APIs—creating booking friction, duplicate data entry, and limited operational visibility.",
      architecture: "Migrated operational data and workflows onto open-source ERPNext hosted on Frappe Cloud, unifying CRM, HR, scheduling, and invoicing behind clean REST APIs built for mobile apps and multilingual field teams.",
      diagram: [
        { tier: "01 / Legacy", title: "Web + Legacy APIs", note: "Fragmented sheets" },
        { tier: "02 / Consolidate", title: "ERPNext Core", note: "CRM · HR · Invoicing" },
        { tier: "03 / Localize", title: "Multilingual i18n", note: "Ops & staff clarity" },
        { tier: "04 / Expose", title: "REST Booking API", note: "Mobile-ready surface" }
      ],
      highlights: [
        "Consolidated legacy web portals, spreadsheets, and custom APIs into one unified dashboard.",
        "Multilingual (i18n) interface configured for distributed field teams and coordinators.",
        "Automated calendar booking pipeline exposing clean REST endpoints for mobile apps."
      ],
      techNote: "Eliminated fragmented hosting overhead by standardizing on Frappe Cloud managed SQL infrastructure.",
      sourceUrl: null,
      sourceLabel: "Private cloud migration"
    },
    {
      id: "rbac-exporter",
      num: "06",
      title: "RBAC Compliance Export Engine",
      headline: "One-click RBAC compliance and renewal reporting built with read-only master isolation.",
      category: "automation",
      categoryLabel: "Automation & Security",
      stack: "Google Apps Script · RBAC · CSV",
      outcomeShort: "4-tier RBAC · Read-only isolation",
      year: "2026",
      client: "Enterprise HR Module (Confidential)",
      status: "Live Feature",
      role: "Feature Engineering & Security Controls",
      metrics: [
        { label: "Execution", value: "In-Browser CSV" },
        { label: "Access Control", value: "4-Tier RBAC" },
        { label: "Master Writes", value: "0 (Read-Only)" },
        { label: "Format", value: "Native CSV" }
      ],
      before: "Operations teams preparing periodic compliance and document-renewal audits needed instant spreadsheet snapshots without server timeouts or exposing master records to accidental edits.",
      architecture: "Engineered a native one-click browser-side CSV compiler gated behind strict four-tier role validation (Admin, Manager, User, Viewer), pulling strictly read-only snapshots of document metadata and renewal alerts.",
      diagram: [
        { tier: "01 / Verify", title: "4-Tier RBAC Gate", note: "Admin · Mgr · User · Viewer" },
        { tier: "02 / Read", title: "Read-Only Query", note: "Renewal metadata" },
        { tier: "03 / Compile", title: "Browser CSV Build", note: "No server timeout lag" },
        { tier: "04 / Deliver", title: "Audit-Ready File", note: "Instant download" }
      ],
      highlights: [
        "Strict role-based validation across Admin, Manager, User, and Viewer permissions.",
        "Direct-to-browser CSV compilation preventing server latency or timeout failures.",
        "100% read-only pull structure protecting backend master records from accidental mutation."
      ],
      techNote: "Scoped strictly to authorized metadata fields with zero write paths exposed to export actions.",
      sourceUrl: null,
      sourceLabel: "Private enterprise module"
    }
  ],

  additionalWork: [
    {
      tag: "Survey Systems",
      title: "Survey Creation & Analytics",
      desc: "Multi-district field survey creation, filtering, and analytics portal.",
      url: "https://github.com/whardiksharma"
    },
    {
      tag: "Multi-Tenant Frappe",
      title: "Multi-Tenant Portfolio Creation",
      desc: "Portfolio creation in multi-tenant Frappe v16 with custom Settings DocType and host routing.",
      url: "https://github.com/whardiksharma"
    },
    {
      tag: "Time Tracking",
      title: "Timesheet Intelligence",
      desc: "Automated cross-platform Frappe timesheet application featuring offline sync and multi-theme UI.",
      url: "https://github.com/whardiksharma/timesheet_intelligence"
    }
  ],

  deliveryPrinciples: [
    {
      num: "01",
      accent: "#4285F4",
      title: "First-Principles Audit",
      desc: "Map the real operational bottleneck before writing a line of code—every deliverable fits cleanly as a subset of your existing ecosystem."
    },
    {
      num: "02",
      accent: "#34A853",
      title: "Offline & Inclusive by Default",
      desc: "Built for real field conditions: Write-Ahead Logging for unreliable networks, vernacular localization, and WCAG 2.1/2.2 AA accessibility."
    },
    {
      num: "03",
      accent: "#EA4335",
      title: "Total Operator Ownership",
      desc: "Zero-surveillance, trust-first tooling with strict role-based boundaries, idempotent automations, and zero vendor lock-in on open-source stacks."
    },
    {
      num: "04",
      accent: "#673AB7",
      title: "The Unasked 10%",
      desc: "Documentation, SOP walkthroughs, edge-case guards, and clean handovers delivered proactively so adoption sticks after launch day."
    }
  ],

  capabilities: [
    {
      group: "Enterprise Platforms",
      items: ["Frappe Framework & ERPNext v16", "Google AppSheet Architecture", "Custom Internal Applications"]
    },
    {
      group: "Automation & APIs",
      items: ["Google Apps Script Pipelines", "Google Workspace Integration", "AI Toolchain Prototyping"]
    },
    {
      group: "Web & Data Interfaces",
      items: ["Multi-Tenant Web Portals", "Executive Dashboard Prototyping", "Technical SEO & Performance"]
    },
    {
      group: "Adoption & Media",
      items: ["Visual SOPs & Study Guides", "Cinematic Tutorial Production", "Design Systems & Branding"]
    }
  ],

  process: [
    { step: "01", title: "Discovery", text: "Shadow the real workflow, locate where spreadsheets, inboxes, and handoffs stall, and define measurable targets." },
    { step: "02", title: "Architecture", text: "Design clean schemas, RBAC boundaries, offline sync paths, and integration contracts on Frappe or Google stacks." },
    { step: "03", title: "Deployment", text: "Ship incrementally with automated guards, zero-downtime migrations, and strict regression verification." },
    { step: "04", title: "Adoption", text: "Hand over concise SOP guides, video walkthroughs, and maintainable code your team genuinely enjoys operating." }
  ]
};
