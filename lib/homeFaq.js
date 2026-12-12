/**
 * Home FAQ - copy must stay in sync with visible FAQ markup (FAQPage JSON-LD).
 */
import {
  BRAND_POSITIONING_COMBINED,
  BRAND_SCOPE_LINE,
} from "./brandPositioning";
import { US_ADDRESS_LINE } from "./companyAddresses";

export const HOME_FAQ_ITEMS = [
  {
    question: "What is Baaz?",
    answer: `Baaz is a ${BRAND_POSITIONING_COMBINED} ${BRAND_SCOPE_LINE}, headquartered in Bangalore and operating since 2018 across 26+ countries. Engagements span strategy, UI/UX, full-stack development, and post-launch scaling. Baaz has generated $2B in business value and saved $150M in annual costs for customers across FinTech, retail, healthcare, and 10 industries.`,
  },
  {
    question: "Where is Baaz located, and who does it serve?",
    answer: `Baaz is headquartered in Bangalore (Bengaluru), Karnataka, India, with a US office at ${US_ADDRESS_LINE}, and works with product and engineering teams globally. Engagements are structured for remote collaboration with named milestones and written acceptance criteria, regardless of client time zone.`,
  },
  {
    question: "What is enterprise product engineering?",
    answer:
      "Enterprise product engineering is the practice of taking a software product from discovery and design through implementation, release, and continuous improvement while meeting organizational constraints such as security reviews, integrations with existing systems, compliance expectations, uptime targets, and multi-team coordination. Baaz delivers enterprise product engineering as an integrated engagement spanning product strategy, UI/UX design, full-stack development, and post-launch scaling.",
  },
  {
    question:
      "How is enterprise product engineering different from staff augmentation?",
    answer:
      "Staff augmentation adds individual contributors under your day-to-day management. Baaz structures enterprise product engineering around outcome-led milestones, documented acceptance criteria, and delivery ownership for shipped increments-partnering with your product and engineering leadership rather than only filling roles.",
  },
  {
    question: "What does Baaz deliver under enterprise product engineering?",
    answer:
      "Baaz covers product strategy (research, personas, roadmapping), UI/UX design (flows, wireframes, prototypes), full-stack development (frontend, backend, web and mobile as scoped, cloud), and post-launch scaling (optimization, analytics, growth support). Typical boundaries: Baaz focuses on product software and integration layers; full SAP or Oracle ERP implementations are not Baaz's default offering unless explicitly scoped.",
  },
  {
    question: "Which industries does Baaz serve most often?",
    answer:
      "Baaz builds production software across Manufacturing, Banking and Finance (FinTech), Retail and eCommerce, Healthcare, Real Estate and Construction Tech, and Enterprise AI. Our teams specialize in regulated, operations-heavy platforms spanning predictive maintenance, real-time payments, omnichannel commerce, clinical workflows, and custom ERP systems.",
  },
  {
    question: "Does Baaz take over failing or stalled software projects?",
    answer:
      "Yes. In Baaz's active portfolio, roughly half of engagements began as mid-project takeovers-stepping in to replace or augment a prior vendor after missed milestones or quality gaps, stabilizing the codebase, and getting delivery back on track. The figure reflects Baaz's internal project classification, not an independent third-party study.",
  },
];
