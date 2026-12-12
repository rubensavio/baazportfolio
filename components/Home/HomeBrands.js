"use client";

import Reveal from "./Reveal";
import { BRANDS, TRUSTED_BY } from "../../lib/brandsData";

const durationPerLogoSec = 3;
const animationDurationSec = BRANDS.length * durationPerLogoSec;

export default function HomeBrands() {
  const { heading, intro, tagline, footer, pillars } = TRUSTED_BY;
  const duplicatedBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="home-section home-trusted-section" aria-labelledby="home-trusted-heading">
      <div className="home-wrap">
        <Reveal className="home-trusted-header">
          <h2 id="home-trusted-heading">{heading}</h2>
          <p className="home-trusted-intro">{intro}</p>
          <p className="home-trusted-tagline">{tagline}</p>
        </Reveal>
      </div>

      <div className="home-brands">
        <div className="home-brands-wrap">
          <div
            className="home-brands-track"
            style={{
              "--count": BRANDS.length,
              "--duration": `${animationDurationSec}s`,
            }}
          >
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand.id}-${index}`}
                className={`home-brand-logo${brand.large ? " home-brand-logo--large" : ""}`}
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="home-brand-logo-img"
                  width={187}
                  height={brand.large ? 60 : 40}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="home-wrap">
        <div className="home-trusted-pillars">
          {pillars.map((p) => (
            <div key={p.title} className="home-trusted-pillar">
              <p dangerouslySetInnerHTML={{ __html: p.text }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
