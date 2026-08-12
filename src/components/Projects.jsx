import React from 'react';
import { projects } from '../data/portfolioData';
import { ExternalLink, Sparkles, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="py-20 border-t border-slate-200 dark:border-zinc-800/60 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Clean without sub-navigation filter tabs) */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <span>04. Showcase</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm max-w-lg">
            Practical software applications built with React, MERN stack, and C++ software engineering.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-none hover:border-slate-300 dark:hover:border-zinc-700 flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Top Bar: Category & Featured Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs font-mono font-medium text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-900 px-2.5 py-0.5 rounded-md border border-slate-200 dark:border-zinc-800">
                      {project.category}
                    </span>
                  </div>

                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-400/90 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/30 px-2 py-0.5 rounded">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100 mb-2.5">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technical Highlights */}
                <div className="space-y-1.5 mb-5 bg-slate-50 dark:bg-zinc-900/50 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800/60">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-wider block mb-1">
                    Key Features:
                  </span>
                  {project.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-zinc-300">
                      <span className="text-blue-600 dark:text-blue-400 font-bold leading-none mt-0.5">•</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-slate-100 dark:border-zinc-800/60">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 hover:text-slate-950 dark:hover:text-white py-2.5 px-3 rounded-lg border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm dark:shadow-none"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Code</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-blue-50 hover:bg-blue-100 dark:bg-blue-600/20 dark:hover:bg-blue-600/30 text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 py-2.5 px-3 rounded-lg border border-blue-200 dark:border-blue-500/30 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* GitHub Repositories Prompt */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 dark:text-zinc-500 mb-2">Looking for more code samples & DSA implementations?</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>Explore all repositories on GitHub</span>
            <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
