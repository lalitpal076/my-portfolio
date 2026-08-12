import React from 'react';
import { achievements } from '../data/portfolioData';
import { Trophy } from 'lucide-react';

export default function Achievements() {
  return (
    <section className="py-16 border-t border-slate-200 dark:border-zinc-800/60 bg-slate-100/60 dark:bg-zinc-950/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-xl p-6 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none hover:border-slate-300 dark:hover:border-zinc-700/80 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/30 px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                  <Trophy className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                </div>
                <div className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-1.5 font-mono">
                  {item.metric}
                </div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
