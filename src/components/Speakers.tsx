import React from "react";

const speakers = [
  {
    name: "Amara Okafor",
    role: "Ex-CEO, SendFast",
    topic: "How We Burnt $500k in 6 Months",
    image: "/gallery/IMG_4923.jpg",
  },
  {
    name: "Chinedu Eze",
    role: "Founder, GridLock",
    topic: "Pivoting Too Late: Ignored Metrics",
    image: "/gallery/IMG_4924.jpg",
  },
  {
    name: "Tunde Davies",
    role: "Partner, Echo Ventures",
    topic: "Why I Stopped Funding 'Visionaries'",
    image: "/gallery/IMG_4925.jpg",
  },
  {
    name: "Simi Adeleke",
    role: "Former CTO, PayDrop",
    topic: "Technical Debt & System Collapse",
    image: "/gallery/IMG_4926.jpg",
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="bento-card p-8 md:p-14 lg:p-20">
      <div className="mb-12 border-b-[3px] border-text-main pb-6 inline-block">
        <h2 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] uppercase tracking-tighter font-black">
          The <span className="text-accent">Survivors</span>.
        </h2>
        <p className="font-mono text-muted font-bold uppercase mt-4">
          Keynote Voices
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {speakers.map((speaker, idx) => (
          <div
            key={idx}
            className="bento-card group flex flex-col justify-between p-6 border-[3px] border-text-main hover:shadow-[8px_8px_0_0_#E50C0A] transition-shadow bg-card"
          >
            <div>
              <div className="aspect-square mb-6 rounded-full overflow-hidden border border-border-main mx-auto w-32 filter grayscale group-hover:grayscale-0 transition-all duration-300">
                <img
                  src={speaker.image.replace("/gallery/", "/public/gallery/")}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                />
              </div>
              <h3 className="font-display text-3xl font-bold uppercase leading-tight mb-2 text-center">
                {speaker.name}
              </h3>
              <p className="font-mono text-xs uppercase text-muted text-center mb-6">
                {speaker.role}
              </p>
            </div>

            <div className="bg-bg text-text-main p-4 rounded-xl border border-border-main">
              <p className="font-mono text-xs text-accent mb-2">
                SESSION TOPIC:
              </p>
              <p className="font-bold font-sans text-sm">{speaker.topic}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
