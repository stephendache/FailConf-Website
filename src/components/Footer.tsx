import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import BrandPattern from "./BrandPattern";

export default function Footer() {
  return (
    <footer className="bg-bg text-text-main pt-24 pb-8 border-t border-border-main relative overflow-hidden">
      <BrandPattern className="absolute inset-0 opacity-[0.03] pointer-events-none text-text-main w-[150%] h-[150%] -top-[25%] -left-[25%]" />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-md">
            <BrandLogo className="items-start mb-6" />
            <p className="font-mono text-sm text-muted leading-relaxed max-w-sm">
              We believe in learning from the hard times. A space for honest
              reflections on what went wrong, so we can build better for
              tomorrow.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 md:gap-24">
            <div>
              <h3 className="font-mono text-xs text-accent uppercase mb-4 font-bold tracking-widest">
                Explore
              </h3>
              <ul className="space-y-3 font-bold uppercase text-sm font-sans">
                <li>
                  <Link
                    to="/about"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/speakers"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    Speakers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/schedule"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    Program
                  </Link>
                </li>
                <li>
                  <Link
                    to="/past-events"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    Past Events
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-muted hover:text-accent transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-accent uppercase mb-4 font-bold tracking-widest">
                Connect
              </h3>
              <ul className="space-y-3 font-bold uppercase text-sm font-sans">
                <li>
                  <a
                    href="#"
                    className="text-muted hover:text-accent transition-colors flex items-center gap-1"
                  >
                    Twitter <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted hover:text-accent transition-colors flex items-center gap-1"
                  >
                    LinkedIn <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted hover:text-accent transition-colors flex items-center gap-1"
                  >
                    Instagram <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-accent uppercase mb-4 font-bold tracking-widest">
                Legal
              </h3>
              <ul className="space-y-3 font-bold uppercase text-sm text-muted font-sans">
                <li>
                  <Link
                    to="/privacy-policy"
                    className="hover:text-text-main transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-of-service"
                    className="hover:text-text-main transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    to="/code-of-conduct"
                    className="hover:text-text-main transition-colors"
                  >
                    Code of Conduct
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border-main pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs uppercase text-muted">
          <p>
            © {new Date().getFullYear()} Fail Conference. All Rights Reserved.
          </p>
          <p>
            Designed by <a href="https://bineops.com/" target="_blank" rel="noopener noreferrer" className="text-text-main hover:text-accent transition-colors underline decoration-2 underline-offset-4">BineOps</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
