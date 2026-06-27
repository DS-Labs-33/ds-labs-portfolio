"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Navigation.module.css";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";

export function Navigation() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/work", label: "WORK" },
    { href: "/services", label: "SERVICES" },
    { href: "/about", label: "ABOUT" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Image src="/dslabs.jpg" alt="DS Labs" width={24} height={24} style={{ borderRadius: '50%', border: '1px solid var(--border)' }} />
        DS LABS
      </Link>

      <div className={styles.links}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.link} ${pathname === link.href ? styles.activeLink : ""}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      {mounted && (
        <button
          onClick={toggleTheme}
          className={`${styles.themeToggle} p-1 brutal-border brutal-shadow-hover hover:bg-[var(--background-secondary)] transition-all`}
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      )}
    </nav>
  );
}
