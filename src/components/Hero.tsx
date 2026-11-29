import React from 'react';
import { ArrowRight, Code2, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';
import { ParticleNetwork } from './ParticleNetwork';
import { EmailActionMenu } from './EmailActionMenu';

export const Hero: React.FC = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Interactive Particle Network — strictly contained within Home section */}
      <ParticleNetwork />

      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#1f7a8c]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#77b255]/12 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Headline */}
        <h1 
          className="reveal text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#123B46] mb-6"
          style={{ transitionDelay: '160ms' }}
        >
          Hi, I'm{' '}
          <span className="text-[#123B46]">
            {personalInfo.name}
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#168B91] to-[#48A879] bg-clip-text text-transparent">
            {personalInfo.title}
          </span>
        </h1>

        {/* Subtitle */}
        <p 
          className="reveal max-w-2xl mx-auto text-base sm:text-xl text-[#65776d] font-normal leading-relaxed mb-10"
          style={{ transitionDelay: '240ms' }}
        >
          {personalInfo.subTitle}
        </p>

        {/* CTA Action Buttons */}
        <div 
          className="reveal flex flex-wrap items-center justify-center gap-4 mb-12"
          style={{ transitionDelay: '320ms' }}
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1f7a8c] to-[#123f4b] hover:from-[#186473] hover:to-[#0e323c] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#1f7a8c]/25 hover:shadow-[#1f7a8c]/40 transition-all duration-200 cursor-pointer"
          >
            <Code2 className="w-5 h-5" />
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#e7f4f4] text-[#243b35] hover:text-[#123f4b] font-semibold text-sm sm:text-base border border-[#e3dccd] hover:border-[#1f7a8c]/40 shadow-sm transition-all duration-200 cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#1f7a8c]" />
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Quick Social Links */}
        <div 
          className="reveal flex items-center justify-center gap-4 pt-4 border-t border-[#e3dccd] max-w-md mx-auto"
          style={{ transitionDelay: '400ms' }}
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white hover:bg-[#e7f4f4] text-[#65776d] hover:text-[#123f4b] border border-[#e3dccd] hover:border-[#1f7a8c]/40 transition-colors shadow-sm"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white hover:bg-[#e7f4f4] text-[#65776d] hover:text-[#1f7a8c] border border-[#e3dccd] hover:border-[#1f7a8c]/40 transition-colors shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <EmailActionMenu
            buttonClassName="p-2.5 rounded-xl bg-white hover:bg-[#eef7e8] text-[#65776d] hover:text-[#77b255] border border-[#e3dccd] hover:border-[#77b255]/50 transition-colors shadow-sm"
            iconClassName="w-5 h-5"
            placement="bottom"
            ariaLabel="Email Address"
          />
        </div>
      </div>
    </section>
  );
};
