import React, { useState, useRef, useEffect } from 'react';
import { FileText, Eye, Download, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  const [resumeDropdownOpen, setResumeDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setResumeDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  const handleViewResume = () => {
    setResumeDropdownOpen(false);
    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadResume = async () => {
    setResumeDropdownOpen(false);
    const fileName = `${personalInfo.name.replace(/\s+/g, '_')}_Resume.pdf`;

    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error('Failed to fetch resume');
      const arrayBuffer = await response.arrayBuffer();
      const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10000);
    } catch {
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <section id="about" className="py-20 relative z-20 bg-[#eef7e8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Profile Photo Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div 
              className="reveal-scale relative group w-full max-w-sm lg:mt-1"
              style={{ transitionDelay: '100ms' }}
            >
              {/* Subtle animated teal/green border glow */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#1f7a8c] via-[#48A879] to-[#77b255] rounded-[20px] blur-md opacity-20 group-hover:opacity-45 transition-all duration-300 pointer-events-none" />
              <div className="relative aspect-square rounded-2xl bg-white border-2 border-[#1f7a8c]/25 group-hover:border-[#1f7a8c]/70 overflow-hidden shadow-[0_14px_34px_rgba(18,63,75,0.14)] group-hover:shadow-[0_20px_44px_rgba(31,122,140,0.24)] transition-all duration-300">
                <img
                  src={`${import.meta.env.BASE_URL}profile.jpg`}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Biography & Resume Action Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div 
              className="reveal space-y-5 text-[#243b35] text-base sm:text-lg leading-relaxed mb-8"
              style={{ transitionDelay: '150ms' }}
            >
              {personalInfo.bioParagraphs.map((paragraph, index) => (
                <p key={index} className="text-[#243b35]/90 font-normal">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Highlights Quick Grid */}
            <div 
              className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
              style={{ transitionDelay: '250ms' }}
            >
              <div className="p-4 rounded-xl bg-white border border-[#e3dccd] shadow-sm">
                <span className="text-xs uppercase font-semibold text-[#1f7a8c] tracking-wider">
                  Technical Mindset
                </span>
                <p className="text-sm font-medium text-[#243b35] mt-1">
                  Clean architecture, scalable code design, and performance-driven implementations.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#e3dccd] shadow-sm">
                <span className="text-xs uppercase font-semibold text-[#77b255] tracking-wider">
                  Career Trajectory
                </span>
                <p className="text-sm font-medium text-[#243b35] mt-1">
                  Ready to add immediate value as a proactive fresher in high-growth engineering teams.
                </p>
              </div>
            </div>

            {/* Resume Integration — Interactive Popup At the END of About Me */}
            <div 
              className="reveal pt-4 border-t border-[#e3dccd]"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="relative inline-block" ref={dropdownRef}>
                {/* Single Professional Resume Button */}
                <button
                  type="button"
                  onClick={() => setResumeDropdownOpen((prev) => !prev)}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1f7a8c] to-[#123f4b] hover:from-[#186473] hover:to-[#0e323c] text-white font-semibold text-base shadow-lg shadow-[#1f7a8c]/20 hover:shadow-[#1f7a8c]/35 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1f7a8c] cursor-pointer"
                  aria-haspopup="true"
                  aria-expanded={resumeDropdownOpen}
                >
                  <FileText className="w-5 h-5 text-[#eef7e8]" />
                  <span>Resume</span>
                  <ChevronDown 
                    className={`w-4 h-4 text-[#e7f4f4] transition-transform duration-200 ${
                      resumeDropdownOpen ? 'rotate-180 text-white' : ''
                    }`} 
                  />
                </button>

                {/* Elegant Interactive Popup / Dropdown containing exactly 2 options */}
                {resumeDropdownOpen && (
                  <div 
                    role="menu"
                    aria-orientation="vertical"
                    className="absolute left-0 mt-3 w-56 rounded-2xl bg-white border border-[#e3dccd] shadow-2xl shadow-[#493b25]/15 p-2 z-50 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleViewResume}
                      className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#243b35] border border-transparent hover:text-[#123f4b] hover:bg-[#e7f4f4] hover:border-[#1f7a8c]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a8c] active:scale-[0.98] transition-all duration-150 text-left group cursor-pointer"
                    >
                      <div className="p-1.5 rounded-lg bg-[#e7f4f4] text-[#1f7a8c] group-hover:text-[#123f4b] transition-colors">
                        <Eye className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold">View Resume</div>
                        <div className="text-xs text-[#65776d] font-normal">Open in new tab</div>
                      </div>
                    </button>

                    <div className="h-[1px] bg-[#e3dccd] my-1" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleDownloadResume}
                      className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#243b35] border border-transparent hover:text-[#123f4b] hover:bg-[#eef7e8] hover:border-[#77b255]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a8c] active:scale-[0.98] transition-all duration-150 text-left group cursor-pointer"
                    >
                      <div className="p-1.5 rounded-lg bg-[#eef7e8] text-[#77b255] group-hover:text-[#123f4b] transition-colors">
                        <Download className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold">Download Resume</div>
                        <div className="text-xs text-[#65776d] font-normal">Save PDF to device</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
