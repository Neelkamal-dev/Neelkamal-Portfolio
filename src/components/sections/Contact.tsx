import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { CopyButton } from "@/components/ui/CopyButton";
import { Mail, Phone, MapPin, ArrowUpRight, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon, GeeksforGeeksIcon } from "@/components/ui/Icons";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50/70 dark:bg-slate-950/20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-medium uppercase tracking-wider text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Direct Contact & Resume
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Let&apos;s Build Something Resilient
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
            Available for software engineering roles, full-stack development opportunities, and intelligent AI system initiatives.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 sm:p-10 space-y-6 sm:space-y-8">
          {/* Email Quick Action Box */}
          <div className="bg-slate-50/80 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-left w-full sm:w-auto min-w-0">
              <div className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-800 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Primary Email
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-xs sm:text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all sm:break-normal"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-stretch sm:justify-end">
              <CopyButton text={PERSONAL_INFO.email} label="Copy Email" className="flex-1 sm:flex-initial justify-center" />
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-slate-900 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors focus-ring shadow-xs flex-1 sm:flex-initial"
              >
                <span>Write Mail</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Secondary Details Grid (Phone, Resume) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <Phone className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Direct Phone
                  </span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                    className="font-mono text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <CopyButton text={PERSONAL_INFO.phone} label="Copy" className="text-[11px] py-1 px-2" />
            </div>

            {/* Resume Download Card */}
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <FileDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Official Resume
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                    PDF Document
                  </span>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.resumePath}
                download="Neel_Kamal_Resume.pdf"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 hover:bg-emerald-200/80 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800 rounded-lg transition-colors"
              >
                <span>Download</span>
              </a>
            </div>
          </div>

          {/* External Profile Connections */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block text-center mb-4">
              Professional Profiles & Code Repositories
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all text-slate-800 dark:text-slate-200 focus-ring min-w-0"
              >
                <GithubIcon className="w-5 h-5 mb-1.5 text-slate-900 dark:text-slate-100" />
                <span className="text-xs font-mono font-medium">GitHub</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-full">@Neelkamal-dev</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all text-slate-800 dark:text-slate-200 focus-ring min-w-0"
              >
                <LinkedinIcon className="w-5 h-5 mb-1.5 text-blue-600 dark:text-blue-400" />
                <span className="text-xs font-mono font-medium">LinkedIn</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-full">in/neelkamal-kumar</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all text-slate-800 dark:text-slate-200 focus-ring min-w-0"
              >
                <LeetCodeIcon className="w-5 h-5 mb-1.5 text-amber-600 dark:text-amber-400" />
                <span className="text-xs font-mono font-medium">LeetCode</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-full">150+ Solved</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.geeksforgeeks}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all text-slate-800 dark:text-slate-200 focus-ring min-w-0"
              >
                <GeeksforGeeksIcon className="w-5 h-5 mb-1.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-mono font-medium">GeeksforGeeks</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-full">200+ Solved</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
