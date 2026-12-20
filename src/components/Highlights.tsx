import React from "react";
import { Twitter, Linkedin } from "lucide-react";

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="grid md:grid-cols-2 gap-6 min-h-[500px]"
    >
      {/* Left pane: Text content */}
      <div className="bento-card p-8 md:p-14 lg:p-20 flex flex-col justify-center group relative border-[3px] border-text-main shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,1)]">
        <div className="absolute top-6 right-6 md:top-8 md:right-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            className="p-2 text-text-main hover:text-accent bg-bg/50 hover:bg-bg border border-transparent hover:border-text-main rounded-full transition-all backdrop-blur-sm"
            aria-label="Share on Twitter"
          >
            <Twitter className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-text-main hover:text-accent bg-bg/50 hover:bg-bg border border-transparent hover:border-text-main rounded-full transition-all backdrop-blur-sm"
            aria-label="Share on LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </button>
        </div>
        <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-4">
          Last Event
        </h3>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase leading-none mb-8 font-black">
          Abuja '22:
          <br /> The{" "}
          <span className="text-accent underline decoration-accent underline-offset-[12px] decoration-[6px]">
            Crash
          </span>
          .
        </h2>
        <p className="font-mono text-base mb-8 leading-relaxed text-muted">
          In September 2022, we gathered in Abuja to discuss the unspoken
          reality of the ecosystem. No pitch decks. No vanity metrics. Just
          honest conversations about what happens when the term sheet falls
          through, the product breaks, and the team walks out.
        </p>
        <div className="grid grid-cols-2 gap-6 font-mono text-sm border-t-[3px] border-text-main pt-8">
          <div>
            <span className="block text-4xl font-display text-text-main font-black mb-1">
              450+
            </span>
            <span className="uppercase text-muted font-bold tracking-tight">
              Founders in Abuja
            </span>
          </div>
          <div>
            <span className="block text-4xl font-display text-text-main font-black mb-1">
              12
            </span>
            <span className="uppercase text-muted font-bold tracking-tight">
              Shut-down stories
            </span>
          </div>
        </div>
      </div>

      {/* Right pane: Image gallery montage */}
      <div className="bento-card p-8 min-h-[400px] flex items-center justify-center relative bg-[#111]">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="font-mono text-5xl font-bold opacity-10 text-white absolute bottom-8 right-8">
          2022
        </div>

        <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-border-main z-20">
          <img
            src="/public/gallery/IMG_4919.jpg"
            alt="Conference Audience"
            className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
          />
        </div>

        <div className="absolute top-10 right-10 w-48 aspect-square rounded-2xl overflow-hidden border border-border-main z-10 hidden lg:block opacity-60 mix-blend-screen">
          <img
            src="/public/gallery/IMG_4921.jpg"
            alt="Speaker on stage"
            className="w-full h-full object-cover filter grayscale contrast-150"
          />
        </div>

        <div className="absolute bottom-10 left-10 w-40 aspect-square rounded-2xl overflow-hidden border border-border-main z-30 hidden lg:block">
          <img
            src="/public/gallery/IMG_4922.jpg"
            alt="Networking"
            className="w-full h-full object-cover filter grayscale"
          />
        </div>
      </div>
    </section>
  );
}
