"use client";

import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.logoR}>DS</div>
          <h1 className={styles.title}>
            We build software<br />that works.
          </h1>
          <p className={styles.description}>
            DS Labs is a selective digital studio. We partner with ambitious companies to build high-performance web applications, reliable backend systems, and practical AI tools.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact" className="brutal-shadow brutal-shadow-hover" style={{ padding: '0.75rem 1.5rem', background: 'var(--foreground)', color: 'var(--background)', textDecoration: 'none', fontWeight: 'bold' }}>
              Start a Project
            </Link>
            <Link href="/work" className="brutal-shadow brutal-shadow-hover brutal-border" style={{ padding: '0.75rem 1.5rem', background: 'var(--card-bg)', color: 'var(--foreground)', textDecoration: 'none', fontWeight: 'bold' }}>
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
