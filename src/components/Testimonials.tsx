import React from "react";

const testimonials = [
  {
    quote: "Finally, a tech event where no one is pretending to crush it 24/7.",
    author: "Femi A.",
    role: "Founder, Dead Startup",
  },
  {
    quote: "I learned more from the $10M pivot session than an entire MBA.",
    author: "Zainab B.",
    role: "Product Manager",
  },
  {
    quote:
      "The most refreshing and terrifying conference experience of my life.",
    author: "Chuka O.",
    role: "Angel Investor",
  },
];

export default function Testimonials() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((t, idx) => (
        <div
          key={idx}
          className="bento-card p-10 bg-card flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute -top-4 -right-2 text-accent opacity-5 font-sans font-black text-[15rem] leading-none select-none group-hover:opacity-20 transition-opacity transition-duration-500">
            "
          </div>
          <p className="font-sans text-xl md:text-2xl text-text-main font-bold mb-8 relative z-10 leading-snug">
            "{t.quote}"
          </p>
          <div className="relative z-10">
            <div className="font-sans font-bold uppercase text-accent">
              {t.author}
            </div>
            <div className="font-mono text-xs text-muted uppercase tracking-wider mt-1">
              {t.role}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
