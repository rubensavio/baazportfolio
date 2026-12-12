import { Urbanist, Outfit, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import "../styles/arrow-icons.scss";
import "../styles/baaz-v2-global.scss";
import { getAlternates, AREA_SERVED_COUNTRIES } from "../lib/regions";
import { getSiteUrl } from "../lib/siteUrl";
import {
  BRAND_POSITIONING_COMBINED,
  BRAND_SCOPE_LINE,
} from "../lib/brandPositioning";
import { COMPANY_SCHEMA_ADDRESSES } from "../lib/companyAddresses";
import { getContentDate } from "../lib/contentDates";
import Script from "next/script";

const baseUrl = getSiteUrl();
const homeDateModified = getContentDate("/");

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
  preload: true,
  adjustFontFallback: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
  preload: true,
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  weight: ["400", "500", "700"],
  display: "swap",
  fallback: ["Georgia", "serif"],
  preload: true,
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500"],
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
  preload: true,
  adjustFontFallback: true,
});

const ogImage = "/assets/ogdefault.png";
const gaMeasurementId = "G-FS7T05P5SN";

export const metadata = {
  metadataBase: new URL(baseUrl),
  alternates: getAlternates("/"),
  applicationName: "Baaz",
  authors: [{ name: "Baaz", url: baseUrl }],
  creator: "Baaz",
  publisher: "Baaz",
  title: `Software factory for the world | Baaz`,
  description: `Baaz is a ${BRAND_POSITIONING_COMBINED} ${BRAND_SCOPE_LINE}. Strategy, UI/UX, web, mobile & AI since 2018. Book a free call.`,
  openGraph: {
    title: `Custom Software Development & Product Engineering | Baaz`,
    description: `Enterprise software solutions, products and services.`,
    url: baseUrl,
    siteName: "Baaz",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `Baaz - ${BRAND_POSITIONING_COMBINED}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Custom Software Development & Product Engineering | Baaz`,
    description: "Enterprise software solutions, products and services.",
    images: [ogImage],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Baaz",
      alternateName: "Baaz.pro",
      legalName: "ATIIAD Technologies Pvt Ltd",
      url: baseUrl,
      mainEntityOfPage: { "@id": `${baseUrl}/#webpage` },
      image: `${baseUrl}/assets/ogdefault.png`,
      email: "support@baaz.pro",
      telephone: "+91-9986255177",
      foundingLocation: {
        "@type": "Place",
        name: "Bengaluru, Karnataka, India",
      },
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/assets/Logo.png`,
        width: 600,
        height: 60,
      },
      description: `Baaz is a ${BRAND_POSITIONING_COMBINED} ${BRAND_SCOPE_LINE}, operating since 2018 across 26+ countries. Strategy, UI/UX, full-stack web and mobile, and post-launch scaling; $2B in business value generated for customers across 10 industries. HQ in Bangalore, India; US office in Sheridan, WY.`,
      slogan: "Enterprise-grade products, without the enterprise wait.",
      foundingDate: "2018-01-01",
      founder: {
        "@type": "Person",
        "@id": `${baseUrl}/#founder`,
        name: "Chitresh Parihar",
        url: `${baseUrl}/about`,
        jobTitle: "Co-founder",
        worksFor: { "@id": `${baseUrl}/#organization` },
        sameAs: [
          "https://in.linkedin.com/company/baazpro",
          "https://x.com/baaz_hq",
        ],
      },
      address: COMPANY_SCHEMA_ADDRESSES,
      areaServed: AREA_SERVED_COUNTRIES,
      knowsAbout: [
        BRAND_POSITIONING_COMBINED,
        "Custom Software Development",
        "Enterprise Product Engineering",
        "Software Company",
        "Information Technology Services",
        "Product Engineering Studio",
        "MVP Development",
        "Digital Transformation",
        "Software Development Service",
        "Artificial Intelligence",
        "Information Technology Consulting",
        "Business Management Consulting",
        "Internet Marketing",
        "Research & Product Development",
        "Engineering Consulting",
        "Business Development",
        "Marketing Consulting",
        "Professional Services",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+91-9986255177",
          email: "support@baaz.pro",
          areaServed: AREA_SERVED_COUNTRIES,
          availableLanguage: ["en"],
          url: `${baseUrl}/get-in-touch`,
        },
      ],
      sameAs: [
        "https://in.linkedin.com/company/baazpro",
        "https://x.com/baaz_hq",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${baseUrl}/#professional-service`,
      name: `Baaz - ${BRAND_POSITIONING_COMBINED}`,
      url: baseUrl,
      mainEntityOfPage: { "@id": `${baseUrl}/#webpage` },
      image: `${baseUrl}/assets/Logo.png`,
      description: `Baaz is a ${BRAND_POSITIONING_COMBINED}. It delivers custom software development, enterprise product engineering, MVP development, and digital transformation-strategy through design, build, and launch-for startups and enterprises worldwide.`,
      serviceType: [
        BRAND_POSITIONING_COMBINED,
        "Software Company",
        "Software Development Agency",
        "Software Development Company",
        "Information Technology Services",
        "Product Engineering Studio",
        "Custom Software Development",
        "Enterprise Product Engineering",
        "MVP Development",
        "Digital Transformation",
        "Software Development Service",
        "Artificial Intelligence Company",
        "Information Technology Consultant",
        "Business Management Consultant",
        "Internet Marketing Service",
        "Research & Product Development",
        "Engineering Consultant",
        "Business Development Service",
        "Marketing Consultant",
      ],
      provider: { "@id": `${baseUrl}/#organization` },
      email: "support@baaz.pro",
      telephone: "+91-9986255177",
      foundingDate: "2018-01-01",
      founder: { "@id": `${baseUrl}/#founder` },
      sameAs: [
        "https://in.linkedin.com/company/baazpro",
        "https://x.com/baaz_hq",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering & AI Services",
        itemListElement: [
          {
            "@type": "Offer",
            url: `${baseUrl}/technologies/vision-intelligence`,
            itemOffered: {
              "@type": "Service",
              name: "Vision Intelligence Platform",
              description: "Computer vision systems for object detection, defect inspection, OCR, and edge vision deployment.",
              url: `${baseUrl}/technologies/vision-intelligence`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
          {
            "@type": "Offer",
            url: `${baseUrl}/technologies/llm-fine-tuning`,
            itemOffered: {
              "@type": "Service",
              name: "LLM Fine-Tuning",
              description: "Custom fine-tuning of open-weight language models with LoRA, QLoRA, and domain evaluation harnesses.",
              url: `${baseUrl}/technologies/llm-fine-tuning`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
          {
            "@type": "Offer",
            url: `${baseUrl}/technologies/application-modernization`,
            itemOffered: {
              "@type": "Service",
              name: "Application Modernization",
              description: "Enterprise application modernization across web, mobile, CMS, cloud databases, and legacy architectures.",
              url: `${baseUrl}/technologies/application-modernization`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
          {
            "@type": "Offer",
            url: `${baseUrl}/technologies/digital-process-automation`,
            itemOffered: {
              "@type": "Service",
              name: "Digital Process Automation",
              description: "Workflow automation and agentic AI orchestration for faster enterprise operations and decisioning.",
              url: `${baseUrl}/technologies/digital-process-automation`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
          {
            "@type": "Offer",
            url: `${baseUrl}/technologies/digital-supply-chain`,
            itemOffered: {
              "@type": "Service",
              name: "Digital Supply Chain",
              description: "Connected supply chain platforms for real-time visibility, logistics coordination, and demand planning.",
              url: `${baseUrl}/technologies/digital-supply-chain`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
          {
            "@type": "Offer",
            url: `${baseUrl}/erp`,
            itemOffered: {
              "@type": "Service",
              name: "ERPs & CRMs",
              description: "Custom enterprise resource planning and CRM platforms tailored to industry-specific workflows.",
              url: `${baseUrl}/erp`,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          },
        ],
      },
      priceRange: "$$$",
      areaServed: AREA_SERVED_COUNTRIES,
      address: COMPANY_SCHEMA_ADDRESSES,
    },
    {
      "@type": "WebPage",
      "@id": `${baseUrl}/#webpage`,
      url: baseUrl,
      name: `Custom Software Development & Product Engineering | Baaz`,
      description: `Baaz is a ${BRAND_POSITIONING_COMBINED} ${BRAND_SCOPE_LINE}. Strategy, UI/UX, web, mobile & AI since 2018.`,
      datePublished: "2018-01-01",
      dateModified: homeDateModified,
      author: { "@id": `${baseUrl}/#organization` },
      publisher: { "@id": `${baseUrl}/#organization` },
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: { "@id": `${baseUrl}/#organization` },
      mainEntity: { "@id": `${baseUrl}/#organization` },
      mainEntityOfPage: `${baseUrl}/`,
      breadcrumb: { "@id": `${baseUrl}/#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${baseUrl}/assets/ogdefault.png`,
        width: 1200,
        height: 630,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".home-hero-headline",
          ".home-hero-sub",
          ".home-trusted-intro",
          ".faq-question-text",
          ".faq-answer-text",
        ],
      },
      inLanguage: "en",
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Baaz",
      publisher: { "@id": `${baseUrl}/#organization` },
      description: `Baaz (${new URL(baseUrl).hostname}) is a ${BRAND_POSITIONING_COMBINED} for product teams worldwide, also described as a software company and IT services firm focused on enterprise product engineering.`,
      datePublished: "2018-01-01",
      dateModified: homeDateModified,
      copyrightHolder: { "@id": `${baseUrl}/#organization` },
      copyrightYear: 2018,
      inLanguage: "en",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${baseUrl}/blog?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ContactPage",
      "@id": `${baseUrl}/get-in-touch/#webpage`,
      url: `${baseUrl}/get-in-touch`,
      name: "Contact Baaz",
      description:
        "Contact Baaz for custom software development, enterprise product engineering, AI/ML solutions, and project consultations.",
      datePublished: "2018-01-01",
      dateModified: homeDateModified,
      inLanguage: "en",
      publisher: { "@id": `${baseUrl}/#organization` },
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: { "@id": `${baseUrl}/#organization` },
      mainEntity: { "@id": `${baseUrl}/#organization` },
      mainEntityOfPage: `${baseUrl}/get-in-touch`,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${baseUrl}/assets/ogdefault.png`,
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "SiteNavigationElement",
      "@id": `${baseUrl}/#site-navigation`,
      name: "Main Navigation",
      description: "Primary navigation links across Baaz services, case studies, blog, enterprise solutions, and contact.",
      url: baseUrl,
      hasPart: [
        {
          "@type": "SiteNavigationElement",
          name: "About",
          description: "About Baaz, engineering leadership, and global delivery model.",
          url: `${baseUrl}/about`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "Services",
          description: "Custom software development, AI engineering, and enterprise product services.",
          url: `${baseUrl}/services`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "Case Studies",
          description: "Real-world engineering outcomes across FinTech, manufacturing, retail, and healthcare.",
          url: `${baseUrl}/case-studies`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "Blog",
          description: "Technical insights on software architecture, AI engineering, and product delivery.",
          url: `${baseUrl}/blog`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "Enterprise",
          description: "Enterprise-scale product engineering and digital transformation.",
          url: `${baseUrl}/enterprise`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "ERP Solutions",
          description: "Custom ERP and CRM software platforms built for operational workflows.",
          url: `${baseUrl}/erp`,
        },
        {
          "@type": "SiteNavigationElement",
          name: "Get in Touch",
          description: "Contact Baaz or book a consultation with engineering leadership.",
          url: `${baseUrl}/get-in-touch`,
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  const gtagScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${gaMeasurementId}');
  `;

  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${outfit.variable} ${playfair.variable} ${inter.variable}`}
    >
      <head>
        <link
          rel="sitemap"
          type="application/xml"
          title="Sitemap"
          href="/sitemap.xml"
        />
        <Script
          id="ga-gtag-src"
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        />
        <Script id="ga-gtag-init" strategy="lazyOnload">
          {gtagScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
