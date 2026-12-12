import HomePageClient from "../components/HomePageClient/HomePageClient";
import HomeFaqJsonLd from "../components/HomeFaqJsonLd";
import PageDatesJsonLd from "../components/PageDatesJsonLd";

export default function Home() {
  return (
    <>
      <PageDatesJsonLd
        path="/"
        name="Baaz - Product engineering & custom software"
        datePublished="2018-01-01"
      />
      <HomeFaqJsonLd />
      <HomePageClient />
    </>
  );
}
