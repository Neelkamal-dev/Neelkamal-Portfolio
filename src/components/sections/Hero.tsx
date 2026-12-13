import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { ArchitectureMotif } from "@/components/ui/ArchitectureMotif";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { ArrowDown, ArrowUpRight, MapPin, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon, GeeksforGeeksIcon } from "@/components/ui/Icons";

const SPECIALIZATIONS = [
  "resilient full-stack web applications.",
  "production-ready agentic AI systems.",
  "real-time collaboration platforms.",
  "scalable distributed backends.",
  "high-concurrency WebSocket systems.",
];

export function Hero() {
  return (
    <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-60 dark:opacity-40 pointer-events-none" />
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-100/30 dark:bg-blue-900/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-0 -z-10 w-80 h-80 bg-emerald-100/25 dark:bg-emerald-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/90 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span>{PERSONAL_INFO.statusBadge}</span>
            </div>

            {/* Main Header with Dynamic Typewriter Effect */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-lg sm:text-2xl font-medium text-slate-700 dark:text-slate-300 leading-snug min-h-[3.8rem] sm:min-h-[2rem]">
                <span className="text-slate-600 dark:text-slate-400 mr-1.5">Building</span>
                <TypewriterText
                  words={SPECIALIZATIONS}
                  typingSpeed={60}
                  deletingSpeed={30}
                  pauseDuration={2400}
                  className="text-slate-900 dark:text-slate-100 font-semibold"
                  cursorClassName="bg-emerald-600 dark:bg-emerald-400"
                />
              </div>
            </div>

            {/* Concise Bio */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              {PERSONAL_INFO.bioSummary}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {PERSONAL_INFO.location}
              </span>
              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
              <span>B.Tech CSE (8.80 CGPA)</span>
              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
              <span>350+ DSA Solved</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-900 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white active:scale-98 rounded-xl transition-all shadow-sm focus-ring w-full sm:w-auto"
              >
                <span>View Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.resumePath}
                download="Neel_Kamal_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 active:scale-98 rounded-xl transition-all shadow-xs focus-ring flex-1 sm:flex-initial"
              >
                <FileDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 active:scale-98 transition-colors flex-1 sm:flex-initial"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Social Links Row */}
            <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider w-full sm:w-auto">Profiles:</span>
              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-md border border-slate-200/60 dark:border-slate-700 transition-colors focus-ring"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-md border border-slate-200/60 dark:border-slate-700 transition-colors focus-ring"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-md border border-slate-200/60 dark:border-slate-700 transition-colors focus-ring"
              >
                <LeetCodeIcon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>LeetCode</span>
              </a>
              <a
                href={PERSONAL_INFO.socialLinks.geeksforgeeks}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-md border border-slate-200/60 dark:border-slate-700 transition-colors focus-ring"
              >
                <GeeksforGeeksIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>GeeksforGeeks</span>
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Visual Motif */}
          <div className="lg:col-span-5 flex justify-center">
            <ArchitectureMotif />
          </div>

        </div>
      </div>
    </section>
  );
}
