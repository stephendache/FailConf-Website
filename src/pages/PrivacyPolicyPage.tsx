import React from "react";
import SEO from "../components/SEO";
import BrandPattern from "../components/BrandPattern";

export default function PrivacyPolicyPage() {
        return (
    <>
      <SEO title="Privacy Policy | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main tracking-tight">
            Privacy Policy
          </h1>
          <p className="font-mono text-muted mt-6 max-w-xl text-lg">
            How we handle your data when you interact with FailConference.
          </p>
        </div>
      </div>

      <div className="bento-card p-8 md:p-14 lg:p-20 bg-card font-sans text-text-main leading-relaxed space-y-8">
        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            1. Information We Collect
          </h2>
          <p className="text-lg opacity-80">
            We only collect the information you choose to give us, such as your
            name, email address, and payment details when purchasing a ticket.
            We don't employ hidden tracking or sell your digital footprint to
            brokers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            2. How We Use Your Information
          </h2>
          <p className="text-lg opacity-80">
            We use your data to process tickets, send event updates, and
            occasionally email you about future FailCon events. We keep our
            communication minimal because we hate spam as much as you do.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            3. Security
          </h2>
          <p className="text-lg opacity-80">
            We implement a variety of security measures to maintain the safety
            of your personal information. However, no method of transmission
            over the Internet or electronic storage is 100% secure. If there is
            a breach, we will notify you and—in true FailCon spirit—be fully
            transparent about what went wrong.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase font-bold text-accent mb-4">
            4. Third-Party Services
          </h2>
          <p className="text-lg opacity-80">
            We may use third-party services to process payments or send
            newsletters. These providers have their own privacy policies, and we
            only select partners with a strong reputation for data security.
          </p>
        </section>
      </div>
        </div>
    </>
  );
}
