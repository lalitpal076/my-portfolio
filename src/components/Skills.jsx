import React from 'react';
import { skillCategories } from '../data/portfolioData';
import { Code2, Layout, Server, Wrench, Layers, Check } from 'lucide-react';

export default function Skills() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 border-t border-slate-200 dark:border-zinc-800/60 scroll-mt-16 bg-slate-100/50 dark:bg-zinc-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <span>02. Expertise</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            Skills & Tech Stack
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm max-w-xl">
            A clean overview of programming languages, frontend technologies, backend frameworks, and engineering tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-xl p-6 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none hover:border-slate-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">{cat.category}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{cat.description}</p>
                </div>
              </div>

              {/* Clean Skills List Grid (No extra confusing subtitle tags) */}
              <div className="grid grid-cols-2 gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-900/70 border border-slate-200 dark:border-zinc-800/80 flex items-center gap-2 group hover:bg-slate-100 dark:hover:bg-zinc-800/50 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0"></span>
                    <span className="text-xs font-medium text-slate-800 dark:text-zinc-200 group-hover:text-slate-950 dark:group-hover:text-white">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* MERN Stack Highlight Banner */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-white dark:bg-zinc-900/40 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <div>
              <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200 block">Primary Specialization: MERN Full Stack</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">MongoDB • Express.js • React.js • Node.js • Tailwind CSS • REST APIs</span>
            </div>
          </div>
          <a
            href="#projects"
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors inline-flex items-center gap-1 shrink-0"
          >
            <span>See practical projects</span>
            <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
