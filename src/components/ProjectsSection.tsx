import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Compass, Users, Award, Briefcase, ClipboardCheck, TrendingUp } from 'lucide-react';
import { portfolioData, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { FloralMotif } from './FloralMotif';

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectIcons = [Compass, Users, Award, Briefcase, ClipboardCheck, TrendingUp];

  return (
    <section id="projects" className="py-20 md:py-28 bg-white border-y border-navy-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="text-teal-600">
            <FloralMotif size={28} opacity={0.9} />
          </div>
          <h2 className="text-sm uppercase tracking-widest font-bold text-brand-700">Selected Projects</h2>
          <div className="h-px bg-navy-200 flex-1 max-w-xs"></div>
        </div>

        <div className="max-w-3xl mb-14">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight mb-3">
            Applied projects in assessment, training design, and organizational systems.
          </h3>
          <p className="text-navy-600 text-base sm:text-lg">
            Academic work exploring people, teams, leadership, training, and organizational development conducted during Psychology degree coursework at Universitas Airlangga.
          </p>
        </div>

        {/* 6 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, pIdx) => {
            const Icon = projectIcons[pIdx] || Compass;
            const isTealAccent = pIdx % 2 === 1;

            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-3xl bg-gradient-to-b from-cream-100/80 via-white to-teal-50/35 border border-navy-200/70 hover:border-brand-400 p-6 flex flex-col justify-between shadow-subtle hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Harmonized Top Accent Strip */}
                <div
                  className={`absolute top-0 inset-x-0 h-2 ${
                    isTealAccent
                      ? 'bg-gradient-to-r from-teal-600 via-teal-500 to-brand-600'
                      : 'bg-gradient-to-r from-brand-700 via-brand-600 to-teal-500'
                  }`}
                ></div>

                {/* Project Card Image Preview if available */}
                {project.image ? (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-5 mt-1 bg-navy-100 relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-navy-950/90 backdrop-blur px-2.5 py-0.5 rounded-full text-xs font-mono font-bold text-white shadow-sm">
                      {project.number}
                    </div>
                    <div className="absolute top-3 right-3 bg-navy-900/80 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between mb-5 mt-2">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105 ${
                        isTealAccent
                          ? 'bg-teal-600 text-white'
                          : 'bg-brand-700 text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-navy-950 font-mono text-xs font-bold text-white shadow-sm">
                      #{project.number}
                    </span>
                  </div>
                )}

                <div>
                  {/* Meta details */}
                  <div className="flex items-center justify-between text-xs text-navy-500 mb-2">
                    <span
                      className={`font-bold uppercase tracking-wider text-[11px] ${
                        isTealAccent ? 'text-teal-700' : 'text-brand-700'
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-navy-700 font-bold">{project.year}</span>
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-bold text-navy-950 group-hover:text-brand-700 transition-colors mb-2 leading-snug">
                    {project.title}
                  </h4>

                  {/* Course Name */}
                  <p className="text-xs text-navy-500 italic mb-3 flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5 flex-shrink-0 text-teal-600" />
                    <span className="truncate">{project.course}</span>
                  </p>

                  {/* Short Description */}
                  <p className="text-sm text-navy-700 leading-relaxed line-clamp-3 mb-6">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tags and CTA footer */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                          isTealAccent
                            ? 'bg-teal-50/80 text-teal-900 border-teal-200/80'
                            : 'bg-brand-50/80 text-brand-900 border-brand-200/80'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-navy-200/60 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center space-x-1 text-navy-900 group-hover:text-brand-700 transition-colors">
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>

                    {project.driveUrl && (
                      <a
                        href={project.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} on Google Drive`}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-teal-100 text-teal-900 hover:bg-teal-600 hover:text-white border border-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 shadow-sm"
                      >
                        <span>Open Drive</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
