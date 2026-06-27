"use client";

import styles from "./Project.module.css";
import Image from "next/image";
import { motion } from "framer-motion";

export function Project() {
  return (
    <section id="project" className={styles.project}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Our Projects</h2>
          <div className={styles.divider}></div>
          <p className={styles.description}>
            We build high-quality mobile applications focusing on productivity and
            modern information consumption. Experimenting with new tech, including
            AI API integrations, to create meaningful user experiences.
          </p>
          <div className={styles.buttons}>
            <a href="#" className={`${styles.button} brutal-shadow brutal-shadow-hover`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 3l14 9-14 9V3z"/>
              </svg>
              PLAY STORE
            </a>
            <a href="#" className={`${styles.button} brutal-shadow brutal-shadow-hover`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/>
                <path d="M12 16a4 4 0 100-8 4 4 0 000 8z"/>
              </svg>
              APP STORE
            </a>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
          className={styles.illustrationContainer}
        >
          <Image 
            src="/project-illustration.svg" 
            alt="Project Illustration" 
            width={600}
            height={400}
            className={styles.illustration}
            unoptimized
          />
        </motion.div>
      </div>
    </section>
  );
}
