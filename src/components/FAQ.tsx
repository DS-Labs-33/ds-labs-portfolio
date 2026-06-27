"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";
import Image from "next/image";
import { motion } from "framer-motion";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What technologies do you specialize in?",
      answer: "We specialize in modern web and mobile technologies, including React, Next.js, Flutter, Swift, and Kotlin, as well as robust backends in Go and Python.",
    },
    {
      question: "How fast can you deliver projects?",
      answer: "Delivery timelines depend on project scope and complexity. However, our agile methodology ensures rapid prototyping and iterative delivery.",
    },
    {
      question: "Do you build both mobile and web apps?",
      answer: "Yes, we provide end-to-end development services for both mobile (iOS/Android) and web platforms.",
    },
    {
      question: "Can you integrate AI into existing systems?",
      answer: "Absolutely. We specialize in generative AI integrations, LLMs, and intelligent autonomous agents tailored to your context.",
    },
    {
      question: "What about ongoing support and maintenance?",
      answer: "We offer comprehensive support and maintenance plans to ensure your product scales securely and reliably after launch.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <div className={styles.divider}></div>
          
          <div className={styles.accordionList}>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className={`${styles.accordionItem} ${isOpen ? styles.open : ""}`}>
                  <button 
                    className={styles.accordionButton}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span>{faq.question}</span>
                    <svg className={styles.accordionIcon} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                  {isOpen && (
                    <div className={styles.accordionContent}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.illustrationContainer}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
          >
            <Image 
              src="/faq-illustration.svg" 
              alt="FAQ Illustration" 
              width={600} 
              height={400} 
              className={styles.illustration}
              unoptimized
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
