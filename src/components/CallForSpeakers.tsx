import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BrandPattern from "./BrandPattern";

export default function CallForSpeakers() {
  return (
    <div className="bento-card p-8 md:p-14 lg:p-20 bg-card border-accent border-[3px] relative overflow-hidden shadow-[8px_8px_0_0_#E50C0A] mb-8">
      <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
      <div className="max-w-3xl relative z-10">
        <h2 className="font-display text-4xl md:text-5xl uppercase font-black mb-6 text-text-main">
          Have a spectacular failure to share?
        </h2>
        <p className="font-mono text-lg text-text-main font-bold opacity-80 mb-8 leading-relaxed">
          We are currently looking for speakers for our Fall 2026 event. We
          don't want your success story. We want your "how I accidentally
          deleted the production database" story.
        </p>
        <Link to="/call-for-speakers" className="inline-flex bg-accent text-white px-8 py-3 font-sans font-black uppercase tracking-widest hover:bg-black transition-colors items-center gap-2 group border-2 border-transparent hover:border-text-main">
          Apply to Speak
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
