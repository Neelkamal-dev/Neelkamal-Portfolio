import React from "react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowUpRight, CheckCircle2, Cpu, Database, Globe, Layers, Lock, Radio, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function FeaturedWork() {
  const featured = PROJECTS.find((p) => p.featured) || PROJECTS[0];

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Featured Project"
          title="Production-Grade Full-Stack Engineering"
          description="A deep dive into complex distributed architecture, real-time synchronization, and multi-tenant workspace management."
        />

        {/* Featured Project Showcase Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-700">
          
          {/* Top Bar with metadata */}
          <div className="px-4 sm:px-6 py-4 bg-slate-50/90 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-emerald-100/70 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/80">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Architecture
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {featured.builtContext}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-ring flex-1 sm:flex-initial"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              )}
              {featured.liveUrl && (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-mono font-semibold text-white dark:text-slate-900 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white px-3.5 py-1.5 rounded-lg transition-colors focus-ring shadow-xs flex-1 sm:flex-initial"
                >
                  <Globe className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10 space-y-7 sm:space-y-8">
            {/* Title & Tagline */}
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {featured.title}
              </h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl">
                {featured.tagline}
              </p>
            </div>

            {/* Technologies Grid */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {featured.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200/70 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Architecture Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              {/* What was Built */}
              <div className="bg-slate-50/70 dark:bg-slate-950/60 rounded-xl p-4 sm:p-5 border border-slate-200/70 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
                  <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <h4>Product & System Capabilities</h4>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {featured.whatBuilt.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Highlights */}
              <div className="bg-slate-50/70 dark:bg-slate-950/60 rounded-xl p-4 sm:p-5 border border-slate-200/70 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
                  <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <h4>Engineering Highlights & Performance</h4>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {featured.engineeringHighlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technical Subsystems Showcase */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Radio className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Real-Time Sync</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Socket.IO event emitters orchestrating workspace updates, active typing indicators, and instant chat channels.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Security & RBAC</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Cryptographically secure JWTs combined with Redis session stores for instant invalidation and role checks.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Database className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Relational ORM</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Prisma ORM data access layer with optimized schema indexing and parallelized query resolution.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
