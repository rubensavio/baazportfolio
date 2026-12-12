import { HOME_FAQ_ITEMS } from "../lib/homeFaq";
import { getSiteUrl } from "../lib/siteUrl";

const baseUrl = getSiteUrl();

export default function HomeFaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    url: baseUrl,
    inLanguage: "en",
    isPartOf: { "@id": `${baseUrl}/#webpage` },
    author: { "@id": `${baseUrl}/#organization` },
    mainEntity: HOME_FAQ_ITEMS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
