import React from "react";

export default function About() {
  return (
    <section id="about" className="bento-card p-8 md:p-14 lg:p-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] uppercase leading-none tracking-tighter mb-8 font-black">
            The anti-
            <br />
            motivational
            <br />
            <span className="text-accent">conference.</span>
          </h2>
          <p className="font-mono text-lg text-muted mb-6 leading-relaxed">
            We've had enough of survivorship bias. At FailConference, we don't
            do "crushing it" and we don't glorify the hustle.
          </p>
          <p className="text-base md:text-lg mb-8 leading-relaxed font-sans text-text-main/80">
            <strong className="font-black text-text-main">
              “A conference where founders, builders, and innovators share real
              stories of failure, lessons learned, and how they rebuilt
              stronger.”
            </strong>{" "}
            We're bringing together founders, developers, and investors in the
            African ecosystem to openly discuss failed launches, bad hiring,
            funding mistakes, product-market fit illusions, and recovery after
            setbacks.
          </p>
          <div className="border-[3px] border-text-main bg-card text-accent px-6 py-4 rounded-xl inline-block mt-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,1)]">
            <span className="font-sans font-black text-2xl uppercase tracking-widest">
              No PR Spin. Just Truth.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-square bg-bg rounded-2xl border border-border-main p-6 flex flex-col justify-between">
            <span className="font-mono text-4xl text-muted font-bold opacity-30">
              01
            </span>
            <span className="font-sans font-black text-xl uppercase">
              Failed Launches
            </span>
          </div>
          <div className="aspect-square bg-card rounded-2xl border border-border-main p-6 flex flex-col justify-between">
            <span className="font-mono text-4xl text-accent font-bold opacity-30">
              02
            </span>
            <span className="font-sans font-black text-xl uppercase">
              Bad Hiring
            </span>
          </div>
          <div className="aspect-square bg-accent text-bg rounded-2xl border border-accent p-6 flex flex-col justify-between relative overflow-hidden">
            <span className="absolute inset-0 flex items-center justify-center opacity-10 font-bold text-[10rem]">
              !
            </span>
            <span className="font-mono text-4xl opacity-50 font-bold relative z-10">
              03
            </span>
            <span className="font-sans font-black text-xl uppercase relative z-10">
              Burnout
            </span>
          </div>
          <div className="aspect-square bg-card rounded-2xl border border-border-main p-6 flex flex-col justify-between">
            <span className="font-mono text-4xl text-muted font-bold opacity-30">
              04
            </span>
            <span className="font-sans font-black text-xl uppercase">
              Pivots
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
