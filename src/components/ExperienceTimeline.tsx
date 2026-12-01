import React from 'react';
import { Briefcase, Calendar, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FloralMotif } from './FloralMotif';

export const ExperienceTimeline: React.FC = () => {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-20 md:py-28 bg-gradient-to-b from-cream-100/60 via-cream-50 to-teal-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="text-teal-600">
            <FloralMotif size={28} opacity={0.95} />
          </div>
          <h2 className="text-sm uppercase tracking-widest font-bold text-brand-700">Professional Experience</h2>
          <div className="h-px bg-brand-200 flex-1 max-w-xs"></div>
        </div>

        <div className="max-w-3xl mb-12">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight mb-4">
            Hands-on exposure in corporate assessment center operations.
          </h3>
          <p className="text-navy-700 text-base sm:text-lg">
            Practical operational experience at <strong className="text-navy-950 font-semibold">PT PLN (Persero) Assessment Center</strong>, supporting large-scale standardized competency assessments, multi-assessor coordination, and employee development workflows.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l-4 border-teal-400/70 ml-4 sm:ml-6 space-y-12 pl-6 sm:pl-10">
          {experiences.map((exp, eIdx) => {
            const isInternship = exp.type.toLowerCase().includes('intern');
            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Marker Dot */}
                <div
                  className={`absolute -left-[32px] sm:-left-[48px] top-1.5 w-6 h-6 rounded-full bg-white border-4 shadow-md flex items-center justify-center ${
                    isInternship ? 'border-teal-600' : 'border-brand-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isInternship ? 'bg-teal-600' : 'bg-brand-700'
                    }`}
                  ></span>
                </div>

                {/* Card Container */}
                <div
                  className={`bg-white rounded-3xl p-6 sm:p-8 border border-navy-200/80 border-t-4 shadow-card hover:shadow-elevated transition-all duration-300 ${
                    isInternship ? 'border-t-teal-600' : 'border-t-brand-700'
                  }`}
                >
                  {/* Header Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <div
                        className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold mb-2 shadow-sm ${
                          isInternship
                            ? 'bg-teal-600 text-white'
                            : 'bg-brand-700 text-white'
                        }`}
                      >
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold text-navy-950">{exp.title}</h4>
                      <p className={`font-semibold text-base ${isInternship ? 'text-teal-700' : 'text-brand-700'}`}>
                        {exp.organization}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-navy-800 bg-cream-100 px-3.5 py-2 rounded-xl self-start sm:self-auto border border-brand-200/60">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Visual Highlight Metrics Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6 pt-2">
                    {exp.keyMetrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className={`rounded-2xl p-4 flex flex-col justify-center border ${
                          (eIdx + mIdx) % 2 === 0
                            ? 'bg-brand-100/75 border-brand-200'
                            : 'bg-teal-100/75 border-teal-200'
                        }`}
                      >
                        <span
                          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                            (eIdx + mIdx) % 2 === 0 ? 'text-brand-800' : 'text-teal-800'
                          }`}
                        >
                          {metric.value}
                        </span>
                        <span className="text-xs font-semibold text-navy-800 mt-1 leading-snug">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Key Responsibilities */}
                  <div className="space-y-2.5 pt-2">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-navy-500 mb-2">Core Contributions</h5>
                    {exp.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start space-x-3 text-navy-700 text-sm leading-relaxed">
                        <CheckCircle
                          className={`w-4 h-4 flex-shrink-0 mt-1 ${
                            isInternship ? 'text-teal-600' : 'text-brand-700'
                          }`}
                        />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-navy-100">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                          tIdx % 2 === 0
                            ? 'bg-brand-50 text-brand-800 border-brand-200/80'
                            : 'bg-teal-50 text-teal-800 border-teal-200/80'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
