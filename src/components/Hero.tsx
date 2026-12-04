"use client";

import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.logoR}>DS</div>
          <h1 className={styles.title}>
            We build software<br />that works.
          </h1>
          <p className={styles.description}>{SITE_CONFIG.description}</p>
          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-bold brutal-shadow brutal-shadow-hover transition-all"
            >
              Start a Project
            </Link>
            <Link
              href="/work"
              className="px-6 py-3 bg-[var(--card-bg)] text-[var(--foreground)] font-bold brutal-border brutal-shadow brutal-shadow-hover transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
        <div className={styles.illustrationContainer}>
          <Image
            src="/hero-illustration.svg"
            alt="Hero Illustration"
            width={600}
            height={400}
            className={styles.illustration}
            priority
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
