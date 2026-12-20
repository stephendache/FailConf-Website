import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import BrandLogo from "./BrandLogo";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b-[3px] border-text-main flex justify-center p-4 transition-colors duration-300">
        <div className="container md:px-8 mx-auto flex justify-between items-center w-full">
          <Link
            to="/"
            aria-label="Home"
            className="scale-75 md:scale-100 origin-left"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BrandLogo />
          </Link>

          <div className="hidden md:flex gap-8 font-sans font-bold text-sm uppercase text-muted tracking-widest">
            <Link
              to="/"
              className="hover:text-accent py-1 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="hover:text-accent py-1 transition-colors"
            >
              About
            </Link>
            <Link
              to="/speakers"
              className="hover:text-accent py-1 transition-colors"
            >
              Speakers
            </Link>
            <Link
              to="/schedule"
              className="hover:text-accent py-1 transition-colors"
            >
              Program
            </Link>
            <Link
              to="/faq"
              className="hover:text-accent py-1 transition-colors"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className="hover:text-accent py-1 transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              to="/register"
              className="hidden md:block bg-text-main text-bg border-[3px] border-text-main px-6 py-2.5 font-sans font-black uppercase tracking-wider text-sm hover:bg-accent hover:border-accent hover:text-white transition-colors shadow-[4px_4px_0_0_#000] hover:shadow-[4px_4px_0_0_#E50C0A]"
            >
              Get Tickets
            </Link>
            <button 
              className="md:hidden p-2 bg-card border-2 border-text-main text-text-main hover:border-accent hover:text-accent transition-colors shadow-[2px_2px_0_0_#000]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-bg pt-[100px] px-6 pb-6 overflow-y-auto flex flex-col md:hidden">
          <div className="flex flex-col gap-6 font-display font-black text-3xl uppercase tracking-tighter">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">About</Link>
            <Link to="/speakers" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">Speakers</Link>
            <Link to="/schedule" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">Program</Link>
            <Link to="/faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">FAQ</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b-[3px] border-border-main pb-4">Contact</Link>
          </div>
          <div className="mt-8">
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-accent text-white border-[3px] border-text-main px-6 py-4 font-sans font-black uppercase tracking-wider text-xl hover:bg-black transition-colors shadow-[4px_4px_0_0_#000]"
            >
              Get Tickets
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
