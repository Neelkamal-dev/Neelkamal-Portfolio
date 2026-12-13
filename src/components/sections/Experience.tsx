import React from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Professional Experience"
          title="Engineering Roles & Industry Internships"
          description="Direct software development and systems engineering experience working with Agile teams and enterprise communication networks."
        />

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-5 before:w-0.5 before:bg-slate-200/90 dark:before:bg-slate-800 pl-8 sm:pl-14">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline marker icon */}
              <div className="absolute -left-8 sm:-left-14 top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-xs group-hover:scale-105 transition-transform">
                <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400 dark:text-emerald-600" />
              </div>

              {/* Experience Card Content */}
              <div className="bg-slate-50/70 dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-8 space-y-5 transition-all duration-200">
                {/* Header row: Company, Role, Date & Location */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/70 dark:border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                        {exp.company}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/80">
                        {exp.type}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                      {exp.role}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Overview statement */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {exp.overview}
                </p>

                {/* Contributions List */}
                <div className="space-y-2.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-semibold block">
                    Key Engineering Contributions:
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {exp.contributions.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies used */}
                <div className="pt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400 mr-1.5">Stack:</span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 rounded border border-slate-200/80 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
