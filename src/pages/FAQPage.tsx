import React from "react";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

export default function FAQPage() {
        return (
    <>
      <SEO title="F A Q | The Fail Conference" />
      <div className="space-y-6">
      <FAQ />
        </div>
    </>
  );
}
