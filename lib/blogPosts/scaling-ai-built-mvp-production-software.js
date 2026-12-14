/** Hardening AI-built MVPs for production - imported by blogData.js */
export const scalingAiBuiltMvpPost = {
  slug: "scaling-ai-built-mvp-production-software",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  author: {
    name: "Laxman Sharma",
    personalUrl: "https://www.linkedin.com/in/laxman-sharma/",
    url: "https://www.linkedin.com/in/laxman-sharma/",
    jobTitle: "Software Engineer",
    sameAs: ["https://www.linkedin.com/in/laxman-sharma/"],
    knowsAbout: [
      "Production Software Architecture",
      "MVP Engineering",
      "Web Application Security",
      "Custom Software Development",
    ],
  },
  contentType: "Engineering guide",
  metaTitle: "Scaling Vibe-Coded MVPs to Production Software | Baaz",
  metaDescription:
    "Turn an AI-built prototype into reliable production software: audit auth, database isolation, tests, and observability before scaling or replacing code.",
  title:
    "Hardening Vibe-Coded MVPs: Turning an AI-Built Prototype Into Production Software",
  directAnswer:
    "Scaling an AI-built MVP into production software requires a focused engineering hardening sprint before you add new features. Lock down server-side authorization and database migrations, add automated tests around revenue paths, isolate tenant data, and instrument observability so deployments stay predictable.",
  intro:
    "AI coding assistants and app builders let small teams ship working software demos in days. A founder or product manager can wire up authentication, a dashboard, Stripe billing, and an API layer over one weekend, then put the link in front of real buyers. Trouble usually arrives right after the first ten paying customers sign on. Pages slow down under modest traffic, a billing webhook fires twice, or one customer reports seeing records owned by someone else. Throwing away the repository feels premature when users already rely on the product, yet layering more generated features onto fragile plumbing makes outages worse. At Baaz, our [web application engineering team](/services/web-development) steps into these repositories after early traction proves demand. Deciding how to scale an AI-built prototype comes down to auditing authorization boundaries, database state, and code structure before committing to either targeted hardening or a partial replacement.",
  sections: [
    {
      heading: "Why AI-Built Prototypes Break After Early Traction",
      body: [
        "Code generation tools optimize for local completion inside the current prompt window. When an engineer or founder asks an assistant to add an export button or a new dashboard tab, the model produces code that compiles and looks plausible on screen. It rarely checks whether an existing utility already handles pagination, permissions, or date formatting three folders away.",
        "Repository telemetry confirms this pattern at scale. GitClear studied 211 million changed lines across software repositories through 2024 and found that copy-pasted blocks exceeded refactored and reused code for the first time. Cloned blocks grew fourfold over the study window, while moved code dropped from 24.1 percent in 2020 to 9.5 percent in 2024. When duplicated logic spreads across twenty files, changing one business rule forces engineers to hunt down every copy by hand.",
        "The second failure mode hides behind syntax correctness. Prompts verify happy paths in a browser session where the builder logs in as a single admin user. Edge cases like expired tokens, concurrent form submissions, partial third-party timeouts, and empty tenant states never get exercised until real customers hit them.",
        "Once a repository crosses 15,000 lines without clear module boundaries, every new prompt starts breaking older workflows. Teams spend half their week patching regressions created by yesterday's fixes, a pattern we diagnose frequently in our [technical due diligence audits](/blog/technical-due-diligence-custom-software).",
      ],
    },
    {
      heading: "Security and Authorization Gaps Hidden Inside Working Demos",
      body: [
        "Most AI-built prototypes look secure in a product demo because the user interface hides buttons that an unauthorized user should not press. Under the hood, API routes often accept raw record identifiers from query strings or JSON payloads without checking whether the caller owns that record.",
        "Security testing across generated code shows how common those gaps remain even as syntax improves. In Veracode's GenAI Code Security testing, roughly 45 percent of AI-generated code samples failed security checks and introduced known vulnerabilities such as injection flaws and missing access controls. Larger and newer models showed flat security pass rates across the benchmark.",
        "Before inviting larger accounts onto an AI-built prototype, audit four exposure points across the backend:",
      ],
      items: [
        "Object-level authorization checks: Enforce ownership checks on the server for every read, update, and delete route. Broken Object Level Authorization (API1 in the OWASP API Security Top 10) occurs when an authenticated user changes an ID in an API call and reads another customer's record.",
        "Server-side role and billing enforcement: Verify subscription tiers, feature entitlements, and admin privileges inside backend handlers and database policies. Client checks stored in browser context or local storage can be bypassed in seconds.",
        "Secret hygiene and environment separation: Search git history for API keys, database URLs, and webhook secrets pasted during early setup. Rotate exposed keys, move secrets into encrypted environment variables, and separate staging databases from production data.",
        "Rate limits and webhook signatures: Verify cryptographic signatures on Stripe, auth provider, and email webhooks before updating database state. Add rate limiting on login, password reset, and expensive AI or export endpoints.",
      ],
      body2: [
        "Fixing client-side leaks and missing ownership checks takes days when caught early, yet a single cross-tenant data leak can end enterprise deals before legal review finishes. Lock down every external endpoint before scaling traffic or marketing spend.",
      ],
    },
    {
      heading: "Database Schemas, State Mutations, and Migration Traps",
      body: [
        "Early prototypes often start in hosted no-code dashboards or click-together SQL editors where tables get edited directly in production. When several weeks pass without versioned migration files, nobody can spin up a clean local environment or staging replica that matches live production.",
        "Missing constraints create silent data corruption under load. AI generators frequently skip foreign keys, database transactions, and unique indexes because test fixtures in a prompt contain only three rows. A double-clicked checkout form then inserts two active subscriptions, or deleting an organization leaves orphaned invoices pointing to missing user rows.",
        "Asynchronous workflows bring another common break point. Long tasks like PDF generation, bulk CSV imports, or third-party CRM syncs often run directly inside HTTP request handlers. Once user volume rises, requests hit platform timeouts and leave records half-updated.",
        "Aligning the persistence layer with a clean [B2B SaaS reference architecture](/blog/reference-architecture-b2b-saas) clears these failures systematically. Export the live schema into deterministic migrations, enforce tenant foreign keys and row-level policies, wrap multi-table mutations in database transactions, and move slow jobs onto idempotent background queues.",
      ],
    },
    {
      heading: "Comparing Hardening, Targeted Refactor, and Clean Rebuild",
      body: [
        "Founders often assume their only choice once an AI prototype creaks is throwing everything away and starting over. A clean rewrite can waste four months rebuilding working UI flows, authentication screens, and onboarding copy that customers already like.",
        "Evaluate the current repository across five engineering criteria before committing budget to hardening in place, replacing isolated subsystems, or rebuilding from scratch.",
      ],
      table: {
        caption: "How hardening, targeted refactor, and clean rebuild compare for AI-built MVPs",
        headers: ["Criterion", "Harden in place", "Targeted subsystem refactor", "Clean rebuild"],
        rows: [
          [
            "Codebase and data fit",
            "Sensible core framework, single-tenant or fixable schema, UI already matches user needs",
            "Sound frontend and routing, broken auth, billing, or data-processing module",
            "Unrecoverable schema, hardcoded secrets everywhere, tangled client/server state across all views",
          ],
          [
            "Typical timeline",
            "2 to 4 weeks alongside paused feature work",
            "4 to 8 weeks behind clean API boundaries",
            "10 to 20 weeks before traffic cutover",
          ],
          [
            "Feature roadmap impact",
            "Brief 2-week freeze on high-risk areas, then normal sprints",
            "Parallel bug fixes stay possible on stable modules",
            "Roadmap freezes or teams maintain two divergent systems",
          ],
          [
            "Data migration effort",
            "Low (versioned migrations added onto existing tables)",
            "Moderate (new module tables synced with existing IDs)",
            "High (full ETL mapping and cutover reconciliation required)",
          ],
          [
            "Engineering cost profile",
            "Lowest upfront spend, high ROI per security risk closed",
            "Balanced spend focused directly on brittle bottlenecks",
            "Highest upfront cost with delayed customer validation",
          ],
        ],
      },
      body2: [
        "Most prototypes that reached early customer traction belong in the first two columns. When users already complete daily work inside the existing interface, replacing fragile backend routes and locking down the schema delivers stability in weeks. Adding an idempotency key to payment webhooks and moving session checks server-side fixes the worst risks without stalling customer onboarding.",
        "Choose a clean rebuild only when core architecture choices block the business. Examples include a client-heavy browser app that must serve regulated multi-tenant buyers, or an unindexed document store stretched to act like a financial ledger.",
      ],
    },
    {
      heading: "A Four-Stage Protocol to Harden an AI Prototype",
      body: [
        "Fixing a fast-built codebase fails when engineers rewrite random files while new features keep landing on main. Run hardening as a time-boxed sequence where each stage lowers blast radius before moving to the next:",
      ],
      steps: [
        "Stage 1: Freeze non-urgent features and inventory live paths (Days 1 to 3). Pause speculative UI additions, run automated dependency and secret scans, and trace the five workflows tied directly to revenue, sign-ups, and tenant data.",
        "Stage 2: Lock auth, tenant isolation, and schema migrations (Days 4 to 10). Put every database table under tracked migration scripts, add explicit server-side authorization middleware and ownership checks, enforce input validation schemas at API borders, and rotate any exposed tokens.",
        "Stage 3: Wrap critical paths in automated tests and CI gates (Days 11 to 16). Write end-to-end and API contract tests covering login, billing webhooks, tenant isolation, and core CRUD writes. Block pull requests from merging unless type checks, linters, and test suites pass in CI.",
        "Stage 4: Instrument observability and split bottlenecks behind interfaces (Days 17 to 25). Add structured error logging, request tracing, and latency alerts tied to clear reliability budgets. Replace oversized spaghetti handlers with focused domain services one route at a time.",
      ],
      body2: [
        "Notice that visual redesign stays off the schedule during these three weeks. Keeping scope fixed mirrors our [MVP scoping guide](/blog/how-to-scope-mvp-that-ships), where locking boundaries early lowers post-launch rework.",
        "Once CI gates and telemetry are running, your team has real signals to guide reliability work. Pairing alerts with [error budgets and service-level objectives](/blog/slos-error-budgets-reliability) lets engineers prioritize fixes by customer impact instead of guessing.",
      ],
    },
    {
      heading: "Preventing Cognitive Debt When Teams Keep Using AI Tools",
      body: [
        "Teams keep using Cursor, Claude Code, and Copilot after stabilizing a codebase because generation speed still helps with boilerplate UI, test scaffolding, and isolated refactors.",
        "Problems return when engineers stop tracking how their own system behaves. If an assistant generates 600 lines across eight files and nobody checks whether it bypassed shared helpers or swallowed errors, the repository builds up cognitive debt alongside code debt.",
        "Three operating habits keep AI-assisted shipping fast without bringing back prototype fragility:",
      ],
      items: [
        "Keep pull requests small and scoped: Cap generated diffs at single-feature boundaries so reviewers can inspect database queries, edge cases, and error paths line by line.",
        "Write tests before or alongside refactors: Require generated features to include integration tests covering unauthorized callers, empty states, and invalid payloads.",
        "Reserve human ownership for high-risk seams: Mandate senior engineer review for authentication rules, database migrations, payment webhooks, and multi-tenant queries before merging.",
      ],
      body2: [
        "Document shared module rules directly in your repository instructions. Point AI assistants to canonical folders for database queries, validation schemas, and UI primitives so new code reuses existing helpers instead of adding duplicate layers.",
      ],
    },
    {
      heading: "What This Guide Does Not Cover",
      body: [
        "This hardening protocol targets software architecture, backend security, schema integrity, and deployment reliability for early web and SaaS products. It does not validate product-market fit, pricing tiers, or customer acquisition economics.",
        "Nor does a two-to-four-week engineering sprint replace formal compliance certifications. Applications processing protected health records under HIPAA, cardholder data under PCI DSS, or regulated banking workloads need dedicated legal review, penetration testing, and vendor Business Associate Agreements beyond codebase cleanup.",
        "Timeline bands here also assume the repository uses mainstream typed or dynamic web stacks with accessible source control and hosting accounts. Proprietary low-code platforms that restrict source export or custom database access require a platform migration plan first.",
      ],
    },
    {
      heading: "How Baaz Runs a Production Hardening Sprint",
      body: [
        "When founders or engineering leaders bring Baaz in to stabilize an AI-built product, we begin with a structured codebase and schema review. Before proposing a multi-month rebuild, our engineers audit authentication routes, database queries, background jobs, and error logs to map what is reusable versus what needs replacement.",
        "From there, a dedicated senior squad executes the hardening sprint in weekly milestones, putting migration tracking, ownership checks, CI test gates, and monitoring into production without derailing live customer accounts.",
        "If your prototype has paying traction and needs production architecture before the next growth push, [book a discovery call](/book-call) with our team or review our [custom web engineering services](/services/web-development).",
      ],
      references: [
        {
          label: "GitClear - AI Copilot Code Quality: 2025 Data Suggests 4x Growth in Code Clones",
          href: "https://www.gitclear.com/ai-copilot-code-quality-2025-data-suggests-4x-growth-in-code-clones",
        },
        {
          label: "Veracode - GenAI Code Security Research",
          href: "https://www.veracode.com",
        },
        {
          label: "OWASP API Security Top 10 (2023) - Broken Object Level Authorization",
          href: "https://owasp.org/www-project-api-security/",
        },
      ],
    },
  ],
  relatedLinks: [
    { href: "/services/web-development", label: "Custom web application development" },
    {
      href: "/blog/technical-due-diligence-custom-software",
      label: "Technical due diligence for custom software",
    },
    {
      href: "/blog/how-to-scope-mvp-that-ships",
      label: "How to scope an MVP that actually ships",
    },
    {
      href: "/blog/reference-architecture-b2b-saas",
      label: "Reference architecture for B2B SaaS",
    },
    {
      href: "/blog/slos-error-budgets-reliability",
      label: "SLOs, error budgets, and production reliability",
    },
    { href: "/book-call", label: "Book an engineering discovery call" },
  ],
  faqs: [
    {
      question: "Should we rebuild an AI-built MVP from scratch or harden what we have?",
      answer:
        "Harden what you have if your core framework is mainstream, users already rely on the current UI, and issues are concentrated in auth, missing migrations, or brittle endpoints. Rebuild only when fundamental architecture choices block tenant isolation, security compliance, or core performance.",
    },
    {
      question: "What are the first security issues to check in a vibe-coded app?",
      answer:
        "Start with object-level authorization checks on every server API route so users cannot read or alter another tenant's records by swapping an ID. Next, audit client bundles for leaked API keys, verify billing webhooks cryptographically, and enforce role checks on the server.",
    },
    {
      question: "How long does it take to harden an AI prototype for production?",
      answer:
        "A focused production hardening sprint usually takes 2 to 4 weeks for most SaaS MVPs, covering tracked schema migrations, server-side authorization, automated CI tests on core workflows, and structured logging. Targeted subsystem rewrites run 4 to 8 weeks.",
    },
    {
      question: "How do we know if our AI-generated database schema is unsafe to scale?",
      answer:
        "Common warning signs include tables edited manually without migration files, missing foreign keys, and weak tenant isolation rules. Watch for multi-step writes such as checkout running outside database transactions, plus slow exports executing inside synchronous HTTP handlers.",
    },
    {
      question: "Can our team keep using AI coding assistants after hardening?",
      answer:
        "Yes, once automated test gates, linting, schema validation, and shared architecture rules are active in CI. Keep generated pull requests small, require integration tests covering failure paths, and keep senior engineer sign-off on auth, migrations, and billing.",
    },
    {
      question: "What does technical due diligence inspect in an AI-built codebase?",
      answer:
        "Technical diligence checks IP ownership, repository modularity, test coverage, dependency vulnerabilities, database migration hygiene, and incident telemetry. Clean authorization boundaries and passing CI suites prevent deal stalls during fundraising or enterprise procurement.",
    },
  ],
};
