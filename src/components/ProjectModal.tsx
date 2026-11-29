import React from 'react';
import { X, ExternalLink, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import type { Project } from '../types';
import { GithubIcon } from './icons/SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123f4b]/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#fff8ec] border border-[#e3dccd] rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#65776d] hover:text-[#123f4b] bg-white hover:bg-[#e7f4f4] border border-[#e3dccd] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Badge & Title */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#e7f4f4] text-[#1f7a8c] border border-[#1f7a8c]/20 mb-2">
            {project.category}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#123f4b]">
            {project.title}
          </h3>
        </div>

        {/* Thumbnail Preview */}
        {project.thumbnail && (
          <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden bg-[#123f4b] mb-6 border border-[#e3dccd]">
            <img 
              src={project.thumbnail} 
              alt={project.title} 
              className="w-full h-full object-cover" 
            />
          </div>
        )}

        {/* Description */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#65776d] mb-2">
            Project Overview
          </h4>
          <p className="text-[#243b35] leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#65776d] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#77b255]" />
              <span>Key Features & Capabilities</span>
            </h4>
            <div className="space-y-2">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-[#243b35] text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#77b255] mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies Used */}
        <div className="mb-8">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#65776d] mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1f7a8c]" />
            <span>Technologies & Stack</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-white border border-[#e3dccd] text-[#243b35] text-xs font-mono font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#e3dccd]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#e7f4f4] text-[#243b35] hover:text-[#123f4b] font-medium text-sm transition-colors border border-[#e3dccd]"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#1f7a8c] to-[#123f4b] hover:from-[#186473] hover:to-[#0e323c] text-white font-medium text-sm transition-colors shadow-md shadow-[#1f7a8c]/20"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Deployment</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
