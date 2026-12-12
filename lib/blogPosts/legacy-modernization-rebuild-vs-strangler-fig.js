/** Legacy modernization guide (rebuild vs re-platform vs strangler fig) - imported by blogData.js */
export const legacyModernizationPost = {
  slug: "legacy-modernization-rebuild-vs-strangler-fig",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  author: {
    name: "Chitresh",
    personalUrl: "https://baaz.pro/about",
    url: "https://in.linkedin.com/company/baazpro",
    jobTitle: "Co-founder & Engineering Lead",
    sameAs: ["https://in.linkedin.com/company/baazpro"],
    knowsAbout: [
      "Legacy Modernization",
      "Enterprise Product Engineering",
      "Strangler Fig Architecture",
      "Application Modernization",
    ],
  },
  contentType: "Architecture guide",
  metaTitle: "Legacy Modernization: Rebuild vs Strangler Fig | Baaz",
  metaDescription:
    "Compare full rewrites, lift-and-shift, and the Strangler Fig pattern for legacy modernization: sequencing, data migration, AI refactoring, and rollback.",
  title: "Legacy Modernization: Rebuild vs Re-Platform vs Strangler Fig",
  directAnswer:
    "Legacy modernization usually succeeds with the Strangler Fig pattern. You replace one bounded context at a time behind an adapter while the old system keeps serving live traffic. Reserve full rewrites for small, documented apps whose roadmap can pause during the build.",
  intro:
    "Almost every mature company runs on one core system nobody wants to touch. It handles billing, inventory, claims, or payroll. The original authors left years ago, automated tests cover little of the edge logic, and routine product changes take weeks of manual regression checking. Eventually someone suggests throwing the codebase out and building a clean replacement from scratch. That plan looks fast on a slide deck and slows down quickly in delivery. A full rewrite has to reproduce every partner integration, tax rule, and edge workflow while the legacy platform stays online for daily operations. At Baaz, we run [application modernization](/technologies/application-modernization) and [enterprise software](/enterprise) programs for teams stuck in that exact bind. Choosing the right strategy comes down to matching codebase size, data coupling, and release pressure against three paths: full rebuild, cloud re-platforming, or phased Strangler Fig migration.",
  sections: [
    {
      heading: "Why Big-Bang Rewrites Stall Mid-Flight",
      body: [
        "Rewriting from scratch appeals to engineers because greenfield repositories start with clean schemas and modern frameworks. Teams often assume they understand what the old software does because staff use it daily. By month three, engineers uncover undocumented tax overrides and stored-procedure rules added across ten years of production hotfixes.",
        "Once a rewrite kicks off, the company runs two overlapping programs at once. One squad patches the legacy platform for customer incidents and regulatory updates, while a second squad builds the replacement. Both teams compete for the same product owners and subject-matter experts.",
        "Large IT delivery data shows how often that race goes sideways. In October 2012, McKinsey and the University of Oxford studied more than 5,400 IT projects priced above $15 million. Those builds ran 45 percent over budget on average and delivered 56 percent less value than projected, with 17 percent threatening the company's survival. Each extra calendar year pushed cost overruns up by another 15 percent.",
        "Parity targets also drift while the replacement is still in development. Enterprise sales teams close deals that need immediate workflow tweaks in production, so product managers ship those changes in the old system. The rewrite squad chases a moving finish line, and launch slips another quarter.",
        "By month nine, executive sponsorship starts to fade. Leadership either cancels the rebuild and writes off the budget, or forces a hard cutover before edge workflows and data reconciliation pass verification. In our [technical due diligence reviews](/blog/technical-due-diligence-custom-software), stalled replacements with half a million spent and zero production traffic are one of the most common situations we see.",
      ],
    },
    {
      heading: "Why Lift-and-Shift Solves Hosting Instead of Software",
      body: [
        "When leadership rules out a full rebuild, many teams swing to lift-and-shift. They wrap the legacy monolith in containers or move virtual machines from a colocation cage onto AWS or Azure without changing database coupling or release boundaries. Infrastructure teams finish the server move in one quarter and close the project ticket.",
        "Moving servers changes your hosting provider while leaving software bottlenecks untouched. If twenty business modules share one database schema and one deployment pipeline, running that database on managed cloud hardware will not speed up feature shipping. A slow reporting query can still lock tables needed by checkout.",
        "Monthly hosting bills often rise after a hurried lift-and-shift too. Legacy code written for fixed data center hardware frequently keeps heavy in-memory caches, chatty database loops, and long-lived connections. Running those habits on metered cloud instances can cost more per month than the physical servers they replaced.",
        "Re-platforming fits narrow situations such as expiring hardware leases, colocation shutdowns, or disaster recovery mandates. Treat it as an infrastructure transition that buys runway for software refactoring, then keep domain decoupling on the roadmap.",
      ],
    },
    {
      heading: "Comparing Rebuild, Re-Platform, and Strangler Fig",
      body: [
        "Deciding among a full rebuild, lift-and-shift, and phased replacement comes down to codebase size, documentation quality, release pressure, and downtime tolerance. Most operating businesses cannot freeze product development for a year while engineers recreate existing workflows.",
        "Score your system against the six delivery constraints below before locking in headcount or vendor contracts.",
      ],
      table: {
        caption: "How rebuild, re-platform, and Strangler Fig compare across delivery constraints",
        headers: ["Decision factor", "Big-bang rebuild", "Re-platform (lift-and-shift)", "Strangler Fig (phased)"],
        rows: [
          [
            "Typical codebase fit",
            "Small, isolated apps under ~10k lines",
            "Stable apps facing hardware or datacenter exit",
            "Large core platforms (>50k lines) with active users",
          ],
          [
            "Feature freeze needed",
            "Usually yes, or parity drifts constantly",
            "No, minor infra freeze only at cutover",
            "No, product ships continuously alongside migration",
          ],
          [
            "Time to first user value",
            "6 to 18 months at full cutover",
            "1 to 3 months (hosting benefits only)",
            "6 to 12 weeks for the first replaced workflow",
          ],
          [
            "Blast radius if something breaks",
            "Entire business workflow at cutover",
            "Infrastructure layer only",
            "Single bounded context with instant fallback",
          ],
          [
            "Impact on engineering velocity",
            "High once complete, zero during build",
            "Minimal, code coupling stays intact",
            "Compounds after each migrated domain slice",
          ],
          [
            "Data migration difficulty",
            "Single massive cutover script",
            "Low (lift database snapshot as-is)",
            "Moderate per slice, needs sync and reconciliation",
          ],
        ],
      },
      body2: [
        "Most commercial ERPs, B2B SaaS backbones, and internal operations platforms fit the right-hand column. When software processes live revenue or compliance records, keeping the blast radius small on every release protects the business far better than a clean-slate rewrite.",
        "If two constraints pull in opposite directions, prioritize reversibility. A phased approach lets you stop, adjust, or pause after any slice without stranding a full year of capital. You can also test team velocity on one live slice before funding the remaining roadmap.",
      ],
    },
    {
      heading: "How the Strangler Fig Pattern Works in Four Phases",
      body: [
        "Martin Fowler coined the Strangler Fig pattern in 2004. The name comes from tropical vines that grow around a host tree until the host rots away and the new structure stands on its own. In software, the legacy application stays online while you build modern services around its perimeter. Traffic shifts one bounded context at a time until old modules have zero remaining callers.",
        "In client modernization programs, we run phased delivery across four repeatable stages so each slice proves itself in production:",
      ],
      steps: [
        "Phase 0: Map bounded contexts and dependencies (2 to 4 weeks). Inventory modules, database tables, and support ticket hotspots. Rank each domain by business pain and coupling, then choose a first slice that causes friction today while touching few shared tables.",
        "Phase 1: Build the slice behind an anti-corruption layer (4 to 8 weeks). Stand up the new service or UI alongside the legacy app. Place an API gateway or translation adapter between them so the new codebase stays clean while mapping payloads back to legacy schemas.",
        "Phase 2: Shadow run, cut over, and verify (2 to 4 weeks). Mirror live traffic or run dual verification while the old system remains the system of record. Route users to the new slice via feature flags only after output parity holds, with one-click rollback wired in.",
        "Phase 3: Retire dead code and repeat on the next slice. Turn off bypassed legacy endpoints and archive unused batch jobs so maintenance overhead drops immediately. Reuse the gateway, CI/CD, and observability setup for the next domain.",
      ],
      body2: [
        "Picking the wrong first slice is the fastest way to stall in Phase 0. Avoid starting with your tangled core ledger or auth system just because it frustrates engineers the most. Begin with a painful, loosely coupled workflow such as partner reporting or vendor onboarding. That lets your team harden routing and rollback mechanics before touching core financial logic.",
        "Keeping the anti-corruption layer thin also prevents a common Phase 1 trap. Translate only the fields the new domain needs, and keep legacy-specific quirks inside the adapter so they never leak into new tables or services.",
        "On [custom ERP modernization](/erp) programs, early wins pay the political bill for later phases. Shipping one faster workflow in eight weeks gives finance and operations leaders visible proof, which protects funding for harder core migrations.",
      ],
    },
    {
      heading: "Where AI Coding Agents Help Legacy Modernization (and Where They Fail)",
      body: [
        "Modernizing old repositories looks different in 2026 because coding agents can index large codebases, trace call graphs, and draft migration pull requests in hours. Many digital consultancies now pair refactoring agents with automated build pipelines to break up multi-million-line monoliths faster than manual teams could.",
        "AI agents work best on mechanical, bounded tasks. They speed up dependency mapping, generate characterization tests around undocumented endpoints, and handle repetitive framework upgrades. Asking an agent to summarize an old module's conditional branches into plain English also trims discovery interviews with senior staff.",
        "Teams get into trouble when they let agents rewrite core business logic without automated behavioral tests in place first. Models miss subtle race conditions, alter implicit null handling in legacy SQL, or delete an odd-looking rule that existed for a specific regulatory audit. Pull requests pile up faster than senior engineers can review them, trading old technical debt for fresh cognitive debt.",
        "The disciplined workflow wraps existing endpoints in characterization tests and API contract checks before an agent edits production code. Keep agents focused on test generation and bounded diffs inside isolated sandboxes, while senior engineers own domain boundaries, schema changes, and cutover sign-off.",
      ],
    },
    {
      heading: "Data Migration, Cutover, and Dual-Write Failure Modes",
      body: [
        "Application code is easy to redeploy, while corrupted production data takes weeks to untangle. Most stalled Strangler Fig programs break at the database boundary. Every new service still depends on customer, order, or ledger state created inside the legacy monolith.",
        "Do not point new microservices directly at legacy database tables, or you create a distributed monolith where schema edits break unrelated teams. Keep strict table ownership per slice and use reliable synchronization patterns during the overlap window:",
      ],
      items: [
        "Change Data Capture (CDC) over heavy polling: Stream committed row changes from legacy tables into the new service database using log-based CDC and the [transactional outbox pattern](/blog/reliable-data-integration-events-cdc-outbox). Updates arrive in order without loading the old database with constant read queries.",
        "No naive dual writes from application code: Writing to two separate databases inside one API request fails whenever the second write times out. That failure leaves silent data drift that support teams often find weeks later.",
        "Shadow reads before live writes: Execute the new read path silently on production traffic and diff its responses against the legacy endpoint. Transfer write ownership only after those comparisons match cleanly.",
        "Nightly reconciliation gates: Run automated row counts, financial totals, and state checks across both databases while they overlap. Keep the old system on warm standby until drift stays at zero across two full billing cycles.",
      ],
      body2: [
        "Write down the exact rollback procedure before cutover day. During Phase 2, keep syncing new writes back into the legacy schema through the anti-corruption layer. If an edge bug surfaces after launch, reverting routing rules takes minutes and avoids an emergency weekend restore. Pairing that safety net with clear [service-level objectives and error budgets](/blog/slos-error-budgets-reliability) gives on-call engineers objective thresholds for rolling back.",
      ],
    },
    {
      heading: "When a Full Rewrite Makes Sense",
      body: [
        "Some legacy systems sit past the point of economical wrapping, where maintaining an anti-corruption layer costs more than building a clean replacement. A full rebuild can outperform Strangler Fig when four structural conditions hold together.",
        "Choose a greenfield rewrite only when every point below is true for your application:",
      ],
      items: [
        "The underlying platform is dead: Security patches ended, runtimes fail to compile on supported operating systems, or vendor licensing shuts off with no upgrade path.",
        "Scope fits inside a 3 to 6 month window: Internal tools, narrow portals, or early MVPs under roughly 10,000 lines of code take less effort to rebuild cleanly. Wrapping a system that small adds proxy overhead without meaningful risk reduction.",
        "Stakeholders agree to pause new requests: Product owners commit to freezing non-urgent additions until cutover so the target scope stops moving.",
        "Workflows are documented or easy to observe: Clear specifications exist, or current operators can demonstrate every path without undocumented night-batch scripts running unseen.",
      ],
      body2: [
        "Even inside a Strangler Fig rollout, retiring every line of old code is rarely smart economics. Suppose an old tax-archive viewer or annual export script runs stably, costs pennies to host, and changes once a year. Leave it behind an API gateway and spend engineering budget where shipping speed moves revenue.",
      ],
    },
    {
      heading: "What This Framework Does Not Cover",
      body: [
        "Architectural blueprints cannot substitute for codebase inspection when setting fixed budgets. The 2-to-4-week mapping window and 4-to-8-week slice estimates assume a dedicated squad and responsive domain owners. Healthcare, banking, and multi-jurisdiction tax systems routinely need extra calendar time for compliance validation and security sign-off.",
        "These phases also do not settle build-versus-buy questions for packaged commercial ERPs. When your bottleneck stems from customized vendor software and closed database schemas, licensing rules and exit fees govern what you can extract as much as software design does.",
        "Nor can a phased pattern fix unclear product ownership. Before migrating a module, someone on the business side needs authority to drop obsolete edge behaviors. Otherwise engineers end up rebuilding ten-year-old bugs in modern syntax.",
        "Pair any architecture review with a direct repository and schema audit before committing multi-quarter budgets. Reading real deployment scripts and production error logs reveals hidden dependencies far sooner than stakeholder interviews alone.",
      ],
    },
    {
      heading: "How We Scope a Modernization Engagement",
      body: [
        "When companies bring Baaz in to modernize a legacy platform or refactor a monolith, we start with a paid two-week architecture audit. Quoting a multi-quarter rebuild blind hides too many schema surprises. Our leads inspect live code, database schemas, and incident history, then map bounded contexts against our [B2B reference architecture](/blog/reference-architecture-b2b-saas).",
        "From there, we scope and ship one bounded production slice first, complete with characterization tests, sync plumbing, and tested rollback switches. Leadership sees measurable progress in live operations before funding the next phase.",
        "If you are weighing a rebuild, lift-and-shift, or Strangler Fig rollout, [book a discovery call](/book-call) with our engineering team to review your first slice.",
      ],
      references: [
        {
          label: "Martin Fowler - Strangler Fig Application (2004)",
          href: "https://martinfowler.com/bliki/StranglerFigApplication.html",
        },
        {
          label: "McKinsey & Oxford - Delivering large-scale IT projects on time, on budget, and on value (2012)",
          href: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/delivering-large-scale-it-projects-on-time-on-budget-and-on-value",
        },
        {
          label: "Baaz - Application Modernization Services",
          href: "/technologies/application-modernization",
        },
      ],
    },
  ],
  relatedLinks: [
    { href: "/technologies/application-modernization", label: "Application modernization services" },
    { href: "/enterprise", label: "Enterprise software engineering" },
    { href: "/erp", label: "Custom ERP solutions" },
    {
      href: "/blog/reliable-data-integration-events-cdc-outbox",
      label: "Reliable data integration with CDC and outbox",
    },
    {
      href: "/blog/technical-due-diligence-custom-software",
      label: "Technical due diligence for custom software",
    },
    { href: "/book-call", label: "Book a modernization discovery call" },
  ],
  faqs: [
    {
      question: "What is the difference between rebuild, re-platform, and Strangler Fig?",
      answer:
        "A big-bang rebuild replaces the entire application from scratch before cutover. Re-platforming (lift-and-shift) moves existing software onto cloud infrastructure with minimal code changes. Strangler Fig modernizes incrementally: new services replace one bounded context at a time behind an API gateway or adapter while the legacy app keeps serving live traffic.",
    },
    {
      question: "How long does phased legacy modernization take?",
      answer:
        "Discovery and bounded-context mapping typically take 2 to 4 weeks, and the first modernized production slice ships in 6 to 12 weeks including cutover validation. Full multi-domain enterprise transitions usually run 6 to 18 months across repeated cycles, with measurable operational value delivered after the very first slice.",
    },
    {
      question: "Can we use AI coding agents to migrate legacy code faster?",
      answer:
        "Yes, for mechanical tasks such as mapping dependencies, summarizing legacy business rules, writing characterization tests, and executing repetitive framework upgrades. Agents still introduce subtle bugs when rewriting complex domain logic without test guardrails, so always build automated verification checks before letting agents modify core workflows.",
    },
    {
      question: "How do you migrate data without downtime during modernization?",
      answer:
        "Avoid direct shared-database coupling or brittle dual writes in application code. Stream changes from legacy tables using log-based Change Data Capture (CDC) and the transactional outbox pattern, run shadow reads to verify output parity, and schedule nightly reconciliation checks before shifting live writes.",
    },
    {
      question: "When is a full rewrite safer than Strangler Fig?",
      answer:
        "A full rewrite makes sense when the legacy platform is truly end-of-life with no security support, the codebase is small enough to finish in 3 to 6 months, product stakeholders agree to freeze new features during the build, and workflows are clearly documented. If any of those fail, choose phased modernization.",
    },
    {
      question: "Do we need to retire 100 percent of our legacy system?",
      answer:
        "No. Many successful modernizations leave stable, low-change modules such as annual compliance exports or archival lookups running behind a clean API gateway. Invest engineering time in workflows where poor velocity, reliability issues, or high operational costs hold back the business.",
    },
  ],
};
