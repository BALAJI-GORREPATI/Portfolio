import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';
import { EmailActionMenu } from './EmailActionMenu';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-[#e3dccd] bg-[#123f4b] py-12 text-[#e7f4f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Role */}
          <div className="text-center md:text-left">
            <span className="text-lg font-bold text-white tracking-tight">
              {personalInfo.name}<span className="text-[#77b255]">.</span>
            </span>
            <p className="text-xs text-[#e7f4f4]/80 mt-1">
              {personalInfo.title}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#1f7a8c]/40 hover:bg-[#1f7a8c] text-[#e7f4f4] hover:text-white transition-colors border border-white/15"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#1f7a8c]/40 hover:bg-[#1f7a8c] text-[#e7f4f4] hover:text-white transition-colors border border-white/15"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <EmailActionMenu
              buttonClassName="p-2 rounded-lg bg-[#1f7a8c]/40 hover:bg-[#77b255] text-[#e7f4f4] hover:text-white transition-colors border border-white/15"
              iconClassName="w-4 h-4"
              placement="top"
              ariaLabel="Email"
            />
            <span
              className="p-2 rounded-lg bg-[#1f7a8c]/40 hover:bg-[#77b255] text-[#e7f4f4] hover:text-white transition-colors border border-white/15 cursor-default"
              title={personalInfo.location}
              aria-label={`Location: ${personalInfo.location}`}
            >
              <MapPin className="w-4 h-4" />
            </span>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1f7a8c]/50 hover:bg-[#1f7a8c] text-white border border-white/20 text-xs font-medium transition-colors cursor-pointer"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#eef7e8]" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/15 text-center text-xs text-[#e7f4f4]/70">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
