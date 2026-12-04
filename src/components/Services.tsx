"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SERVICES, type ServiceOffering } from "@/data/studio";

function ServiceIcon({ iconKey }: { iconKey: ServiceOffering["iconKey"] }) {
  switch (iconKey) {
    case "ai":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    case "desktop":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      );
    case "web":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      );
    case "storefront":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      );
    case "backend":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      );
  }
}

interface ServicesProps {
  variant?: "full" | "summary";
}

export function Services({ variant = "full" }: ServicesProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  const displayedServices = variant === "summary" ? SERVICES.slice(0, 4) : SERVICES;

  return (
    <section id="services" className="py-16 md:py-24 px-5 sm:px-6 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="max-w-2xl"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-wider text-[var(--accent)] mb-4 font-medium"
            >
              What We Do
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-6"
            >
              Focused expertise,
              <br />
              <span className="text-[var(--foreground-muted)]">real results.</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-[var(--foreground-muted)] leading-relaxed mb-6"
            >
              We specialize in AI systems, native desktop utilities, full-stack web applications, and reliable backend infrastructure.
            </motion.p>
            {variant === "summary" && (
              <motion.div variants={itemVariants}>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--card-bg)] text-[var(--foreground)] text-sm font-semibold brutal-border brutal-shadow brutal-shadow-hover transition-all"
                >
                  Explore full capabilities
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
            className="flex justify-center md:justify-end"
          >
            <Image
              src="/services-illustration.svg"
              alt="Services Illustration"
              width={600}
              height={400}
              className="w-full max-w-md h-auto object-contain"
              unoptimized
            />
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          initial={false}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-6"
        >
          {displayedServices.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group p-6 sm:p-8 bg-[var(--card-bg)] brutal-border brutal-shadow-hover transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-6"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-[var(--card-bg)] brutal-border flex items-center justify-center text-[var(--foreground)] mb-6 group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)] transition-all duration-300">
                  <ServiceIcon iconKey={service.iconKey} />
                </div>
                <h3 className="text-xl font-medium text-[var(--foreground)] mb-3">
                  {service.title}
                </h3>
                <p className="text-[var(--foreground-muted)] leading-relaxed">
                  {service.description}
                </p>
              </div>
              <p className="text-xs font-mono text-[var(--foreground-subtle)] relative z-10">
                {service.stackHighlights.join(" · ")}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
