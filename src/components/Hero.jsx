import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowDown, Mail, Download, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Text */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300 mb-5 shadow-sm dark:shadow-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Main Headings */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-4">
              Hi, I'm <span className="text-blue-600 dark:text-blue-400">{personalInfo.name}</span>.
              <br />
              <span className="text-slate-700 dark:text-zinc-300 text-2xl sm:text-3xl md:text-4xl font-semibold">
                {personalInfo.subtitle}
              </span>
            </h1>

            {/* Bio summary */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-xl leading-relaxed mb-8">
              Computer Science & Engineering graduate with hands-on experience in building scalable web applications with the <span className="text-slate-900 dark:text-zinc-200 font-medium">MERN stack</span> (React, Node, Express, MongoDB) and strong foundations in <span className="text-slate-900 dark:text-zinc-200 font-medium">Data Structures & Algorithms in C++</span>.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-lg text-xs transition-colors shadow-sm"
              >
                <span>View Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 hover:text-slate-950 dark:hover:text-white font-medium px-4 py-2.5 rounded-lg text-xs border border-slate-200 dark:border-zinc-800 shadow-sm dark:shadow-none transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                download={true}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-100/80 hover:bg-slate-200/80 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 text-slate-700 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200 font-medium px-3.5 py-2.5 rounded-lg text-xs border border-slate-200/70 dark:border-zinc-800/70 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>

            {/* Quick Socials */}
            <div className="flex items-center gap-4">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-zinc-200 transition-colors flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400"
              >
                <GithubIcon className="w-3.5 h-3.5" /> GitHub
              </a>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-zinc-200 transition-colors flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400"
              >
                <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
              </a>
              {/* <a 
                href={personalInfo.leetcode} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-zinc-200 transition-colors flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400"
              >
                <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
              </a> */}
            </div>
          </div>

          {/* Seamless Stylish Image Frame (5 cols on lg) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              
              {/* Stylish Organic Squircle Frame (Blended seamlessly into page without jarring borders) */}
              {/* <div className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-[2.5rem] bg-gradient-to-b from-slate-100 to-slate-200/70 dark:from-zinc-900 dark:to-zinc-950 overflow-hidden flex flex-col items-center justify-center relative shadow-md dark:shadow-2xl"> */}
              <div className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80  overflow-hidden flex flex-col items-center justify-center relative ">
                
                {personalInfo.profileImage ? (
                  <img 
                    src={personalInfo.profileImage} 
                    alt={personalInfo.name} 
                    className="w-full h-full rounded-[2rem]"
                    // className="w-full h-full object-cover rounded-[2.5rem]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center select-none">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-200/80 dark:bg-zinc-800/90 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-3xl sm:text-4xl font-mono mb-3">
                      LK
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-zinc-200">
                      {personalInfo.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                      B.Tech in CSE • Developer
                    </span>
                  </div>
                )}

                {/* Subtle bottom tag */}

                {personalInfo.profileImage ?'':(
                  <div className="absolute bottom-3 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 text-slate-700 dark:text-zinc-300 text-[11px] font-medium backdrop-blur-md shadow-sm border border-slate-200/60 dark:border-zinc-800/60">
                  Full Stack Engineer
                </div>
                )}
                
              </div>

            </div>
          </div>

        </div>

        {/* Quick Tech Highlights Strip */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-zinc-800/60 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-zinc-400">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="text-slate-400 dark:text-zinc-500">Core Tech:</span>
            <span className="text-slate-800 dark:text-zinc-300 font-medium">C++</span>
            <span className="text-slate-300 dark:text-zinc-600">•</span>
            <span className="text-slate-800 dark:text-zinc-300 font-medium">React</span>
            <span className="text-slate-300 dark:text-zinc-600">•</span>
            <span className="text-slate-800 dark:text-zinc-300 font-medium">Node/Express</span>
            <span className="text-slate-300 dark:text-zinc-600">•</span>
            <span className="text-slate-800 dark:text-zinc-300 font-medium">MongoDB</span>
            <span className="text-slate-300 dark:text-zinc-600">•</span>
            <span className="text-slate-800 dark:text-zinc-300 font-medium">Tailwind</span>
          </div>

          <span className="text-xs text-slate-500 dark:text-zinc-500">
            Based in {personalInfo.location} • Open to Remote & On-site
          </span>
        </div>

      </div>
    </section>
  );
}
