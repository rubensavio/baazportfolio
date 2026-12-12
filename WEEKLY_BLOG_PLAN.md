# Baaz Weekly Blog Content Plan (12-Week Editorial Calendar)

**Cadence:** 1 flagship blog post per week (`lib/blogPosts/<slug>.js` + `lib/blogData.js`)  
**Standards:** Author per [BLOG_WRITING_FRAMEWORK.md](./BLOG_WRITING_FRAMEWORK.md) & [PAGE_OPTIMIZATION_FRAMEWORK.md](./PAGE_OPTIMIZATION_FRAMEWORK.md)  
**Mandatory Quality Gates (§5a):** `humanizer` skill pass → `npm run sentence-audit` → `npm run meta-audit` → `npm run content-dates`

---

## 1. Competitor & Market Research Summary (Late 2026)

### What Competitors Are Publishing
Across digital product engineering consultancies (**Thoughtworks**, **Simform**, **Netguru**, **LeewayHertz**, **BairesDev**, **ValueCoders**, **10Pearls**, **Turing**) and computer vision platforms (**Roboflow**, **LandingAI**), blog demand has moved away from generic "What is AI?" explainers toward **production engineering, governance, and architectural trade-offs**:

1. **Agentic AI & MCP Integration (Thoughtworks, Simform, LeewayHertz, Microsoft/ERP ecosystems):**  
   Moving from chat UIs to bounded multi-agent workflows connected to systems of record (SAP, NetSuite, custom ERPs) via **Model Context Protocol (MCP)** — with emphasis on write-controls, RBAC, and "shadow agent" risk.
2. **Legacy Modernization via Incremental Slicing (Simform, Thoughtworks):**  
   Replacing risky full rewrites with Strangler Fig + automated test harnesses + AI-assisted mechanical refactoring while keeping humans in charge of domain logic.
3. **"Vibe Coding Hangover" & Cognitive Debt (ValueCoders, BairesDev, Thoughtworks):**  
   Re-architecting AI-generated prototypes and fast MVPs that hit scaling, security, and maintainability walls after 3–6 months — plus fixing the QA/code-review bottleneck when code generation outpaces verification.
4. **Eval-Driven Development (EDD) & Production AI Guardrails (BairesDev, LangChain, Netguru):**  
   Replacing ad-hoc prompt tweaking with automated evaluation suites, latency budgets, fallback behavior, and agent sandboxing.
5. **Edge Vision, Anomaly Inspection & Multimodal Document AI (Roboflow, LandingAI):**  
   Running quantized models (ONNX/TensorRT, Jetson, DeepStream) on factory lines, and choosing between classical OCR and Vision-Language Models (VLMs) with strict JSON schema validation and human review queues.

---

## 2. Baaz Content Gap Audit

We currently have **23 live blog posts** (`lib/blogData.js` + `lib/blogPosts/`), heavily concentrated in:
- Agency selection / MVP scoping / diligence (`thoughtworks-alternatives`, `how-to-scope-mvp-that-ships`, `technical-due-diligence-custom-software`)
- Agent memory / Suprflo / RAG vs fine-tuning (`fine-tuning-vs-rag`, `why-ai-agents-need-bi-temporal-memory-architecture`, `beam-memory-benchmark-for-ai-agents`)
- Data annotation / Payana foundations (`automated-data-labeling`, `how-to-choose-dataset-format`, `what-is-semantic-segmentation`, `use-of-ai-in-computer-vision`)

