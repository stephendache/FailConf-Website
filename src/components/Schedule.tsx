import React, { useState } from "react";

const scheduleDataDay1 = [
  {
    time: "09:00",
    title: "Registration & Reality Check",
    desc: "Coffee, badges, and admitting you need help.",
  },
  {
    time: "10:00",
    title: "Keynote: The 90% Statistic",
    desc: "Why most of us will fail, and why that's okay.",
  },
  {
    time: "11:30",
    title: "Panel: Product-Market Fit Illusions",
    desc: "Founders discuss building things nobody wanted to buy.",
  },
  {
    time: "13:00",
    title: "Lunch Break",
    desc: "Network and cry into your jollof rice.",
  },
  {
    time: "14:30",
    title: "Workshop: Firing the Wrong CTO",
    desc: "Technical debt and co-founder disputes.",
  },
  {
    time: "16:00",
    title: "VC Roulette",
    desc: "Investors share the worst pitches they've ever funded.",
  },
  {
    time: "17:30",
    title: "Post-Mortem Mixers",
    desc: "Drinks and networking.",
  },
];

const scheduleDataDay2 = [
  {
    time: "09:30",
    title: "Breakfast & Burn Rate Chat",
    desc: "Discussing runway over highly caffeinated coffee.",
  },
  {
    time: "10:30",
    title: "Workshop: Graceful Shutdowns",
    desc: "Legal and ethical ways to close your company.",
  },
  {
    time: "12:00",
    title: "Panel: Mental Health & The Hustle",
    desc: "Therapists and founders on managing the psychological toll.",
  },
  { time: "13:30", title: "Lunch Break", desc: "Regroup and recharge." },
  {
    time: "15:00",
    title: "Open Mic Failures",
    desc: "Audience members have 3 minutes to share a failure.",
  },
  {
    time: "17:00",
    title: "Closing Remarks",
    desc: "Why we'll probably all do this again.",
  },
];

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(1);
  const activeData = activeDay === 1 ? scheduleDataDay1 : scheduleDataDay2;

  return (
    <section id="schedule" className="bento-card p-8 md:p-14 lg:p-20">
      <div className="flex flex-col md:flex-row items-baseline justify-between border-b border-border-main pb-6 mb-8 gap-4">
        <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter">
          Schedule
        </h2>
        <div className="flex gap-2 p-1 bg-bg border border-border-main rounded-full">
          <button
            onClick={() => setActiveDay(1)}
            className={`font-mono text-sm tracking-wider font-bold px-6 py-2 uppercase rounded-full transition-colors ${activeDay === 1 ? "bg-text-main text-bg" : "text-muted hover:text-text-main"}`}
          >
            DAY 1
          </button>
          <button
            onClick={() => setActiveDay(2)}
            className={`font-mono text-sm tracking-wider font-bold px-6 py-2 uppercase rounded-full transition-colors ${activeDay === 2 ? "bg-text-main text-bg" : "text-muted hover:text-text-main"}`}
          >
            DAY 2
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {activeData.map((item, index) => (
          <div
            key={index}
            className="bento-card p-6 flex flex-col md:flex-row gap-6 md:gap-12 hover:border-accent transition-colors bg-card"
          >
            <div className="font-mono text-xl md:text-2xl text-accent flex items-start md:w-32">
              {item.time} {Number(item.time.split(":")[0]) < 12 ? "AM" : "PM"}
            </div>
            <div className="flex-1">
              <h3 className="font-sans font-bold text-xl uppercase mb-2 text-text-main">
                {item.title}
              </h3>
              <p className="text-muted font-mono text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
