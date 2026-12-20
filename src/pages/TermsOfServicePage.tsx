import React from "react";
import SEO from "../components/SEO";
import BrandPattern from "../components/BrandPattern";

export default function TermsOfServicePage() {
        return (
    <>
      <SEO title="Terms Of Service | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main tracking-tight">
            Terms of Service
          </h1>
          <p className="font-mono text-muted mt-6 max-w-xl text-lg">
            The legal rules of engagement for attending FailConference.
          </p>
        </div>
      </div>

      <div className="bento-card p-8 md:p-14 lg:p-20 bg-card font-sans text-text-main leading-relaxed space-y-8">
        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-lg opacity-80">
            By accessing our website and purchasing tickets to FailConference,
            you agree to be bound by these Terms of Service. If you disagree
            with any part of these terms, please do not use our service or
            attend our events.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            2. Ticketing & Refunds
          </h2>
          <p className="text-lg opacity-80">
            All ticket sales are final unless the event is outright canceled or
            postponed. If we fail to deliver the conference due to our own
            errors, we will issue full refunds—an ironic but necessary failure
            policy on our part.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            3. Media Release
          </h2>
          <p className="text-lg opacity-80">
            By attending FailConference, you consent to being photographed and
            recorded. We may use these photos, audio, and video recordings in
            future promotional materials. If you have specific privacy concerns,
            please contact our organizers at the event.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            4. Limitation of Liability
          </h2>
          <p className="text-lg opacity-80">
            We are providing a platform for founders and builders to share
            stories. The advice and experiences shared by speakers are their
            own. FailConference is not responsible if applying a speaker's
            advice causes your startup to fail (but we will certainly invite you
            to speak if it does).
          </p>
        </section>
      </div>
        </div>
    </>
  );
}
