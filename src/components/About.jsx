import React from 'react';
import { personalInfo, education, certificates } from '../data/portfolioData';
import { GraduationCap, Award, CheckCircle2, UserCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-slate-200 dark:border-zinc-800/60 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <span>01. Background</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            About Me & Qualifications
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm max-w-xl mt-1">
            Overview of my professional profile, academic background in Computer Science, and verified certifications.
          </p>
        </div>

        {/* Professional Profile & Academic Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-8">
          
          {/* Professional Profile */}
          <div className="glass-card rounded-2xl p-6 sm:p-7 shadow-sm dark:shadow-none flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Professional Profile</span>
              </h3>
              <p className="text-slate-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-5">
                {personalInfo.about}
              </p>
            </div>

            <div>
              <div className="pt-4 border-t border-slate-200 dark:border-zinc-800/80 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block mb-0.5">Degree:</span>
                  <span className="text-slate-800 dark:text-zinc-200 font-medium">B.Tech in CSE</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block mb-0.5">Specialization:</span>
                  <span className="text-slate-800 dark:text-zinc-200 font-medium">Full Stack MERN</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block mb-0.5">Location:</span>
                  <span className="text-slate-800 dark:text-zinc-200 font-medium">{personalInfo.location}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block mb-0.5">Status:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">Ready to Join</span>
                </div>
              </div>
            </div>
          </div>

          {/*Academic Education */}
          <div id="education" className="glass-card rounded-2xl p-6 sm:p-7 shadow-sm dark:shadow-none flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span>Academic Education</span>
                </h3>
                {education[0] && (
                  <span className="text-xs font-mono text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-zinc-800">
                    {education[0].duration}
                  </span>
                )}
              </div>

              {education[0] && (
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-zinc-100">{education[0].degree}</h4>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">{education[0].branch}</p>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mb-0">{education[0].institution}</p>
                </div>
              )}
            </div>

            {education[0]?.coursework && (
              <div className="pt-4 border-t border-slate-200 dark:border-zinc-800/80">
                <span className="text-[12px] uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-mono block mb-2">
                  Core Computer Science Coursework:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {education[0].coursework.map((course, cIdx) => (
                    <span 
                      key={cIdx} 
                      className="text-[12px] text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-2.5 py-0.5 rounded"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

        {/*Certificates */}
        <div id="certificates" className="space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
              Certifications & Verified Credentials
            </h3>
          </div>

            {/* "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" */}
            {/* "grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]" */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
            {certificates.map((cert, cIdx) => (
              <div
                key={cIdx}
                className="glass-card rounded-xl p-4 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none hover:border-slate-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-800">
                      {cert.issueDate}
                    </span>
                    <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 dark:text-zinc-100 leading-snug mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-zinc-800/60">
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] text-slate-600 dark:text-zinc-400 bg-slate-50 dark:bg-zinc-900/80 px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-zinc-800/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
