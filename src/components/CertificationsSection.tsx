import React from 'react';
import { Award, Calendar, CheckCircle, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FloralMotif } from './FloralMotif';

export const CertificationsSection: React.FC = () => {
  const { certifications } = portfolioData;

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-cream-100/80 to-teal-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="text-teal-600">
            <FloralMotif size={28} opacity={0.95} />
          </div>
          <h2 className="text-sm uppercase tracking-widest font-bold text-brand-700">Continuous Learning</h2>
          <div className="h-px bg-brand-200 flex-1 max-w-xs"></div>
        </div>

        <div className="max-w-3xl mb-14">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight mb-3">
            Targeted professional upskilling.
          </h3>
          <p className="text-navy-700 text-base sm:text-lg">
            Structured bootcamps and certifications completed in 2026 to enhance practical HR execution and international workplace communication.
          </p>
        </div>

        {/* Minimal Horizontal Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-3xl border border-navy-200/70 border-t-4 border-t-brand-700 p-6 sm:p-7 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Certificate Image Frame */}
                {cert.image && (
                  <div className="w-full h-48 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-navy-50 border border-navy-200/60 relative">
                    <img
                      src={cert.image}
                      alt={`${cert.title} Certificate`}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-teal-600 px-3 py-1 rounded-full text-xs font-bold text-white shadow-md flex items-center space-x-1">
                      <Award className="w-3.5 h-3.5 text-teal-100" />
                      <span>Verified</span>
                    </div>
                  </div>
                )}

                {/* Details */}
                <div className="flex items-center space-x-2 text-xs font-bold text-navy-500 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                  <span className="text-navy-700">{cert.year}</span>
                  <span>•</span>
                  <span className="text-brand-700">{cert.issuer}</span>
                </div>

                <h4 className="text-xl font-bold text-navy-950 mb-3 group-hover:text-brand-700 transition-colors">
                  {cert.title}
                </h4>

                {/* Focus skills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-brand-50 border border-brand-200/80 text-xs font-semibold text-brand-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-navy-200/60 flex items-center justify-between gap-2 text-xs text-navy-600 font-medium">
                <span className="inline-flex items-center">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-1.5 flex-shrink-0" />
                  <span>Documented in official portfolio</span>
                </span>

                {cert.driveUrl && (
                  <a
                    href={cert.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cert.title} certificate on Google Drive`}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-teal-100 text-teal-900 hover:bg-teal-600 hover:text-white border border-teal-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 flex-shrink-0 shadow-sm"
                  >
                    <span>Open Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
