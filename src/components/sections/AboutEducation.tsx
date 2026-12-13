import React from "react";
import { EDUCATION_LIST, ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GraduationCap, Award, Trophy, MapPin, Calendar, ArrowUpRight } from "lucide-react";

export function AboutEducation() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Background & Education"
          title="Academic Foundation & Verified Achievements"
          description="Formal computer science education, core algorithmic problem-solving milestones, and technical competition participation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-lg">
              <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3>Formal Education</h3>
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/70 dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200/60 dark:border-slate-800 pb-3">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                        {edu.institution}
                      </h4>
                      <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {edu.degree}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                    <span className="px-2.5 py-1 rounded-md font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/80">
                      {edu.scoreType}: {edu.score}
                    </span>
                  </div>

                  {edu.highlights && (
                    <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0 mt-2" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Key Achievements & Competitions Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-lg">
              <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h3>Verified Milestones</h3>
            </div>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/70 dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-2 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{ach.title}</span>
                    </h4>
                    {ach.badge && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-200/70 dark:bg-slate-800 shrink-0">
                        {ach.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
                      {ach.highlight}
                    </div>
                    {ach.url && (
                      <a
                        href={ach.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 hover:underline focus-ring rounded"
                      >
                        <span>View Profile</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
