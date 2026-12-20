import React from "react";

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 20"
        className="w-16 h-auto text-accent mb-0.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 5 10 Q 10 18 15 10 T 25 10 T 35 10 L 95 10"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="butt"
          fill="none"
        />
      </svg>
      <div className="font-display text-4xl font-extrabold tracking-tight leading-none text-text-main">
        Fail
      </div>
      <div className="font-display text-[9px] font-bold tracking-[0.2em] uppercase text-text-main mt-1">
        Conference
      </div>
    </div>
  );
}
