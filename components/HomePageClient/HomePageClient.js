"use client";

import Link from "next/link";
import ClientNavbar from "../ClientNavbar/ClientNavbar";
import HomeHero from "../Home/HomeHero";
import HomeBrands from "../Home/HomeBrands";
import HomeWork from "../Home/HomeWork";
import HomeServices from "../Home/HomeServices";
import HomeIndustriesBento from "../Home/HomeIndustriesBento";
import HomeImpact from "../Home/HomeImpact";
import HomeWhyBaaz from "../Home/HomeWhyBaaz";
import HomeStats from "../Home/HomeStats";
import HomeTestimonials from "../Home/HomeTestimonials";
import HomeCTA from "../Home/HomeCTA";
import HomeFaq from "../HomeFaq/HomeFaq";
import Footer from "../Footer/Footer";
import "./HomePageClient.scss";

const SECTION_ANCHORS = [
  { label: "Trusted by", href: "#home-trusted-heading" },
  { label: "Selected work", href: "#work" },
  { label: "What we do", href: "#home-services-heading" },
  { label: "Industries", href: "#home-ind-heading" },
  { label: "Impact", href: "#home-impact-heading" },
  { label: "Why Baaz", href: "#home-why-heading" },
  { label: "Testimonials", href: "#home-testimonials-heading" },
  { label: "FAQ", href: "#faq-heading" },
  { label: "Book a call", href: "#home-cta-heading" },
];

export default function HomePageClient() {
  return (
    <div className="baaz-v2 home-v2">
      <ClientNavbar />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <div className="home-index-bar">
          <div className="home-wrap home-index-inner">
            <nav aria-label="Breadcrumb" className="home-breadcrumb">
              <ol>
                <li>
                  <Link href="/" aria-current="page">
                    Home
                  </Link>
                </li>
              </ol>
            </nav>
            <nav aria-label="On this page" className="home-toc">
              <span className="home-toc-label">On this page</span>
              <ul className="home-toc-list">
                {SECTION_ANCHORS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <HomeBrands />
        <HomeWork />
        <hr className="home-rule" />
        <HomeServices />
        <HomeIndustriesBento />
        <HomeImpact />
        <HomeWhyBaaz />
        <HomeStats />
        <HomeTestimonials />
        <HomeFaq />
        <HomeCTA />
      </main>
      <Footer />
    </div>
  );
}
