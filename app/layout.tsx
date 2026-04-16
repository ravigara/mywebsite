import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${portfolioData.name} | ${portfolioData.title}`,
  description: portfolioData.hero.tagline,
  openGraph: {
    title: `${portfolioData.name} | Portfolio`,
    description: portfolioData.hero.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-neutral-800 font-sans">
        {children}
      </body>
    </html>
  );
}