### High-Value Uncovered Gaps Matched to Baaz Pages
- `/enterprise` & `/erp/*`: No onsite blog on **Legacy Modernization (Rebuild vs Re-platform vs Strangler Fig)** or **MCP for ERP integration**.
- `/services/ai-solution` & `/technologies/agentic-ai`: No dedicated guide on **AI PoC to Production / Eval-Driven Development** or **AI Governance & Workflow Rollback**.
- `/technologies/edge-vision-deployment`, `/technologies/defect-quality-detection`, `/technologies/ocr-document-vision`, `/technologies/object-detection-tracking`: Newly built pages with **zero supporting cluster blog posts**.
- `/technologies/llm-fine-tuning`: No deep dive on **On-Premise / Air-Gapped Open-Weight Fine-Tuning (LoRA/QLoRA)**.
- `/services/mobile-app`: No modern 2026 **Flutter vs React Native** comparison post.
- Custom software & scaling BoFU: No post capturing the massive 2026 search surge around **hardening AI-generated ("vibe-coded") MVPs** for production scale and **QA/cognitive debt**.

---

## 3. Weekly Editorial Plan (1 Blog / Week)

### Month 1: High-Intent Buyer & Trending Production Engineering

| Week | Status | Topic & Working Title | Target Slug | Primary Keyword / Intent | Author | Internal Link Targets |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Week 1** | `[x]` | **Legacy Modernization: Rebuild vs Re-Platform vs Strangler Fig** *(adapts & expands off-site draft `guest-article-1-legacy-modernization.md` for baaz.pro)* | `legacy-modernization-rebuild-vs-strangler-fig` | `legacy modernization` / `strangler fig pattern` (Commercial / Decision) | **Chitresh** | `/enterprise`, `/erp`, `/technologies/application-modernization`, `/blog/technical-due-diligence-custom-software`, `/blog/reference-architecture-b2b-saas` |
| **Week 2** | `[ ]` | **Hardening Vibe-Coded MVPs: How to Turn an AI-Built Prototype Into Production Software** | `scaling-ai-built-mvp-production-software` | `scale ai prototype to production` / `production mvp architecture` (BoFU / Engineering) | **Chitresh** | `/services/web-development`, `/blog/technical-due-diligence-custom-software`, `/blog/how-to-scope-mvp-that-ships`, `/blog/reference-architecture-b2b-saas` |
| **Week 3** | `[ ]` | **From AI PoC to Production: An Eval-Driven Engineering Checklist** *(merges `guest-article-2-ai-poc-to-production.md` + 2026 Eval-Driven Development & sandboxing trends)* | `ai-poc-to-production-engineering-checklist` | `ai poc to production` / `llm evaluation production` (Technical / BoFU) | **Sanjay** | `/services/ai-solution`, `/technologies/agentic-ai`, `/blog/slos-error-budgets-reliability`, `/blog/fine-tuning-vs-rag` |
| **Week 4** | `[ ]` | **Connecting AI Agents to Legacy ERPs With MCP (Without Breaking Compliance)** | `mcp-integration-legacy-erp-ai-agents` | `mcp legacy erp integration` / `enterprise ai agent architecture` (Architecture / Trending) | **Ruben** | `/erp`, `/technologies/agentic-ai`, `/technologies/digital-process-automation`, `/blog/reliable-data-integration-events-cdc-outbox` |

---

### Month 2: Vision Intelligence & Private AI Cluster (Supporting New Tech Pages)

| Week | Status | Topic & Working Title | Target Slug | Primary Keyword / Intent | Author | Internal Link Targets |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Week 5** | `[ ]` | **Edge Vision Deployment: Benchmarks, INT8 Quantisation, and Multi-Stream Reality** | `edge-vision-deployment-benchmarks-quantisation` | `edge vision deployment` / `tensorrt int8 jetson` (Technical Guide) | **Sanjay** | `/technologies/edge-vision-deployment`, `/technologies/vision-intelligence`, `/work1`, `/blog/use-of-ai-in-computer-vision` |
| **Week 6** | `[ ]` | **Vision-Language Models vs Classical OCR for Schema-Validated Document Extraction** | `vlm-vs-classical-ocr-document-extraction` | `vlm vs ocr` / `document extraction schema validation` (Comparison / GEO) | **Sanjay** | `/technologies/ocr-document-vision`, `/services/ai-solution`, `/blog/fine-tuning-vs-rag` |
| **Week 7** | `[ ]` | **Automated Defect Detection From Good Parts Alone: When Anomaly Models Beat Classifiers** | `automated-defect-detection-anomaly-models` | `automated visual defect detection` / `anomaly detection manufacturing` (Industry / Technical) | **Ruben** | `/technologies/defect-quality-detection`, `/industry/manufacturing`, `/work1`, `/blog/automated-data-labeling` |
| **Week 8** | `[ ]` | **Private Open-Weight LLM Fine-Tuning (LoRA & QLoRA) for Regulated Enterprises** | `private-open-weight-llm-fine-tuning-enterprise` | `on premise llm fine tuning` / `qlora enterprise security` (Technical / Compliance) | **Sanjay** | `/technologies/llm-fine-tuning`, `/industry/healthcare`, `/industry/fintech`, `/blog/fine-tuning-vs-rag` |

