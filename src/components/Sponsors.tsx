import React from "react";

export default function Sponsors() {
  const sponsors = [
    { name: "Global Ventures", role: "Presenting Partner", logo: "GV" },
    { name: "TechNova", role: "Ecosystem Partner", logo: "TN" },
    { name: "Acme Corp", role: "Platinum Sponsor", logo: "AC" },
    { name: "Nexus Systems", role: "Gold Sponsor", logo: "NS" },
  ];

  return (
    <section className="bento-card p-8 md:p-14 lg:p-20 bg-card border-[3px] border-text-main shadow-[8px_8px_0_0_#000000] dark:shadow-[8px_8px_0_0_#ffffff]">
      <div className="mb-12 border-b-[3px] border-text-main pb-8">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase leading-none font-black text-text-main mb-4">
          Partners & <span className="text-accent italic">Sponsors</span>
        </h2>
        <p className="font-sans text-xl text-muted font-bold max-w-2xl leading-relaxed">
          The organizations brave enough to support the conversation about failure.
          Without their backing, this wouldn't be possible.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {sponsors.map((sponsor, idx) => (
          <div
            key={idx}
            className="border-[3px] border-text-main p-8 flex flex-col items-center justify-center text-center bg-bg relative overflow-hidden group hover:bg-text-main hover:text-bg transition-colors duration-300"
          >
            <div className="font-display font-black text-5xl mb-4 opacity-50 text-text-main group-hover:text-accent group-hover:opacity-100 transition-opacity">
              {sponsor.logo}
            </div>
            <div className="font-sans font-black uppercase text-lg group-hover:text-bg transition-colors">
              {sponsor.name}
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted mt-2 group-hover:text-bg/70 transition-colors">
              {sponsor.role}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="font-mono text-sm text-text-main font-bold uppercase tracking-widest mb-4">
          Want to partner with us?
        </p>
        <a
          href="mailto:partners@failconference.com"
          className="inline-block bg-accent text-white px-8 py-3 font-sans font-black uppercase tracking-widest hover:bg-black hover:text-white transition-colors border-[3px] border-text-main shadow-[4px_4px_0_0_#000]"
        >
          Become a Sponsor
        </a>
      </div>
    </section>
  );
}
