import React from 'react';
import { personalInfo, education, certificates } from '../data/portfolioData';
import { GraduationCap, Award, CheckCircle2, UserCheck, ExternalLink, Calendar } from 'lucide-react';

export default function AboutClassic() {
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* About Bio Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-2xl p-6 sm:p-7 shadow-sm dark:shadow-none">
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Professional Profile</span>
              </h3>
              <p className="text-slate-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4">
                {personalInfo.about}
              </p>
              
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

            {/* Core Competencies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 text-slate-800 dark:text-zinc-200 font-medium text-xs sm:text-sm mb-1">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>Problem Solving</span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">
                  Data Structures & Algorithms in C++ and JavaScript.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 text-slate-800 dark:text-zinc-200 font-medium text-xs sm:text-sm mb-1">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>MERN Engineering</span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">
                  Full stack React, Node, Express, and MongoDB workflows.
                </p>
              </div>
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Education Section */}
            <div id="education" className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Education</span>
              </h3>

              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div 
                    key={idx} 
                    className="glass-card rounded-xl p-5 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{edu.degree}</h4>
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">{edu.branch}</p>
                      </div>
                      <span className="text-xs font-mono text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-zinc-800">
                        {edu.duration}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-zinc-400 mb-2">{edu.institution}</p>
                    
                    <div className="inline-block text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 px-2 py-0.5 rounded mb-3">
                      {edu.grade}
                    </div>

                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="pt-2.5 border-t border-slate-100 dark:border-zinc-800/60">
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-mono block mb-1.5">
                          Coursework:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.coursework.map((course, cIdx) => (
                            <span 
                              key={cIdx} 
                              className="text-[11px] text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-2 py-0.5 rounded"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div id="certificates" className="space-y-3 pt-2">
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Certificates & Credentials</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certificates.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="glass-card rounded-xl p-4 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <h4 className="text-xs font-semibold text-slate-900 dark:text-zinc-100 leading-tight">
                          {cert.title}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-1.5 py-0.5 rounded shrink-0">
                          {cert.issueDate}
                        </span>
                      </div>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mb-2.5">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100 dark:border-zinc-800/60">
                      {cert.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[10px] text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900/80 px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-zinc-800/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
