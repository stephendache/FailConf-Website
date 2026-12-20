import React from "react";
import { motion } from "motion/react";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BrandPattern from "./BrandPattern";

export default function Hero() {
  return (
    <section className="bento-card p-8 md:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-card to-bg transition-colors duration-300">
      {/* Decorative background */}
      <BrandPattern className="absolute inset-0 opacity-[0.05] pointer-events-none text-text-main" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-card text-accent px-4 py-2 font-mono text-sm uppercase tracking-wider border border-border-main rounded-full"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Error 404: Success Not Found
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-7xl md:text-8xl lg:text-[110px] leading-[0.9] font-bold uppercase tracking-tighter text-text-main"
          >
            Fail <br />
            <span className="text-muted">Better.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 font-mono text-base"
          >
            <div className="flex items-center gap-3 bg-card border border-border-main rounded-xl px-6 py-4 text-text-main">
              <Calendar className="w-5 h-5 text-accent" />
              <span>October 14-15, 2026</span>
            </div>
            <div className="flex items-center gap-3 bg-card border border-border-main rounded-xl px-6 py-4 text-text-main">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Lagos, Nigeria</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted max-w-2xl border-l-[1px] border-accent pl-6 py-1"
          >
            A conference where founders, builders, and innovators share real
            stories of failure, lessons learned, and how they rebuilt stronger.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <Link
              to="/register"
              className="px-8 py-3 bg-text-main text-bg font-sans font-bold uppercase tracking-wider rounded-full hover:bg-accent hover:text-white transition-colors"
            >
              Get Tickets
            </Link>
            <Link
              to="/about"
              className="px-8 py-3 bg-card border border-border-main text-text-main font-sans font-bold uppercase tracking-wider rounded-full hover:border-accent transition-colors flex items-center gap-2 group"
            >
              Read Manifesto
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden border-2 border-text-main bg-card">
            <BrandPattern className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[25%] text-text-main opacity-20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="bg-bg/90 backdrop-blur px-8 py-6 rounded-2xl border-2 border-text-main text-center shadow-2xl">
                <h2 className="font-display text-4xl uppercase font-extrabold text-accent mb-2">
                  Failure
                </h2>
                <h2 className="font-display text-4xl uppercase font-extrabold text-text-main">
                  Success
                </h2>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee Banner placed at bottom of hero */}
      <div className="mt-16 -mx-8 md:-mx-14 lg:-mx-20 border-y border-border-main bg-accent text-bg py-4 overflow-hidden whitespace-nowrap flex select-none">
        <div className="marquee-track font-display text-2xl uppercase tracking-wider font-bold">
          {Array(10)
            .fill([
              "BAD HIRING",
              "FUNDING MISTAKES",
              "PIVOTS",
              "BURNOUT",
              "POST-MORTEMS",
            ])
            .flat()
            .map((text, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-6 group cursor-crosshair"
              >
                <span className="w-2 h-2 rounded-full bg-bg opacity-50 transition-transform duration-300 group-hover:scale-[2]" />
                <span className="inline-block transition-transform duration-300 group-hover:scale-110">
                  {text}
                </span>
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
