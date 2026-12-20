import React from "react";
import SEO from "../components/SEO";
import { Mic, AlertOctagon, XSquare, CheckCircle, ArrowRight, Megaphone, Target, FileWarning } from "lucide-react";
import { Link } from "react-router-dom";
import BrandPattern from "../components/BrandPattern";

export default function CallForSpeakersPage() {
  return (
    <>
      <SEO 
        title="Call for Speakers | The Fail Conference" 
        description="We're looking for founders and builders to share their biggest mistakes and post-mortems."
      />
      <div className="space-y-6">
        
        {/* HERO SECTION */}
        <div className="bento-card border-[3px] border-text-main bg-accent text-white p-8 md:p-14 lg:p-20 relative flex flex-col justify-end min-h-[500px] overflow-hidden shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff]">
          <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none mix-blend-multiply">
            <Megaphone width={300} height={300} className="text-black transform -rotate-12 translate-x-12 -translate-y-8" />
          </div>
          
          <div className="relative z-10 max-w-4xl">
            <p className="font-mono font-bold uppercase tracking-widest text-black mb-4 flex items-center gap-3">
              <span className="w-3 h-3 bg-black rounded-full animate-pulse"></span>
              Applications Open: Fall 2026
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase font-black text-black leading-[0.85] drop-shadow-[4px_4px_0_#fff]">
              Call <br />
              For <br />
              Speakers.
            </h1>
            <p className="font-sans text-xl md:text-2xl mt-8 max-w-2xl font-bold leading-snug drop-shadow-md">
              We don't want your PR pitch. We don't want your success story. 
              We want the unvarnished truth about when everything burned down.
            </p>
          </div>
        </div>

        {/* EXPECTATIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bento-card bg-bg border-[3px] border-text-main p-8 md:p-12 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] flex flex-col items-start hover:bg-black hover:text-white transition-colors group">
            <XSquare className="w-12 h-12 text-accent mb-6 group-hover:text-accent" />
            <h3 className="font-display text-4xl uppercase font-black mb-4">What We Don't Want</h3>
            <ul className="space-y-4 font-mono text-muted group-hover:text-white/80">
              <li className="flex gap-3">
                <span className="text-accent font-black">×</span>
                Sales pitches masked as lessons.
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-black">×</span>
                Humble brags about how you failed into $10M ARR.
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-black">×</span>
                Generic platitudes ("Fail fast", "Embrace failure").
              </li>
            </ul>
          </div>

          <div className="bento-card bg-text-main text-bg border-[3px] border-text-main p-8 md:p-12 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] flex flex-col items-start hover:bg-accent transition-colors group">
            <CheckCircle className="w-12 h-12 text-bg mb-6" />
            <h3 className="font-display text-4xl uppercase font-black mb-4">What We Want</h3>
            <ul className="space-y-4 font-mono text-bg/80 group-hover:text-white/90">
              <li className="flex gap-3">
                <span className="font-black text-bg">✓</span>
                Detailed post-mortems of system outages or product flops.
              </li>
              <li className="flex gap-3">
                <span className="font-black text-bg">✓</span>
                Actionable steps on how exactly a decision ruined a weekend.
              </li>
              <li className="flex gap-3">
                <span className="font-black text-bg">✓</span>
                Vulnerability, accountability, and practical remediation.
              </li>
            </ul>
          </div>
        </div>

        {/* THEMES */}
        <div className="bento-card p-8 md:p-14 lg:p-20 bg-card border-[3px] border-text-main shadow-[8px_8px_0_0_#000]">
          <div className="mb-12 border-b-[3px] border-text-main pb-8">
            <h2 className="font-display text-4xl md:text-5xl uppercase font-black text-text-main">
              Desired Topics
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <AlertOctagon className="w-8 h-8 text-accent mb-4" />
              <h4 className="font-sans text-xl font-bold uppercase tracking-widest mb-2 text-text-main">Engineering Disasters</h4>
              <p className="font-mono text-muted text-sm leading-relaxed">Infrastructure meltdowns, cascading database failures, accidental data deletions, and scaling horror stories.</p>
            </div>
            <div>
              <Target className="w-8 h-8 text-text-main mb-4" />
              <h4 className="font-sans text-xl font-bold uppercase tracking-widest mb-2 text-text-main">Product Flops</h4>
              <p className="font-mono text-muted text-sm leading-relaxed">Features nobody wanted, zero-traction launches, terrible UX decisions, and completely misjudging the market.</p>
            </div>
            <div>
              <FileWarning className="w-8 h-8 text-muted mb-4" />
              <h4 className="font-sans text-xl font-bold uppercase tracking-widest mb-2 text-text-main">Business Missteps</h4>
              <p className="font-mono text-muted text-sm leading-relaxed">Terrible hiring mistakes, bad co-founder breakups, running out of runway, or getting completely out-negotiated.</p>
            </div>
          </div>
        </div>

        {/* APPLICATION FORM & CTA */}
        <div className="bento-card p-0 flex flex-col md:flex-row border-[3px] border-text-main overflow-hidden bg-bg shadow-[8px_8px_0_0_#000]">
          <div className="md:w-1/3 bg-text-main text-bg p-8 md:p-12 border-b-[3px] md:border-b-0 md:border-r-[3px] border-text-main flex flex-col justify-center">
            <Mic className="w-16 h-16 mb-6 opacity-50" />
            <h3 className="font-display text-4xl uppercase font-black mb-4">Format</h3>
            <div className="space-y-4 font-mono text-sm leading-relaxed opacity-80">
              <p><strong className="text-bg block uppercase tracking-widest mb-1">Lightnings (15 min)</strong> Quick hit of a single terrible decision.</p>
              <p><strong className="text-bg block uppercase tracking-widest mb-1">Post-Mortem (30 min)</strong> Deep dive into root cause analysis.</p>
              <p><strong className="text-bg block uppercase tracking-widest mb-1">Panel (45 min)</strong> Moderated therapy session with peers.</p>
            </div>
          </div>
          
          <div className="md:w-2/3 p-8 md:p-14 lg:p-20 flex flex-col justify-center bg-card">
            <h2 className="font-display text-4xl md:text-5xl uppercase font-black text-text-main mb-6">
              Ready to confess?
            </h2>
            <p className="font-sans text-xl font-bold text-muted mb-10 leading-relaxed max-w-lg">
              Submissions close in 30 days. We review all applications blindly to ensure the story stands on its own.
            </p>
            
            <form className="space-y-6 max-w-xl" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="font-mono text-sm uppercase tracking-widest text-text-main font-bold mb-2 block">Your Name</label>
                <input type="text" className="w-full bg-bg border-[3px] border-text-main p-4 font-sans font-bold outline-none focus:border-accent shadow-[4px_4px_0_0_#000] transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="font-mono text-sm uppercase tracking-widest text-text-main font-bold mb-2 block">Talk Title (Make it punchy)</label>
                <input type="text" className="w-full bg-bg border-[3px] border-text-main p-4 font-sans font-bold outline-none focus:border-accent shadow-[4px_4px_0_0_#000] transition-colors" placeholder="How I destroyed prod at 4PM on a Friday" />
              </div>
              <div>
                <label className="font-mono text-sm uppercase tracking-widest text-text-main font-bold mb-2 block">The Pitch (What's the lesson?)</label>
                <textarea rows={4} className="w-full bg-bg border-[3px] border-text-main p-4 font-sans font-bold outline-none focus:border-accent shadow-[4px_4px_0_0_#000] transition-colors resize-none" placeholder="We thought we were migrating gracefully. We were not..."></textarea>
              </div>
              
              <button className="bg-accent text-white w-full py-4 font-sans font-black text-xl uppercase tracking-widest hover:bg-black transition-colors border-[3px] border-transparent hover:border-text-main shadow-[4px_4px_0_0_#000] flex justify-center items-center gap-3 group mt-4">
                Submit Proposal
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </>
  );
}
