"use client";

import { useState } from "react";

const data = [
  {
    question: "What is Tailwind Component Library?",
    answer: "A collection of reusable UI components built with Tailwind CSS and React/Next.js."
  },
  {
    question: "Can I use these components in my projects?",
    answer: "Yes, you can copy and use all components freely in any personal or commercial project."
  },
  {
    question: "Is dark mode supported?",
    answer: "Yes, the site supports dark mode using a toggle and Tailwind class-based dark mode."
  }
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      {data.map((item, index) => (
        <div
          key={index}
          className="border rounded-xl bg-white/70 backdrop-blur"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center px-4 py-3 text-left"
          >
            <span className="font-medium">{item.question}</span>

            <span className="text-xl transition-transform">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>

          {openIndex === index && (
            <div className="px-4 pb-4 text-sm text-gray-700">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
