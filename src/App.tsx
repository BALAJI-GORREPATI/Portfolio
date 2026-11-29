import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { 
  initialProjects, 
  initialInternships, 
  initialCertifications 
} from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [projects] = useState(initialProjects);
  const [internships] = useState(initialInternships);
  const [certifications] = useState(initialCertifications);

  // Initialize high-performance scroll reveal observer
  useScrollReveal([projects, internships, certifications]);

  // Scroll spy to highlight active section in Navbar
  useEffect(() => {
    const handleScroll = () => {
      // The 6 nav sections to track
      const sectionIds = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fff8ec] text-[#243b35] flex flex-col font-sans selection:bg-[#1f7a8c]/20 selection:text-[#123f4b]">
      {/* 6-Item Minimal Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections in Specified Order */}
      <main className="flex-grow">
        {/* A. Home */}
        <Hero />

        {/* B. About Me (with View & Download Resume popup at end) */}
        <About />

        {/* C. Technical Skills (7 categories) */}
        <Skills />

        {/* D. Projects Showcase */}
        <Projects projects={projects} />

        {/* E. Internship Experience (Positioned between Projects & Certifications) */}
        <Experience internships={internships} />

        {/* F. Technical Certifications */}
        <Certifications certifications={certifications} />

        {/* G. Contact Form & Details */}
        <Contact />
      </main>

      {/* H. Clean Footer */}
      <Footer />
    </div>
  );
}

export default App;
