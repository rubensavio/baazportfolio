import HomePageClient from "../components/HomePageClient/HomePageClient";
import HomeFaqJsonLd from "../components/HomeFaqJsonLd";
import { BreadcrumbScript } from "../lib/breadcrumbSchema";
import { getContentDate } from "../lib/contentDates";
import { getSiteUrl } from "../lib/siteUrl";
import {
  BRAND_POSITIONING_COMBINED,
  BRAND_SCOPE_LINE,
} from "../lib/brandPositioning";

const baseUrl = getSiteUrl();
const homeDateModified = getContentDate("/");
const homeTitle = "Baaz | Custom Software & Enterprise Product Engineering";
const homeDescription = `Baaz is a ${BRAND_POSITIONING_COMBINED} ${BRAND_SCOPE_LINE}. Strategy, UI/UX, web, mobile & AI since 2018. Book a free call.`;

export const metadata = {
  title: homeTitle,
  description: homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: baseUrl,
    siteName: "Baaz",
    images: [
      {
        url: "/assets/ogdefault.png",
        width: 1200,
        height: 630,
        alt: `Baaz - ${BRAND_POSITIONING_COMBINED}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/assets/ogdefault.png"],
  },
  other: {
    "article:published_time": "2018-01-01",
    "article:modified_time": homeDateModified,
    "last-modified": homeDateModified,
    date: homeDateModified,
  },
};

export default function Home() {
  return (
    <>
      <BreadcrumbScript items={[{ name: "Home", url: "/" }]} />
      <HomeFaqJsonLd />
      <HomePageClient />
    </>
  );
}
