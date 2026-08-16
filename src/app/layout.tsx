import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DS Labs | Selective Digital Studio",
  description:
    "DS Labs is a selective digital studio specializing in AI systems, high-performance web applications, native desktop software, and backend infrastructure.",
  keywords: [
    "AI systems",
    "RAG",
    "web development",
    "desktop applications",
    "backend infrastructure",
    "digital studio",
    "C#",
    "Python",
    "Next.js",
    "Rust",
    "Avalonia",
    "automation",
  ],
  authors: [{ name: "DS Labs" }],
  openGraph: {
    title: "DS Labs | Selective Digital Studio",
    description:
      "DS Labs is a selective digital studio specializing in AI systems, high-performance web applications, native desktop software, and backend infrastructure.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DS Labs | Selective Digital Studio",
    description:
      "DS Labs is a selective digital studio specializing in AI systems, high-performance web applications, native desktop software, and backend infrastructure.",
  },
  icons: {
    icon: [
      {
        url: "/favicon-light.svg",
        media: "(prefers-color-scheme: light)",
        type: "image/svg+xml",
      },
      {
        url: "/favicon-dark.svg",
        media: "(prefers-color-scheme: dark)",
        type: "image/svg+xml",
      },
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon-dark.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CursorEffect } from "@/components/CursorEffect";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('ds-labs-theme');
                  var theme = (stored === 'light' || stored === 'dark')
                    ? stored
                    : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                  document.documentElement.classList.remove('light', 'dark');
                  document.documentElement.classList.add(theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)] transition-theme flex flex-col min-h-screen`}
      >
        <ThemeProvider>
          <CursorEffect />
          <Navigation />
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
