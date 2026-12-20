import React from "react";

const WavyTile = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={`w-full h-full ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="6"
    strokeLinecap="round"
  >
    <path d="M 5 15 Q 15 25 25 15 T 45 15 T 65 15 T 85 15 T 105 15" />
    <path d="M 5 35 Q 15 45 25 35 T 45 35 T 65 35 T 85 35 T 105 35" />
    <path d="M 5 55 Q 15 65 25 55 T 45 55 T 65 55 T 85 55 T 105 55" />
    <path d="M 5 75 Q 15 85 25 75 T 45 75 T 65 75 T 85 75 T 105 75" />
    <path d="M 5 95 Q 15 105 25 95 T 45 95 T 65 95 T 85 95 T 105 95" />
  </svg>
);

const HorizontalTile = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={`w-full h-full ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="6"
    strokeLinecap="round"
  >
    <line x1="5" y1="15" x2="95" y2="15" />
    <line x1="5" y1="35" x2="95" y2="35" />
    <line x1="5" y1="55" x2="95" y2="55" />
    <line x1="5" y1="75" x2="95" y2="75" />
    <line x1="5" y1="95" x2="95" y2="95" />
  </svg>
);

const VerticalTile = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={`w-full h-full ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="6"
    strokeLinecap="round"
  >
    <line x1="15" y1="5" x2="15" y2="95" />
    <line x1="35" y1="5" x2="35" y2="95" />
    <line x1="55" y1="5" x2="55" y2="95" />
    <line x1="75" y1="5" x2="75" y2="95" />
    <line x1="95" y1="5" x2="95" y2="95" />
  </svg>
);

export default function BrandPattern({
  className = "",
}: {
  className?: string;
}) {
  // A 4x4 grid of tiles
  return (
    <div
      className={`grid grid-cols-3 md:grid-cols-4 gap-0 opacity-80 ${className}`}
    >
      <WavyTile className="text-text-main" />
      <HorizontalTile className="text-text-main" />
      <WavyTile className="text-accent" />
      <VerticalTile className="text-text-main hidden md:block" />

      <VerticalTile className="text-accent" />
      <WavyTile className="text-text-main" />
      <HorizontalTile className="text-text-main" />
      <WavyTile className="text-accent hidden md:block" />

      <WavyTile className="text-text-main" />
      <VerticalTile className="text-accent" />
      <WavyTile className="text-text-main" />
      <HorizontalTile className="text-text-main hidden md:block" />

      <HorizontalTile className="text-accent" />
      <WavyTile className="text-text-main" />
      <VerticalTile className="text-text-main" />
      <WavyTile className="text-accent hidden md:block" />
    </div>
  );
}
