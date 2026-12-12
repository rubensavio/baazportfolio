import { getSiteUrl } from "./siteUrl";

const baseUrl = getSiteUrl();

export function buildBreadcrumbSchema(items) {
  const lastUrl = items?.[items.length - 1]?.url;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(lastUrl
      ? { "@id": `${baseUrl}${lastUrl === "/" ? "" : lastUrl}/#breadcrumb` }
      : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url && { item: `${baseUrl}${item.url}` }),
    })),
  };
}

export function BreadcrumbScript({ items }) {
  const schema = buildBreadcrumbSchema(items);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
