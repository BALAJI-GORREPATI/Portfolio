import React from 'react';
import { Calendar, MapPin, CheckCircle2, Award, Sparkles, Building2, FolderCode, BookOpen } from 'lucide-react';
import type { Internship } from '../types';

interface ExperienceProps {
  internships: Internship[];
}

export const Experience: React.FC<ExperienceProps> = ({ internships }) => {
  return (
    <section id="experience" className="py-20 relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-[#77b255]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            Internship Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#65776d] text-base max-w-xl mx-auto">
            Hands-on industry exposure, technical responsibilities, and professional engineering contributions.
          </p>
        </div>

        {/* Empty state while awaiting user's actual internship details */}
        {internships.length === 0 ? (
          <div className="reveal-scale max-w-2xl mx-auto rounded-2xl bg-white border border-dashed border-[#e3dccd] p-8 sm:p-10 text-center shadow-xl shadow-[#493b25]/5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#e7f4f4] border border-[#1f7a8c]/20 flex items-center justify-center text-[#1f7a8c] mb-4">
              <Building2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#123f4b] mb-2">
              Industry Experience Records
            </h3>
            <p className="text-[#65776d] text-sm leading-relaxed mb-6">
              This section is configured to showcase verified internship experience, technical tasks, and certificates. As soon as you share your internship details (company, role, duration, responsibilities), they will be integrated here.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#eef7e8] border border-[#77b255]/30 text-xs font-mono text-[#123f4b]">
              <Sparkles className="w-4 h-4 text-[#77b255]" />
              <span>Awaiting internship information input</span>
            </div>
          </div>
        ) : (
          /* Cards Grid for verified internships matching Projects 3-column layout */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internships.map((internship, idx) => (
              <div
                key={internship.id}
                className="reveal-scale group relative flex flex-col justify-between rounded-2xl bg-white border border-[#e3dccd] hover:border-[#1f7a8c]/40 p-6 shadow-xl shadow-[#493b25]/5 hover:shadow-2xl hover:shadow-[#493b25]/10 transition-all duration-300 hover:-translate-y-1.5"
                style={{ transitionDelay: `${Math.min(idx * 110, 330)}ms` }}
              >
                <div>
                  {/* Header: Work Mode, Domain, Role, Company & Duration */}
                  <div className="flex flex-col gap-3 mb-5 pb-5 border-b border-[#e3dccd]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-[#e7f4f4] text-[#1f7a8c] border border-[#1f7a8c]/20">
                        {internship.workMode}
                      </span>
                      <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide bg-[#eef7e8] text-[#123f4b] border border-[#77b255]/30">
                        {internship.domain}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#123f4b] tracking-tight group-hover:text-[#1f7a8c] transition-colors">
                      {internship.role}
                    </h3>

                    <div className="flex flex-col gap-1.5 text-[#1f7a8c] font-semibold text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>{internship.company}</span>
                      </span>
                      {internship.location && (
                        <span className="text-[#65776d] text-xs font-normal inline-flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1f7a8c]" />
                          <span>{internship.location}</span>
                        </span>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs text-[#243b35] font-mono bg-[#fff8ec] px-3 py-1.5 rounded-lg border border-[#e3dccd] self-start">
                      <Calendar className="w-3.5 h-3.5 text-[#1f7a8c] shrink-0" />
                      <span>{internship.duration}</span>
                    </div>
                  </div>

                  {/* Projects Worked On */}
                  <div className="mb-5">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#65776d] mb-2.5 flex items-center gap-1.5">
                      <FolderCode className="w-3.5 h-3.5 text-[#1f7a8c]" />
                      <span>{internship.projects.length > 1 ? 'Projects Worked On' : 'Project Worked On'}</span>
                    </h4>
                    <div className="space-y-1.5">
                      {internship.projects.map((project, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-[#243b35] text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#77b255] mt-0.5 shrink-0" />
                          <span>{project}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div className="mb-6">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#65776d] mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#77b255]" />
                      <span>Learning Outcomes</span>
                    </h4>
                    <p className="text-[#243b35]/90 text-sm leading-relaxed">
                      {internship.learningOutcomes}
                    </p>
                  </div>
                </div>

                {/* Technologies & Independent Certificate Button */}
                <div className="flex flex-col gap-4 pt-4 border-t border-[#e3dccd]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {internship.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-[#fff8ec] text-[#243b35] text-xs font-mono border border-[#e3dccd]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div>
                    {internship.certificateUrl ? (
                      <a
                        href={`${import.meta.env.BASE_URL}${internship.certificateUrl.replace(/^\//, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#e7f4f4] hover:bg-[#1f7a8c] text-[#1f7a8c] hover:text-white text-xs font-semibold border border-[#1f7a8c]/30 transition-colors cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Certificate PDF will be attached soon"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f4f8f6] text-[#65776d] text-xs font-semibold border border-[#e3dccd] opacity-75 cursor-not-allowed"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Certificate Pending</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
