/**
 * Curated contextual internal links per blog slug (GEO + crawl paths to services / ERP).
 *
 * @typedef {{ href: string; label: string }} BlogRelatedLink
 */

/** @type {Record<string, BlogRelatedLink[]>} */
export const blogRelatedLinksBySlug = {
  "scaling-ai-built-mvp-production-software": [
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
  "legacy-modernization-rebuild-vs-strangler-fig": [
    {
      href: "/technologies/application-modernization",
      label: "Application modernization services",
    },
    { href: "/enterprise", label: "Enterprise product engineering" },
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
  "use-of-ai-in-computer-vision": [
    {
      href: "/technologies/vision-intelligence",
      label: "Vision intelligence platform",
    },
    {
      href: "/blog/what-is-semantic-segmentation",
      label: "What is semantic segmentation?",
    },
    {
      href: "/blog/automated-data-labeling",
      label: "Automated data labeling pipelines",
    },
    { href: "/services/ai-solution", label: "AI & computer vision development" },
    { href: "/book-call", label: "Book a vision-intelligence call" },
  ],
  "fine-tuning-vs-rag": [
    { href: "/technologies/llm-fine-tuning", label: "LLM fine tuning at Baaz" },
    { href: "/technologies/agentic-ai", label: "Agentic AI capabilities" },
    {
      href: "/blog/beam-memory-benchmark-for-ai-agents",
      label: "Why BEAM is a good memory benchmark",
    },
    { href: "/services/ai-solution", label: "AI solution engineering" },
    { href: "/book-call", label: "Book an AI engineering call" },
  ],
  "why-ai-agents-need-bi-temporal-memory-architecture": [
    { href: "/technologies/agentic-ai", label: "Agentic AI capabilities" },
    {
      href: "/blog/introducing-temporal-reasoning-in-suprflo",
      label: "Temporal reasoning in Suprflo",
    },
    {
      href: "/blog/beam-memory-benchmark-for-ai-agents",
      label: "Why BEAM is a good memory benchmark",
    },
    { href: "/services/ai-solution", label: "AI solution engineering" },
    { href: "/book-call", label: "Book an AI engineering call" },
  ],
  "introducing-temporal-reasoning-in-suprflo": [
    { href: "/technologies/agentic-ai", label: "Agentic AI capabilities" },
    {
      href: "/technologies/ai-ml-models",
      label: "AI & ML models and integrations",
    },
    {
      href: "/blog/beam-memory-benchmark-for-ai-agents",
      label: "Why BEAM is a good memory benchmark",
    },
    { href: "/services/ai-solution", label: "AI solution engineering" },
    { href: "/book-call", label: "Book an AI engineering call" },
  ],
  "beam-memory-benchmark-for-ai-agents": [
    { href: "/technologies/agentic-ai", label: "Agentic AI capabilities" },
    {
      href: "/technologies/ai-ml-models",
      label: "AI & ML models and integrations",
    },
    {
      href: "/blog/how-to-build-ai-powered-product",
      label: "How to build an AI-powered product",
    },
    { href: "/services/ai-solution", label: "AI solution engineering" },
    { href: "/book-call", label: "Book an AI engineering call" },
  ],
  "automated-data-labeling": [
    {
      href: "/technologies/vision-intelligence/case-studies",
      label: "AI-assisted annotation (Payana)",
    },
    {
      href: "/blog/what-is-semantic-segmentation",
      label: "What is semantic segmentation?",
    },
    {
      href: "/blog/how-to-choose-dataset-format",
      label: "Choosing a dataset format",
    },
    { href: "/services/ai-solution", label: "AI & computer vision development" },
    { href: "/book-call", label: "Book a data pipeline call" },
  ],
  "how-to-choose-dataset-format": [
    {
      href: "/technologies/vision-intelligence/case-studies",
      label: "Vision intelligence datasets (Payana)",
    },
    {
      href: "/blog/what-is-semantic-segmentation",
      label: "What is semantic segmentation?",
    },
    { href: "/services/ai-solution", label: "AI & computer vision development" },
    { href: "/book-call", label: "Book a data pipeline call" },
  ],
  "what-is-semantic-segmentation": [
    {
      href: "/technologies/vision-intelligence",
      label: "Vision intelligence platform",
    },
    {
      href: "/technologies/vision-intelligence/case-studies",
      label: "Video annotation case study",
    },
    { href: "/services/ai-solution", label: "AI & computer vision development" },
    { href: "/book-call", label: "Book a vision-intelligence call" },
  ],
  "thoughtworks-alternatives": [
    { href: "/enterprise", label: "Enterprise product engineering" },
    {
      href: "/services/product-strategy",
      label: "Product strategy & phased delivery",
    },
    {
      href: "/services/web-development",
      label: "Custom software & integration delivery",
    },
    {
      href: "/blog/how-to-choose-software-development-partner",
      label: "Choosing a development partner",
    },
    { href: "/erp/manufacturing-companies", label: "ERP for manufacturing ops" },
  ],
  "how-to-scope-mvp-that-ships": [
    { href: "/services/product-strategy", label: "MVP discovery & roadmap" },
    { href: "/services/web-development", label: "Build & ship MVPs" },
    { href: "/gtm-engineering", label: "Go-to-market engineering" },
    { href: "/book-call", label: "Book a scoping call" },
  ],
  "technical-due-diligence-custom-software": [
    {
      href: "/services/product-strategy",
      label: "Architecture & technical reviews",
    },
    { href: "/services/web-development", label: "Custom software portfolios" },
    { href: "/enterprise", label: "Enterprise assessments" },
    {
      href: "/blog/how-to-estimate-api-integration-work",
      label: "Estimate integration timelines",
    },
  ],
  "how-to-estimate-api-integration-work": [
    { href: "/services/web-development", label: "Custom software & integrations" },
    {
      href: "/technologies/devops-cloud",
      label: "Reliability, limits & production ops",
    },
    {
      href: "/blog/reliable-data-integration-events-cdc-outbox",
      label: "Reliable data integration patterns",
    },
    { href: "/blog/how-to-scope-mvp-that-ships", label: "Scoping MVPs that ship" },
    { href: "/get-in-touch", label: "Discuss an integration programme" },
  ],
  "best-software-development-agencies-for-startups": [
    { href: "/services/web-development", label: "Custom software partnership" },
    { href: "/services/mobile-app", label: "Startup mobile MVPs" },
    { href: "/services/product-strategy", label: "Product strategy sprints" },
    { href: "/blog/how-to-scope-mvp-that-ships", label: "How to scope an MVP that ships" },
  ],
  "how-to-choose-software-development-partner": [
    {
      href: "/services/product-strategy",
      label: "Partner for discovery & roadmap",
    },
    { href: "/services/web-development", label: "Engineering engagements" },
    { href: "/blog/technical-due-diligence-custom-software", label: "Technical due diligence playbook" },
    { href: "/get-in-touch", label: "Request a capability session" },
  ],
  "how-to-build-ai-powered-product": [
    { href: "/services/ai-solution", label: "AI solution engineering" },
    { href: "/technologies/ai-ml-models", label: "ML models & integrations" },
    { href: "/technologies/agentic-ai", label: "Agentic workflows" },
    { href: "/erp/healthcare-companies", label: "AI-enabled operational ERP contexts" },
  ],
  "software-development-outsourcing-vs-in-house": [
    {
      href: "/services/product-strategy",
      label: "Hybrid delivery & governance models",
    },
    { href: "/services/web-development", label: "Custom software development" },
    { href: "/enterprise", label: "Enterprise augmentation" },
    { href: "/blog/how-to-switch-software-development-vendors", label: "Switching vendors safely" },
  ],
  "product-engineering-process-for-enterprises": [
    { href: "/enterprise", label: "Enterprise product engineering" },
    { href: "/services/product-strategy", label: "Program discovery & KPIs" },
    { href: "/erp/banking-companies", label: "ERP execution in regulated sectors" },
    { href: "/case-studies", label: "Case studies by domain" },
    {
      href: "/blog/how-to-estimate-api-integration-work",
      label: "Estimating API integration work",
    },
  ],
  "signs-your-software-project-is-failing": [
    { href: "/services/product-strategy", label: "Rescope before rewrite" },
    { href: "/services/web-development", label: "Stabilise & refactor delivery" },
    { href: "/book-call", label: "Book a diagnostics call" },
  ],
  "how-to-switch-software-development-vendors": [
    { href: "/services/web-development", label: "Handover-ready squads" },
    {
      href: "/blog/technical-due-diligence-custom-software",
      label: "Due diligence checklist",
    },
    { href: "/get-in-touch", label: "Plan a calm transition" },
  ],
  "software-project-rescue-checklist": [
    { href: "/services/web-development", label: "Stabilisation & roadmap" },
    { href: "/blog/signs-your-software-project-is-failing", label: "Early warning signs" },
    { href: "/book-call", label: "Schedule a rescue triage call" },
  ],
  "reference-architecture-b2b-saas": [
    {
      href: "/services/web-development",
      label: "B2B SaaS platform engineering",
    },
    {
      href: "/technologies/database-management",
      label: "Data modelling & Postgres patterns",
    },
    { href: "/technologies/devops-cloud", label: "Reliability & cloud ops" },
    { href: "/blog/slos-error-budgets-reliability", label: "SLOs & error budgets" },
  ],
  "slos-error-budgets-reliability": [
    {
      href: "/technologies/devops-cloud",
      label: "DevOps & observability stacks",
    },
    {
      href: "/services/web-development",
      label: "Platform engineering support",
    },
    {
      href: "/blog/reliable-data-integration-events-cdc-outbox",
      label: "Reliable integrations & CDC",
    },
    { href: "/enterprise", label: "Reliability programmes for enterprises" },
  ],
  "reliable-data-integration-events-cdc-outbox": [
    {
      href: "/technologies/database-management",
      label: "Databases & event patterns",
    },
    { href: "/services/web-development", label: "Integration-heavy builds" },
    { href: "/erp/transportation-supply-chain-companies", label: "ERP + logistics integrations" },
    {
      href: "/blog/how-to-estimate-api-integration-work",
      label: "API integration estimation guide",
    },
    {
      href: "/blog/reference-architecture-b2b-saas",
      label: "B2B SaaS reference architectures",
    },
  ],
};

const DEFAULT_LINKS = [
  { href: "/services/web-development", label: "Custom software development" },
  { href: "/services/product-strategy", label: "Product strategy" },
  { href: "/services/ai-solution", label: "AI development" },
  { href: "/erp", label: "Industry ERP landing pages" },
];

/**
 * @param {string | undefined} slug
 * @returns {BlogRelatedLink[]}
 */
export function getBlogRelatedInternalLinks(slug) {
  if (!slug || !blogRelatedLinksBySlug[slug]) return DEFAULT_LINKS;
  return blogRelatedLinksBySlug[slug];
}
