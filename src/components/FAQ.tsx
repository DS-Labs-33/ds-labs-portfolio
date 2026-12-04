"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FAQS } from "@/data/studio";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 md:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm uppercase tracking-wider text-[var(--accent)] mb-4 font-medium">
              FAQ
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-4">
              Common questions.
            </h1>
            <p className="text-[var(--foreground-muted)] mb-10 max-w-xl">
              Clear answers on how we work, the technologies we ship with, and what working with a two-founder studio looks like.
            </p>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <div
                    key={faq.question}
                    className="bg-[var(--card-bg)] brutal-border brutal-shadow"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-medium text-[var(--foreground)] hover:bg-[var(--background-secondary)] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <svg
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-5 pt-1 text-sm text-[var(--foreground-muted)] leading-relaxed border-t border-[var(--border-subtle)]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="lg:col-span-5 flex justify-center lg:justify-end lg:pt-12"
          >
            <Image
              src="/faq-illustration.svg"
              alt="FAQ Illustration"
              width={600}
              height={400}
              className="w-full max-w-md h-auto object-contain"
              unoptimized
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
