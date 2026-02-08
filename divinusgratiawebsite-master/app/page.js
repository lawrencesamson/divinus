"use client";

import FinalCTA from "@/components/sections/final-cta";
import Hero from "@/components/sections/hero";
import ServiceOverview from "@/components/sections/service-overview";
import TestimonialSection from "@/components/sections/testimonial";
import TrustBadges from "@/components/sections/trust-badge";

const HomePage = () => {
  return (
    <div className="">
      <Hero />
      <TrustBadges />
      <ServiceOverview />
      <TestimonialSection />
      <FinalCTA />
    </div>
  );
};

export default HomePage;
