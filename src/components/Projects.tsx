import React, { useState } from 'react';
import { 
  ExternalLink, 
  Eye, 
  Sparkles, 
  FolderGit2, 
  Layers 
} from 'lucide-react';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './icons/SocialIcons';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 relative bg-[#e7f4f4]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            Projects Showcase
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#65776d] text-base max-w-xl mx-auto">
            Practical applications, intelligent systems, and engineering projects built with modern technologies.
          </p>
        </div>

        {/* Empty State / Awaiting Repositories Placeholder */}
        {projects.length === 0 ? (
          <div className="reveal-scale max-w-2xl mx-auto rounded-2xl bg-white border border-dashed border-[#e3dccd] p-10 text-center shadow-xl shadow-[#493b25]/5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e7f4f4] border border-[#1f7a8c]/20 flex items-center justify-center text-[#1f7a8c] mb-5">
              <FolderGit2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#123f4b] mb-2">
              Ready for Project Integration
            </h3>
            <p className="text-[#65776d] text-sm sm:text-base leading-relaxed mb-6">
              The project showcase architecture is fully built and ready. Provide your GitHub repository URL one by one, and each project will be analyzed and showcased with verified technical details, feature lists, and live links.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#eef7e8] border border-[#77b255]/30 text-xs font-mono text-[#123f4b]">
              <Sparkles className="w-4 h-4 text-[#77b255]" />
              <span>Awaiting first GitHub repository link</span>
            </div>
          </div>
        ) : (
          /* Projects Grid with Staggered Entrance */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="reveal-scale group flex flex-col rounded-2xl bg-white border border-[#e3dccd] hover:border-[#1f7a8c]/50 overflow-hidden shadow-xl shadow-[#493b25]/5 hover:shadow-2xl hover:shadow-[#493b25]/10 transition-all duration-300 hover:-translate-y-1.5"
                style={{ transitionDelay: `${Math.min(idx * 110, 440)}ms` }}
              >
                {/* Thumbnail / Header Preview */}
                <div className="relative h-48 w-full bg-[#123f4b] overflow-hidden border-b border-[#e3dccd]">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#123f4b] via-[#1f7a8c] to-[#123f4b] p-4">
                      <Layers className="w-10 h-10 text-[#eef7e8]/70 mb-2" />
                      <span className="text-xs font-mono text-[#e7f4f4] uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-[#123f4b]/85 backdrop-blur-md text-[#eef7e8] border border-white/20">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#123f4b] tracking-tight mb-2 group-hover:text-[#1f7a8c] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#65776d] text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Key Features (Brief) */}
                    {project.features && project.features.length > 0 && (
                      <ul className="mb-4 space-y-1.5">
                        {project.features.slice(0, 2).map((feature, fIdx) => (
                          <li key={fIdx} className="text-xs text-[#243b35] flex items-start gap-2">
                            <span className="text-[#77b255] font-bold">•</span>
                            <span className="line-clamp-1">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-[#fff8ec] text-[#243b35] text-xs font-mono border border-[#e3dccd]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-md bg-[#eef7e8] text-[#65776d] text-xs font-mono">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-4 border-t border-[#e3dccd] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1f7a8c] hover:text-[#123f4b] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Details</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[#fff8ec] hover:bg-[#e7f4f4] text-[#243b35] hover:text-[#123f4b] transition-colors border border-[#e3dccd]"
                          title="View GitHub Code"
                          aria-label="GitHub Repository"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[#eef7e8] hover:bg-[#77b255] text-[#123f4b] hover:text-white transition-colors border border-[#77b255]/40"
                          title="Live Demo"
                          aria-label="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
