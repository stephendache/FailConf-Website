import React from "react";
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import Testimonials from "../components/Testimonials";
import Sponsors from "../components/Sponsors";
import StorySubmission from "../components/StorySubmission";
import Venue from "../components/Venue";
import Speakers from "../components/Speakers";
import BrandPattern from "../components/BrandPattern";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <>
      <SEO />
      <div className="space-y-6">
        <Hero />
        <div className="bento-card p-8 md:p-14 lg:p-20 bg-accent text-text-main border-[3px] border-text-main relative overflow-hidden shadow-[8px_8px_0_0_#000000] dark:shadow-[8px_8px_0_0_#ffffff]">
          <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-5xl uppercase font-black mb-4 tracking-tight">
              You are not alone.
            </h2>
            <p className="font-sans text-xl max-w-2xl font-bold opacity-90 leading-relaxed">
              A conference where founders, builders, and innovators share real
              stories of failure, lessons learned, and how they rebuilt stronger.
            </p>
          </div>
        </div>
        <Speakers />
        <Highlights />
        <Sponsors />
        <Testimonials />
        <Venue />
        <StorySubmission />
      </div>
    </>
  );
}
