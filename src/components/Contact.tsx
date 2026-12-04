"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { PROJECT_SCOPES, type ProjectScope } from "@/lib/contact-validation";
import { SITE_CONFIG } from "@/lib/site";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "AI / RAG" as ProjectScope,
    project: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          projectType: formState.projectType,
          message: formState.project,
          website: formState.website,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (res.ok && data?.success) {
        setIsSubmitted(true);
        setFormState({
          name: "",
          email: "",
          projectType: "AI / RAG",
          project: "",
          website: "",
        });
      } else {
        setError(
          data?.error ||
            "Something went wrong. Please try again or email us directly."
        );
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-wider text-[var(--accent)] font-medium mb-4"
            >
              Start a Project
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-6"
            >
              Let&apos;s build
              <br />
              <span className="text-[var(--foreground-muted)]">
                something together.
              </span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg text-[var(--foreground-muted)] mb-12 max-w-md leading-relaxed"
            >
              Have a project in mind? Tell us what you are building and we will
              reply with architecture feedback and a realistic scope.
            </motion.p>

            <motion.div
              variants={containerVariants}
              className="space-y-6 text-[var(--foreground-muted)] font-medium"
            >
              <motion.a
                variants={itemVariants}
                whileHover={{ x: 5 }}
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-4 hover:text-[var(--foreground)] transition-colors"
              >
                <div className="w-10 h-10 bg-[var(--card-bg)] brutal-border flex shrink-0 items-center justify-center text-[var(--foreground)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="break-all">{SITE_CONFIG.email}</span>
              </motion.a>

              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[var(--card-bg)] brutal-border flex shrink-0 items-center justify-center text-[var(--foreground)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span>{SITE_CONFIG.location}</span>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[var(--card-bg)] brutal-border flex shrink-0 items-center justify-center text-[var(--foreground)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>We usually reply within 24 to 48 hours</span>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-16 flex justify-center lg:justify-start"
            >
              <Image
                src="/contact-illustration.svg"
                alt="Contact Illustration"
                width={500}
                height={400}
                className="w-full max-w-sm h-auto object-contain"
                unoptimized
              />
            </motion.div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="p-10 bg-[var(--card-bg)] brutal-border brutal-shadow text-center"
              >
                <div className="w-16 h-16 bg-[var(--background)] brutal-border flex items-center justify-center mx-auto mb-6">
                  <motion.svg
                    className="w-8 h-8 text-[var(--accent)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                </div>
                <h2 className="text-2xl font-medium text-[var(--foreground)] mb-3">
                  Inquiry received
                </h2>
                <p className="text-[var(--foreground-muted)] text-lg mb-8">
                  Thanks for reaching out. We will get back to you within 24 to 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-semibold brutal-shadow-hover transition-all cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 bg-[var(--card-bg)] brutal-border brutal-shadow space-y-6"
                noValidate={false}
              >
                {/* Honeypot field hidden from human users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState.website}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--foreground)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-[var(--input-bg)] brutal-border text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--foreground)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    maxLength={160}
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-[var(--input-bg)] brutal-border text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-[var(--foreground)] mb-2">
                    Project Scope
                  </span>
                  <div className="flex flex-wrap gap-4" role="group" aria-label="Project Scope">
                    {PROJECT_SCOPES.map((scope) => {
                      const active = formState.projectType === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setFormState((prev) => ({ ...prev, projectType: scope }))
                          }
                          className={`pb-1 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                            active
                              ? "text-[var(--foreground)] font-bold border-b-2 border-[var(--foreground)]"
                              : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="project"
                      className="block text-sm font-medium text-[var(--foreground)]"
                    >
                      Tell us about your project
                    </label>
                    <span className="text-xs font-mono text-[var(--foreground-subtle)]">
                      {formState.project.length}/4000
                    </span>
                  </div>
                  <textarea
                    id="project"
                    name="message"
                    required
                    minLength={10}
                    maxLength={4000}
                    rows={5}
                    value={formState.project}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, project: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-[var(--input-bg)] brutal-border text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all resize-none"
                    placeholder="What are you building? What problem are you trying to solve?"
                  />
                </div>

                {error && (
                  <p role="alert" aria-live="polite" className="text-sm text-red-500 font-medium">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 mt-2 bg-[var(--foreground)] text-[var(--background)] font-semibold brutal-shadow-hover transition-all disabled:opacity-70 flex justify-center cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
