import React from "react";
import SEO from "../components/SEO";
import About from "../components/About";
import BrandPattern from "../components/BrandPattern";

export default function AboutPage() {
        return (
    <>
      <SEO title="About | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main mb-6 tracking-tight">
            The Manifesto
          </h1>
          <p className="font-mono text-lg text-muted max-w-3xl leading-relaxed">
            FailConference was born out of frustration with the prevailing
            narrative in the startup ecosystem. Every day we read press releases
            about funding rounds, hockey-stick growth, and unicorn valuations.
            What we don't read about is the 90% of startups that silently shut
            down, the founders burning out, and the catastrophic product
            launches.
          </p>
        </div>
      </div>

      <About />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bento-card p-8 md:p-12 bg-card">
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-6">
            Our Mission
          </h2>
          <p className="font-sans text-lg text-text-main leading-relaxed">
            To destigmatize failure in the African tech ecosystem. We believe
            that by openly discussing our mistakes, we can save the next
            generation of founders from making them. We want to replace the
            toxic culture of "fake it till you make it" with "fail, learn, and
            iterate."
          </p>
        </div>
        <div className="bento-card p-8 md:p-12 bg-card">
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-6">
            Who Should Attend?
          </h2>
          <ul className="space-y-4 font-mono text-text-main text-sm">
            <li className="flex gap-4 items-start">
              <span className="text-accent font-bold">01</span>{" "}
              <span>
                Early-stage founders grappling with product-market fit.
              </span>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-accent font-bold">02</span>{" "}
              <span>Developers dealing with scaling issues and tech debt.</span>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-accent font-bold">03</span>{" "}
              <span>
                Investors wanting to understand root causes of portfolio death.
              </span>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-accent font-bold">04</span>{" "}
              <span>
                Anyone tired of typical motivational tech conferences.
              </span>
            </li>
          </ul>
        </div>
      </div>
        </div>
    </>
  );
}
