import React from "react";
import SEO from "../components/SEO";
import Speakers from "../components/Speakers";
import CallForSpeakers from "../components/CallForSpeakers";
import BrandPattern from "../components/BrandPattern";

export default function SpeakersPage() {
        return (
    <>
      <SEO title="Speakers | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main tracking-tight">
            Those Who Survive
          </h1>
          <p className="font-mono text-muted mt-6 max-w-xl text-lg">
            Hear from founders, engineers, and product leaders who lived through
            the worst-case scenarios and came out the other side.
          </p>
        </div>
      </div>
      <Speakers />
      <CallForSpeakers />
        </div>
    </>
  );
}
