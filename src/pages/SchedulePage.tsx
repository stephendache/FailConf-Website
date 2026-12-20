import React from "react";
import SEO from "../components/SEO";
import Schedule from "../components/Schedule";
import BrandPattern from "../components/BrandPattern";

export default function SchedulePage() {
        return (
    <>
      <SEO title="Schedule | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-6 md:p-12 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-6xl uppercase font-bold text-text-main tracking-tight">
            The Agenda
          </h1>
          <p className="font-mono text-muted mt-4 max-w-xl">
            Two days of honest conversations, tough questions, and actionable
            takeaways.
          </p>
        </div>
      </div>
      <Schedule />
        </div>
    </>
  );
}
