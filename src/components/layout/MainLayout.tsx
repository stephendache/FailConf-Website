import React from "react";
import Navigation from "../Navigation";
import Footer from "../Footer";
import BackToTop from "../BackToTop";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="antialiased selection:bg-accent selection:text-bg min-h-screen transition-colors duration-300">
      <Navigation />
      <main className="container mx-auto px-4 md:px-8 space-y-6 pb-6 mt-[100px]">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
