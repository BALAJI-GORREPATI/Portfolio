import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle2, Sparkles, ShieldCheck, Hash } from 'lucide-react';
import type { Certification } from '../types';

interface CertificationsProps {
  certifications: Certification[];
}

export const Certifications: React.FC<CertificationsProps> = ({ certifications }) => {
  return (
    <section id="certifications" className="py-20 relative bg-[#eef7e8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            Certifications & Professional Development
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#65776d] text-base max-w-xl mx-auto">
            Verified professional development achievements and technical certifications.
          </p>
        </div>

        {/* Empty state while awaiting certifications */}
        {certifications.length === 0 ? (
          <div className="reveal-scale max-w-2xl mx-auto rounded-2xl bg-white border border-dashed border-[#e3dccd] p-8 sm:p-10 text-center shadow-xl shadow-[#493b25]/5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#e7f4f4] border border-[#1f7a8c]/20 flex items-center justify-center text-[#1f7a8c] mb-4">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#123f4b] mb-2">
              Certifications & Credentials Showcase
            </h3>
            <p className="text-[#65776d] text-sm leading-relaxed mb-6">
              This section showcases validated certifications and professional development achievements.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#eef7e8] border border-[#77b255]/30 text-xs font-mono text-[#123f4b]">
              <Sparkles className="w-4 h-4 text-[#77b255]" />
              <span>Awaiting certification details</span>
            </div>
          </div>
        ) : (
          /* Cards Grid with Staggered Entrance */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className={`reveal-scale group relative flex flex-col justify-between rounded-2xl bg-white border border-[#e3dccd] hover:border-[#1f7a8c]/40 p-6 shadow-xl shadow-[#493b25]/5 hover:shadow-2xl hover:shadow-[#493b25]/10 transition-all duration-300 hover:-translate-y-1 ${
                  certifications.length === 1 ? 'md:col-span-2 lg:col-span-3 max-w-xl mx-auto w-full' : ''
                }`}
                style={{ transitionDelay: `${Math.min(idx * 80, 400)}ms` }}
              >
                <div>
                  {/* Top Category Badge & Completion Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-[#e7f4f4] text-[#1f7a8c] border border-[#1f7a8c]/20">
                      {cert.domain}
                    </span>
                    <div className="flex items-center gap-1.5 text-[#65776d] text-xs font-mono">
                      <Calendar className="w-3.5 h-3.5 text-[#77b255]" />
                      <span>{cert.issueDate}</span>
                    </div>
                  </div>

                  {/* Certification Title & Issuer */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#123f4b] tracking-tight mb-1.5 group-hover:text-[#1f7a8c] transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#65776d] mb-2">
                    Issued by <span className="text-[#243b35]">{cert.issuer}</span>
                  </p>

                  {/* Certificate ID (when available) */}
                  {cert.certificateId && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#65776d] bg-[#fff8ec] px-2.5 py-1 rounded-md border border-[#e3dccd] mb-4">
                      <Hash className="w-3 h-3 text-[#1f7a8c]" />
                      <span>ID: {cert.certificateId}</span>
                    </div>
                  )}

                  {/* Course Description */}
                  {cert.description && (
                    <p className="text-sm text-[#243b35]/90 leading-relaxed mb-4">
                      {cert.description}
                    </p>
                  )}

                  {/* Topics / Skills Covered */}
                  {cert.skillsCovered && cert.skillsCovered.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {cert.skillsCovered.slice(0, 6).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[11px] bg-[#fff8ec] text-[#243b35] border border-[#e3dccd] font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skillsCovered.length > 6 && (
                        <span className="px-2 py-0.5 rounded text-[11px] bg-[#eef7e8] text-[#65776d] border border-[#77b255]/30 font-mono">
                          +{cert.skillsCovered.length - 6} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Footer: View Certificate PDF & Optional Verification URL */}
                {(cert.certificatePdfUrl || cert.credentialUrl) && (
                  <div className="pt-4 border-t border-[#e3dccd] flex flex-wrap items-center justify-between gap-3">
                    {cert.certificatePdfUrl && (
                      <a
                        href={`${import.meta.env.BASE_URL}${cert.certificatePdfUrl.replace(/^\//, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#e7f4f4] hover:bg-[#1f7a8c] text-[#1f7a8c] hover:text-white text-xs font-semibold border border-[#1f7a8c]/30 transition-colors cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </a>
                    )}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f7a8c] hover:text-[#123f4b] transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#77b255]" />
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
