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
    "DS Labs is a selective digital studio specializing in AI tools, web applications, and backend systems. We build software that works.",
  keywords: [
    "AI tools",
    "web development",
    "backend systems",
    "digital studio",
    "web applications",
    "automation",
  ],
  authors: [{ name: "DS Labs" }],
  openGraph: {
    title: "DS Labs | Selective Digital Studio",
    description:
      "DS Labs is a selective digital studio specializing in AI tools, web applications, and backend systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DS Labs | Selective Digital Studio",
    description:
      "DS Labs is a selective digital studio specializing in AI tools, web applications, and backend systems.",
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
