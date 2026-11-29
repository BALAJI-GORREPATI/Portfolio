import React from 'react';
import { 
  Code, 
  Brain, 
  Sparkles, 
  Globe, 
  Database, 
  Wrench
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  // Mapping categories to suitable professional icons
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'programming-languages':
        return <Code className="w-6 h-6 text-[#1f7a8c]" />;
      case 'ai-machine-learning':
        return <Brain className="w-6 h-6 text-[#123f4b]" />;
      case 'genai-llms':
        return <Sparkles className="w-6 h-6 text-[#77b255]" />;
      case 'web-development':
        return <Globe className="w-6 h-6 text-[#1f7a8c]" />;
      case 'databases':
        return <Database className="w-6 h-6 text-[#d96c4a]" />;
      default:
        return <Wrench className="w-6 h-6 text-[#123f4b]" />;
    }
  };

  // Subtle complementary card tints distinct from both page (#fff8ec) and main container (#ffffff)
  const getInnerCardStyle = (id: string) => {
    switch (id) {
      case 'programming-languages':
      case 'web-development':
        return 'bg-[#e7f4f4]/60 border-[#cde4e4] hover:bg-[#e7f4f4] hover:border-[#1f7a8c]/40';
      case 'ai-machine-learning':
      case 'databases':
        return 'bg-[#eef7e8]/65 border-[#d3e6c8] hover:bg-[#eef7e8] hover:border-[#77b255]/50';
      default:
        return 'bg-[#f4f8f6] border-[#d8e4df] hover:bg-[#e7f4f4]/80 hover:border-[#1f7a8c]/40';
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#1f7a8c]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#65776d] text-base max-w-xl mx-auto">
            Practical knowledge across programming languages, AI/ML paradigms, full-stack web technologies, and software engineering tools.
          </p>
        </div>

        {/* One Main Skills Container Card */}
        <div className="reveal rounded-3xl bg-white border border-[#e3dccd] p-5 sm:p-8 lg:p-10 shadow-xl shadow-[#493b25]/5">
          {/* 6 Organized Inner Skill-Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {skillCategories.map((category, idx) => (
              <div
                key={category.id}
                className={`reveal-scale group flex flex-col items-center text-center rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#493b25]/5 ${getInnerCardStyle(category.id)}`}
                style={{ transitionDelay: `${Math.min(idx * 70, 350)}ms` }}
              >
                {/* Centered Category Icon */}
                <div className="mb-3.5 transition-transform duration-300 group-hover:scale-110">
                  {getCategoryIcon(category.id)}
                </div>

                {/* Centered Category Heading */}
                <h3 className="text-lg font-bold text-[#123f4b] tracking-tight mb-4">
                  {category.title}
                </h3>

                {/* Clean Centered Vertical Skill List */}
                <ul className="space-y-1.5 text-sm font-medium text-[#243b35]/90">
                  {category.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
