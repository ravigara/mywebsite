"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] -z-10" />

      <div className="container mx-auto px-6 md:px-12 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm md:text-base mb-4">
            {portfolioData.title}
          </h2>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-neutral-50 max-w-4xl mx-auto leading-tight"
        >
          Hi, I&apos;m {portfolioData.name}.<br />
          <span className="text-neutral-400 text-3xl md:text-5xl font-medium mt-4 block leading-snug">
            {portfolioData.hero.tagline}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 bg-neutral-50 text-neutral-950 px-8 py-4 rounded-full font-medium hover:bg-neutral-200 transition-colors w-full sm:w-auto justify-center"
          >
            {portfolioData.hero.ctaPrimary}
            <ArrowRight size={18} />
          </a>
          <a
            href={portfolioData.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 text-neutral-50 px-8 py-4 rounded-full font-medium hover:bg-neutral-800 hover:border-neutral-700 transition-colors w-full sm:w-auto justify-center"
          >
            {portfolioData.hero.ctaSecondary}
            <Download size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