---

### Month 3: Mobile, Multi-Object Vision, Governance & Engineering Velocity

| Week | Status | Topic & Working Title | Target Slug | Primary Keyword / Intent | Author | Internal Link Targets |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Week 9** | `[ ]` | **Flutter vs React Native in 2026: Choosing the Right Stack for B2B and Consumer Apps** | `flutter-vs-react-native-b2b-apps` | `flutter vs react native 2026` (Comparison / Mobile BoFU) | **Laxman** | `/services/mobile-app`, `/services/ui-ux-design`, `/blog/how-to-scope-mvp-that-ships` |
| **Week 10** | `[ ]` | **Multi-Object Tracking at the Edge: Handling Occlusion, Crowding, and Camera Geometry** | `multi-object-tracking-edge-video-analytics` | `multi object tracking production` / `bytetrack vs botsort` (Technical Guide) | **Sanjay** | `/technologies/object-detection-tracking`, `/technologies/vision-intelligence/case-studies`, `/blog/use-of-ai-in-computer-vision` |
| **Week 11** | `[ ]` | **AI in Production Governance: Workflow Owners, Shadow Agents, and Rollback Plans** | `ai-production-governance-owners-rollback` | `enterprise ai governance` / `ai rollback plan` (Buyer / Leadership) | **Chitresh** | `/services/ai-solution`, `/services/product-strategy`, `/blog/how-to-build-ai-powered-product` |
| **Week 12** | `[ ]` | **Preventing Cognitive Debt: Code Review and QA Guardrails for AI-Accelerated Teams** | `preventing-cognitive-debt-ai-code-review-qa` | `ai cognitive debt` / `code review bottleneck ai` (Engineering Leadership) | **Laxman** | `/services/web-development`, `/blog/product-engineering-process-for-enterprises`, `/blog/technical-due-diligence-custom-software` |

---

## 4. Per-Week Execution Workflow

For each weekly post:
1. **Research & SERP check:** Confirm target query intent, H2 coverage, and comparison table structure.
2. **Draft module:** Create `lib/blogPosts/<slug>.js` following the `BLOG_WRITING_FRAMEWORK.md` contract (`contentType`, `metaTitle`, `metaDescription`, `title`, `directAnswer`, `intro`, `sections[]` with ≥1 comparison table + Limitations H2, `faqs[]`, `datePublished`, `dateModified`).
3. **Register routes & links:**
   - Export & register in `lib/blogData.js`
   - Add contextual links in `lib/blogRelatedInternalLinks.js`
   - Add entry to `public/llms.txt` and `public/llms-full.txt`
4. **Run Section 5a Quality Gates:**
   - Run `humanizer` skill over all prose (`directAnswer`, `intro`, `sections`, `faqs`)
   - Run `npm run sentence-audit` (target average ~20 words, keep >30-word sentences rare)
   - Run `npm run meta-audit` (`metaTitle` ≤60 chars, `metaDescription` 150–160 chars)
   - Run `npm run content-dates` to update `lib/contentDates.json`
5. **Update tracker:** Mark the week `[x]` above and cross-link from `LINKEDIN_MONTHLY_CONTENT_PLAN.md` and `visibility-plan-wiki-gbp-linkedin.md`.
