import React from "react";
import { Link } from "react-router-dom";
import { Mic, BookOpen, AlertOctagon, ArrowRight } from "lucide-react";

export default function StorySubmission() {
  return (
    <section className="bento-card border-[3px] border-text-main bg-bg overflow-hidden relative group p-0 flex flex-col md:flex-row shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff]">
      {/* Graphic / Headline Side */}
      <div className="md:w-5/12 bg-accent text-white p-10 md:p-14 relative flex flex-col justify-between border-b-[3px] md:border-b-0 md:border-r-[3px] border-text-main">
        <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none">
          <AlertOctagon width={200} height={200} className="text-black" />
        </div>
        
        <div className="relative z-10 mb-12">
          <h2 className="font-display text-6xl md:text-7xl uppercase font-black text-black leading-[0.9] drop-shadow-[3px_3px_0_#fff]">
            Spill <br/>
            The <br/>
            Failure.
          </h2>
        </div>

        <div className="relative z-10 font-mono text-sm font-bold uppercase tracking-widest text-black mt-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>
            Open for Submissions
          </div>
        </div>
      </div>

      {/* Content / Options Side */}
      <div className="md:w-7/12 flex flex-col bg-card">
        <div className="p-10 md:p-14 mb-auto">
          <p className="font-sans text-2xl font-bold text-text-main mb-6 leading-snug">
            The best lessons come from the hardest moments. 
            Don't hide your biggest failure—share it.
          </p>
          <p className="font-mono text-muted text-lg leading-relaxed mb-8">
            Whether you're ready to take the mic on the main stage or prefer to submit an anonymous post-mortem, your story could be exactly what another builder needs to hear right now. 
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-text-main text-bg px-8 py-4 font-sans font-black text-xl uppercase tracking-widest hover:bg-accent hover:text-white transition-colors border-[3px] border-text-main shadow-[4px_4px_0_0_#000] group/btn"
          >
            Submit Your Story
            <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="flex w-full mt-auto border-t-[3px] border-text-main divide-x-[3px] divide-text-main bg-bg">
          <div className="w-1/2 p-6 flex flex-col items-center text-center space-y-3 hover:bg-accent hover:text-white transition-colors *:transition-colors">
            <Mic className="w-8 h-8 text-text-main group-hover:text-inherit" />
            <span className="font-sans font-bold uppercase text-text-main group-hover:text-inherit">Speak on Stage</span>
          </div>
          <div className="w-1/2 p-6 flex flex-col items-center text-center space-y-3 hover:bg-text-main hover:text-bg transition-colors *:transition-colors">
            <BookOpen className="w-8 h-8 text-muted group-hover:text-inherit" />
            <span className="font-sans font-bold uppercase text-text-main group-hover:text-inherit">Share Anonymously</span>
          </div>
        </div>
      </div>
    </section>
  );
}
