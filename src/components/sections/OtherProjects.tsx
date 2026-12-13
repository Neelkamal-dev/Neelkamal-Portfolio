import React from "react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowUpRight, Bot, Cpu, Database, Globe, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function OtherProjects() {
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section className="py-16 md:py-24 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="More Projects"
          title="Specialized Systems & AI Implementations"
          description="Targeted software applications focusing on LLM tool integrations, backend architectures, and database optimizations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700"
            >
              <div className="space-y-5 sm:space-y-6">
                {/* Header with category and links */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    {project.id === "ai-weather-assistant" ? (
                      <Bot className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    ) : project.id === "unispecs" ? (
                      <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <Database className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    )}
                    <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400 truncate">
                      {project.category}
                    </span>
                  </div>
                  {project.date && (
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                      {project.date}
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-slate-800 rounded border border-slate-200/60 dark:border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* What was Built & Engineering Details */}
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-semibold block">
                      Core Implementation:
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {project.whatBuilt.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0 mt-1.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-1.5">
                    <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                      Engineering Highlight
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.engineeringHighlights[0]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="pt-5 mt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-ring rounded px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white dark:text-slate-900 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white px-3 py-1.5 rounded-lg transition-colors focus-ring shadow-xs"
                  >
                    <Globe className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
