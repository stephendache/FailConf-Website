import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Fail Conference?",
      answer: "Fail Conference is a gathering where founders, builders, and innovators share real stories of failure, lessons learned, and how they rebuilt stronger. It's a space for honest reflections on what went wrong."
    },
    {
      question: "Who can attend?",
      answer: "Anyone involved in building—founders, developers, designers, product managers, and investors. If you're building in the tech ecosystem, this is for you."
    },
    {
      question: "Is it technical?",
      answer: "While there are tech-focused builders in attendance, the stories span product, business, engineering, and personal growth. It is accessible regardless of your technical background."
    },
    {
      question: "Can I share anonymously?",
      answer: "Yes. We have dedicated sessions and submission options where stories can be shared without revealing identities or sensitive company details."
    },
    {
      question: "Is it free or paid?",
      answer: "We offer both free entry (with limited access) and paid VIP tickets that include exclusive networking dinners and workshop access. Find details on the Registration page."
    },
    {
      question: "Will recordings be available?",
      answer: "Select keynotes and panels will be recorded, but to respect the vulnerability of our speakers, some deep-dive sessions will be in-person only and off the record."
    }
  ];

  return (
    <section className="bento-card p-8 md:p-14 lg:p-20 bg-card border-[3px] border-text-main shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff]">
      <div className="flex flex-col md:flex-row gap-12 md:gap-24">
        <div className="md:w-1/3">
          <h2 className="font-display text-5xl md:text-6xl uppercase font-black tracking-tight text-text-main mb-4 leading-none">
            F.A.Q.
          </h2>
          <p className="font-sans text-muted font-bold text-lg">
            Got questions? We've got answers.
          </p>
        </div>
        
        <div className="md:w-2/3 space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b-[3px] border-text-main last:border-b-0 pb-4"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
              >
                <span className="font-sans font-bold text-xl uppercase group-hover:text-accent transition-colors">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-6 h-6 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-accent" : "text-muted"}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-48 opacity-100 mb-4" : "max-h-0 opacity-0"}`}
              >
                <p className="font-sans text-lg text-muted leading-relaxed pr-8">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
