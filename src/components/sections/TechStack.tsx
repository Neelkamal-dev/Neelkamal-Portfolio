import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  Code,
  Layout,
  Server,
  Database,
  Bot,
  Wrench,
  BookOpen,
  Users,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  "Programming Languages": Code,
  "Frontend Development": Layout,
  "Backend & Systems": Server,
  "Databases & Storage": Database,
  "AI & GenAI Tools": Bot,
  "Developer Tools & DevOps": Wrench,
  "Core Computer Science": BookOpen,
  "Professional Strengths": Users,
};

export function TechStack() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Capabilities"
          title="Engineered Skill Matrix & Toolchain"
          description="Technologies, frameworks, architectural patterns, and computer science foundations actively utilized in production and development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.category] || Code;
            return (
              <div
                key={cat.category}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base tracking-tight">
                      {cat.category}
                    </h3>
                  </div>

                  {cat.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {cat.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/90 rounded-md border border-slate-200/80 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
