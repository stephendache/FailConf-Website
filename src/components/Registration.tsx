import React from "react";

export default function Registration() {
  return (
    <section id="register" className="grid grid-cols-1 gap-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-accent text-bg col-span-1 border-[3px] border-text-main shadow-[8px_8px_0_0_#000]">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-4 max-w-2xl font-black">
          Claim Your Seat.
        </h2>
        <p className="font-mono text-lg mb-10 max-w-xl font-bold opacity-80">
          LIMITED TICKETS FOR EARLY-STAGE FOUNDERS
        </p>

        <form
          className="space-y-6 max-w-xl relative z-10"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block font-sans text-sm uppercase font-black mb-2">
              Full Name
            </label>
            <input
              type="text"
              className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 dark:focus:ring-white/20 transition-all font-mono shadow-[4px_4px_0_0_#000]"
              placeholder="JOHN DOE"
            />
          </div>

          <div>
            <label className="block font-sans text-sm uppercase font-black mb-2">
              Email Address
            </label>
            <input
              type="email"
              className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 dark:focus:ring-white/20 transition-all font-mono shadow-[4px_4px_0_0_#000]"
              placeholder="HELLO@STARTUP.COM"
            />
          </div>

          <div>
            <label className="block font-sans text-sm uppercase font-black mb-2">
              Your Biggest Failure
            </label>
            <textarea
              className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 dark:focus:ring-white/20 transition-all font-mono min-h-[120px] shadow-[4px_4px_0_0_#000]"
              placeholder="I SPENT ALL MY SEED FUNDING ON BILLBOARDS..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-text-main text-bg p-4 font-sans font-black text-xl uppercase rounded-none hover:opacity-90 transition-opacity border-[3px] border-text-main hover:shadow-[4px_4px_0_0_#000]"
          >
            Get Ticket — $100
          </button>
        </form>
      </div>

      <div className="bento-card p-8 md:p-14 lg:p-20 grid md:grid-cols-2 gap-8 items-center bg-card">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
            Location
          </div>
          <div className="font-display text-3xl font-bold mb-2 text-text-main">
            Eko Innovation Center
          </div>
          <div className="font-mono text-muted">Lagos, Victoria Island</div>
        </div>
        <div className="hidden md:block w-px h-full bg-border-main absolute left-1/2 top-0"></div>
        <div className="md:pl-8">
          <div className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
            Dates
          </div>
          <div className="font-display text-3xl font-bold mb-2 text-text-main">
            Oct 14 — 15
          </div>
          <div className="font-mono text-muted">2026 Edition</div>
        </div>
      </div>
    </section>
  );
}
