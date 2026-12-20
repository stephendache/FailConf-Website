import React from "react";
import { MapPin, Plane, Hotel } from "lucide-react";

export default function Venue() {
  return (
    <section className="bento-card p-8 md:p-14 lg:p-20 bg-card border-[3px] border-text-main shadow-[8px_8px_0_0_#000000] dark:shadow-[8px_8px_0_0_#ffffff]">
      <div className="mb-12 border-b-[3px] border-text-main pb-8">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase leading-none font-black text-text-main mb-4 tracking-tight">
          The <span className="text-accent italic">Venue</span>
        </h2>
        <p className="font-sans text-xl text-muted font-bold max-w-2xl leading-relaxed">
          Where the raw, unfiltered conversations about building and breaking happen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-accent text-white p-3 rounded-none border-[3px] border-text-main shadow-[4px_4px_0_0_#000]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-bold uppercase text-text-main">
                Location
              </h3>
            </div>
            <p className="font-sans text-lg text-text-main font-bold mb-1">
              Eko Innovation Centre
            </p>
            <p className="font-mono text-muted leading-relaxed">
              50 Awolowo Road, Ikoyi<br />
              Lagos, Nigeria
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-bg text-text-main p-3 rounded-none border-[3px] border-text-main shadow-[4px_4px_0_0_#000]">
                <Plane className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-text-main">
                Travel
              </h3>
            </div>
            <p className="font-mono text-muted leading-relaxed">
              Fly into Murtala Muhammed International Airport (LOS). The venue is approximately 45 minutes from the airport via ride-hailing services like Uber or Bolt.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-bg text-text-main p-3 rounded-none border-[3px] border-text-main shadow-[4px_4px_0_0_#000]">
                <Hotel className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-text-main">
                Accommodation
              </h3>
            </div>
            <p className="font-mono text-muted leading-relaxed">
              We have partnered with several hotels in Ikoyi and Victoria Island for discounted rates. Registered attendees will receive booking links via email.
            </p>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-full min-h-[300px] border-[3px] border-text-main bg-bg relative flex flex-col items-center justify-center group overflow-hidden shadow-[4px_4px_0_0_#000]">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)",
              backgroundSize: "40px 40px",
            }}
          />
          <MapPin className="w-16 h-16 text-muted mb-4 group-hover:scale-110 transition-transform duration-500" />
          <span className="font-mono font-bold uppercase tracking-widest text-muted z-10 px-6 text-center">
            Interactive Map Not Loaded
          </span>
          <span className="font-sans text-sm text-muted opacity-50 z-10 mt-2 text-center max-w-[200px]">
            Please accept cookies to view the map or open in Google Maps.
          </span>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 z-10 bg-text-main text-bg px-6 py-2 font-sans font-bold uppercase hover:bg-accent hover:text-white transition-colors"
          >
            Open in Maps
          </a>
        </div>
      </div>
    </section>
  );
}
