import React from 'react';
import { experiences } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 border-t border-slate-200 dark:border-zinc-800/60 scroll-mt-16 bg-slate-50/50 dark:bg-zinc-950/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <span>02. Industry Experience</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Internship Experience
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm max-w-xl mt-1">
            Hands-on professional experience building real-world full-stack web applications and interactive client interfaces.
          </p>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none hover:border-slate-300 dark:hover:border-zinc-700 transition-all"
            >
              {/* Header Row: Role, Company, Duration, Location */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
                      {exp.role}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                    {exp.company}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-3 py-1 rounded-md border border-slate-200 dark:border-zinc-800 self-start">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4">
                {exp.description}
              </p>

              {/* Bulleted Highlights */}
              <div className="space-y-1.5 mb-5 bg-slate-50 dark:bg-zinc-900/50 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800/60">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 block mb-1">
                  Key Contributions:
                </span>
                {exp.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-zinc-300">
                    <span className="text-blue-600 dark:text-blue-400 font-bold leading-none mt-0.5">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-zinc-800/60">
                {exp.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-800/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
