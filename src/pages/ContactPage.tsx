import React from "react";
import SEO from "../components/SEO";

export default function ContactPage() {
        return (
    <>
      <SEO title="Contact | The Fail Conference" />
      <div className="space-y-6">
      <div className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-7xl uppercase font-bold text-text-main tracking-tight">
            Contact <span className="text-accent italic">Us</span>
          </h1>
          <p className="font-sans font-medium text-muted mt-6 max-w-xl text-lg">
            Have questions, want to partner, or submit a failure story? Get in touch with the team.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Details */}
        <div className="bento-card p-8 md:p-12 bg-card space-y-12">
          <div>
            <h2 className="font-display text-2xl uppercase font-bold text-text-main mb-4">
              General Inquiries
            </h2>
            <p className="font-sans text-muted mb-2">For general questions about the event, ticketing, or schedule:</p>
            <a href="mailto:hello@failconference.com" className="font-sans font-bold text-xl text-accent hover:text-text-main transition-colors">hello@failconference.com</a>
          </div>

          <div>
            <h2 className="font-display text-2xl uppercase font-bold text-text-main mb-4">
              Partnerships & Sponsorships
            </h2>
            <p className="font-sans text-muted mb-2">Looking to support the movement and gain visibility?</p>
            <a href="mailto:partners@failconference.com" className="font-sans font-bold text-xl text-accent hover:text-text-main transition-colors">partners@failconference.com</a>
          </div>

          <div>
            <h2 className="font-display text-2xl uppercase font-bold text-text-main mb-4">
              Speak or Share
            </h2>
            <p className="font-sans text-muted mb-2">Want to share your failure story on stage or anonymously?</p>
            <a href="mailto:stories@failconference.com" className="font-sans font-bold text-xl text-accent hover:text-text-main transition-colors">stories@failconference.com</a>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bento-card p-8 bg-card">
          <h2 className="font-display text-2xl uppercase font-bold text-text-main mb-6">Send a Message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block font-sans text-sm uppercase font-black mb-2 text-text-main">Name</label>
              <input type="text" className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-none focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all font-sans shadow-[4px_4px_0_0_#000]" placeholder="Your Name" />
            </div>
            <div>
              <label className="block font-sans text-sm uppercase font-black mb-2 text-text-main">Email</label>
              <input type="email" className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-none focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all font-sans shadow-[4px_4px_0_0_#000]" placeholder="you@domain.com" />
            </div>
            <div>
              <label className="block font-sans text-sm uppercase font-black mb-2 text-text-main">Message</label>
              <textarea className="w-full bg-bg text-text-main border-[3px] border-text-main p-4 rounded-none focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all font-sans min-h-[150px] shadow-[4px_4px_0_0_#000]" placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="w-full bg-text-main text-bg py-4 px-8 font-sans font-black text-lg uppercase transition-all border-[3px] border-text-main hover:bg-accent hover:border-accent hover:text-white shadow-[4px_4px_0_0_#000]">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
        </div>
    </>
  );
}
