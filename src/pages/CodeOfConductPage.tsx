import React from "react";
import SEO from "../components/SEO";
import BrandPattern from "../components/BrandPattern";

export default function CodeOfConductPage() {
        return (
    <>
      <SEO title="Code Of Conduct | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main tracking-tight">
            Code of Conduct
          </h1>
          <p className="font-mono text-muted mt-6 max-w-xl text-lg">
            Our commitment to a safe, welcoming, and harassment-free experience
            for everyone.
          </p>
        </div>
      </div>

      <div className="bento-card p-8 md:p-14 lg:p-20 bg-card font-sans text-text-main leading-relaxed space-y-8">
        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            Our Pledge
          </h2>
          <p className="text-lg opacity-80">
            We are dedicated to providing a harassment-free conference
            experience for everyone, regardless of gender, gender identity and
            expression, age, sexual orientation, disability, physical
            appearance, body size, race, ethnicity, religion (or lack thereof),
            or technology choices. FailConference is a place for vulnerability,
            learning, and mutual respect.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            Unacceptable Behavior
          </h2>
          <p className="text-lg opacity-80 mb-4">
            We do not tolerate harassment of conference participants in any
            form. Unacceptable behaviors include:
          </p>
          <ul className="list-disc pl-6 space-y-2 opacity-80 text-lg">
            <li>
              Offensive verbal comments related to gender, sexual orientation,
              race, religion, disability.
            </li>
            <li>Sexual images in public spaces.</li>
            <li>Deliberate intimidation, stalking, or following.</li>
            <li>Harassing photography or recording.</li>
            <li>Sustained disruption of talks or other events.</li>
            <li>
              Inappropriate physical contact or unwelcome sexual attention.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            Enforcement
          </h2>
          <p className="text-lg opacity-80">
            Participants asked to stop any harassing behavior are expected to
            comply immediately. If a participant engages in harassing behavior,
            conference organizers may take any action they deem appropriate,
            including warning the offender or expulsion from the conference
            without a refund.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            Reporting
          </h2>
          <p className="text-lg opacity-80">
            If you are being harassed, notice that someone else is being
            harassed, or have any other concerns, please contact a member of
            conference staff immediately. Conference staff can be identified by
            their distinctly marked badges and matching lanyards.
          </p>
        </section>
      </div>
        </div>
    </>
  );
}
