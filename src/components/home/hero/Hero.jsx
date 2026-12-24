"use client";

import { useRef } from "react";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroBackground from "./HeroBackground";
import CompanyLogos from "./CompanyLogos";
import Section from "../../section/Section";

function Hero({ products, discounted }) {
  const parallaxRef = useRef(null);

  return (
    <Section
      className="pt-[6.5rem] -mt-[5.25rem]"
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings
      id="hero"
    >
      <div
        className="max-w-[77.5rem] mx-auto px-5 md:px-10 lg:px-15 xl:max-w-[87.5rem] relative"
        ref={parallaxRef}
      >
        <HeroContent />

        <HeroImage products={products} discounted={discounted} />

        <HeroBackground parallaxRef={parallaxRef} />

        <CompanyLogos className="hidden relative z-10 mt-20 lg:block" />
      </div>
    </Section>
  );
}

export default Hero;
