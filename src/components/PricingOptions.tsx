import React from "react";
import { Check } from "lucide-react";

const options = [
  {
    name: "Bootstrapper",
    price: "$50",
    desc: "For unfunded founders.",
    features: [
      "Full access to all talks",
      "Networking lunch",
      "Digital recording access",
    ],
  },
  {
    name: "Funded",
    price: "$150",
    desc: "For those who raised capital.",
    features: [
      "Full access to all talks",
      "Networking lunch",
      "Digital & VIP lounge",
      "Therapist session",
    ],
  },
  {
    name: "VC / Investor",
    price: "$500",
    desc: "You can afford this.",
    features: ["All access", "Apology booth priority", "Premium visibility"],
  },
];

export default function PricingOptions() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {options.map((opt, i) => (
        <div
          key={i}
          className={`bento-card p-8 flex flex-col ${i === 1 ? "border-accent shadow-[8px_8px_0_0_#E50C0A] border-[3px]" : "bg-card border-text-main border-[3px]"}`}
        >
          <h3 className="font-mono font-bold uppercase text-muted mb-2 tracking-widest text-xs">
            {opt.name}
          </h3>
          <div className="font-display text-6xl font-black text-text-main mb-4">
            {opt.price}
          </div>
          <p className="text-sm font-sans font-bold text-muted mb-8">
            {opt.desc}
          </p>
          <ul className="space-y-3 mb-8 flex-1">
            {opt.features.map((feat, j) => (
              <li
                key={j}
                className="flex gap-3 items-start text-sm font-sans font-bold text-text-main"
              >
                <Check
                  className={`w-5 h-5 shrink-0 ${i === 1 ? "text-accent" : "text-text-main"}`}
                />
                {feat}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
