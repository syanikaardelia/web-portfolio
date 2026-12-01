import React from 'react';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FloralMotif } from './FloralMotif';
import { LinkedInIcon } from './Icons';

export const Hero: React.FC = () => {
  const hrHighlights = [
    { label: 'Universitas Airlangga', value: 'Cum Laude · 3.66' },
    { label: 'Assessment Center', value: '500+ Candidates' },
    { label: 'Core Focus', value: 'HR · Assessment · L&D' },
  ];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-cream-100 via-[#fdfbf7] to-teal-50/80 bg-floral-subtle">
      {/* Stronger ambient color washes */}
      <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-brand-200/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/4 -right-24 w-[28rem] h-[28rem] bg-teal-200/55 rounded-full blur-3xl pointer-events-none"></div>

      {/* Decorative subtle background accents */}
      <div className="absolute top-24 right-10 text-teal-500/50 pointer-events-none hidden lg:block">
        <FloralMotif size={96} opacity={0.45} />
      </div>
      <div className="absolute bottom-12 left-1/4 text-brand-300 pointer-events-none hidden md:block">
        <FloralMotif size={64} opacity={0.35} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Bio */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-300 shadow-sm text-navy-900 text-xs sm:text-sm font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse"></span>
              <span>{portfolioData.personal.headline}</span>
              <span className="text-teal-400">•</span>
              <span className="text-brand-700 font-bold">HR &amp; People Development</span>
            </div>

            {/* Prominent Name Introduction */}
            <div className="mb-5">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-teal-700 mb-1">
                Hello, I&apos;m
              </p>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-navy-950 via-brand-700 to-teal-600 bg-clip-text text-transparent">
                {portfolioData.personal.name}
              </p>
              <div className="mt-2.5 flex items-center space-x-2">
                <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-brand-700 to-teal-500"></span>
                <span className="h-1.5 w-4 rounded-full bg-teal-400"></span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-navy-950 leading-[1.2] mb-5">
              Understanding people.{' '}
              <span className="text-brand-700 block sm:inline">Developing potential.</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-navy-700 leading-relaxed max-w-2xl mb-7">
              Psychology graduate from <span className="font-semibold text-navy-950">Universitas Airlangga</span> with practical exposure from the <span className="font-semibold text-navy-950">PT PLN (Persero) Assessment Center</span>. Experienced in supporting standardized assessment processes, coordinating assessors and participants, managing candidate records, and supporting competency-based talent development initiatives.
            </p>

            {/* Quick HR Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mb-8">
              {hrHighlights.map((item, idx) => {
                const borders = [
                  'border-l-4 border-l-brand-700 border-brand-200/80',
                  'border-l-4 border-l-teal-600 border-teal-200/80',
                  'border-l-4 border-l-navy-950 border-navy-200',
                ];
                return (
                  <div
                    key={idx}
                    className={`px-4 py-3 rounded-2xl bg-white border shadow-subtle flex flex-col ${
                      borders[idx % borders.length]
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        idx === 1 ? 'text-teal-700' : idx === 0 ? 'text-brand-700' : 'text-navy-600'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-sm font-extrabold text-navy-950 mt-0.5">{item.value}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto">
              <a
                href="#case-study"
                className="group inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-navy-950 shadow-md hover:shadow-lg shadow-brand-700/25 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 w-full sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-teal-100" />
                <span>View Projects</span>
              </a>
            </div>

            {/* Quick Contact Icons / Links */}
            <div className="flex items-center space-x-6 text-sm text-navy-600 pt-3 border-t border-navy-200 w-full max-w-md">
              <span className="text-xs uppercase tracking-wider font-bold text-navy-500">Direct Links</span>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-navy-800 hover:text-brand-700 font-semibold transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-brand-700" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center space-x-1.5 text-navy-800 hover:text-teal-700 font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-600" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait with Harmonized Geometric Backdrop */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-md group">
              {/* Royal Blue, Soft Teal & Cream Geometric Backdrop Elements */}
              <div className="absolute -top-4 -left-4 w-72 h-72 sm:w-80 sm:h-80 bg-cream-100 border-2 border-brand-300/60 rounded-3xl -rotate-6 transition-transform duration-500 group-hover:-rotate-3"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 sm:w-80 sm:h-80 bg-teal-500/25 rounded-3xl rotate-6 transition-transform duration-500 group-hover:rotate-3"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/20 rounded-full blur-2xl"></div>

              {/* Main Portrait Frame */}
              <div className="relative z-10 bg-gradient-to-b from-cream-100 via-white to-teal-100/50 p-3 sm:p-4 rounded-3xl shadow-elevated border-2 border-brand-200/70 overflow-hidden">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-navy-100">
                  <img
                    src={portfolioData.personal.portraitMain}
                    alt="Syanika Ardelia Erwanto"
                    className="w-full h-full object-cover object-center transform group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />
                  {/* Subtle gradient overlay at bottom for smooth contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/75 via-navy-950/30 to-transparent"></div>

                  {/* Name badge overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-base font-bold tracking-tight">{portfolioData.personal.name}</p>
                    <p className="text-xs text-teal-200 font-medium">Universitas Airlangga · Psychology</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
