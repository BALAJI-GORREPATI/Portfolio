import type { PersonalInfo, SkillCategory, Project, Internship, Certification } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Balaji Gorrepati',
  title: 'Aspiring Software & AI Engineer',
  subTitle: 'Passionate about building intelligent systems, full-stack applications, and scalable software solutions.',
  bioParagraphs: [
    "Hello! I am Balaji Gorrepati, an enthusiastic technology professional and fresher with a strong foundation in modern software engineering and a deep passion for Artificial Intelligence and full-stack development.",
    "My technical focus revolves around engineering robust web applications, exploring machine learning models, and building practical GenAI-powered tools. I enjoy decomposing complex algorithmic challenges, writing clean, maintainable code, and learning emerging frameworks.",
    "I am eager to contribute to forward-thinking tech teams, continuously expand my technical horizons, and create impactful software that solves real-world challenges."
  ],
  email: 'gorrepatibalaji123@gmail.com',
  github: 'https://github.com/BALAJI-GORREPATI',
  linkedin: 'https://www.linkedin.com/in/balaji-gorrepati',
  location: 'SR Nagar, Hyderabad',
  statusText: 'Open to Software Engineering & AI Opportunities',
  resumePdfUrl: '/resume.pdf'        // Dedicated file in public/
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python' },
      { name: 'React' },
      { name: 'FastAPI' },
      { name: 'Streamlit' },
      { name: 'JavaScript' },
      { name: 'HTML' },
      { name: 'CSS' }
    ]
  },
  {
    id: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    skills: [
      { name: 'Data Cleaning' },
      { name: 'EDA' },
      { name: 'Decision Tree' },
      { name: 'Random Forest' },
      { name: 'Data Preprocessing' },
      { name: 'Data Visualization' },
      { name: 'NLP' }
    ]
  },
  {
    id: 'genai-llms',
    title: 'Generative AI & LLM Technologies',
    skills: [
      { name: 'Generative AI' },
      { name: 'LLMs' },
      { name: 'AI Integration' },
      { name: 'Prompt Engineering' },
      { name: 'RAG Fundamentals' }
    ]
  },
  {
    id: 'web-development',
    title: 'Web Development',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'Bootstrap' }
    ]
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' }
    ]
  },
  {
    id: 'developer-tools',
    title: 'Developer & AI Tools',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'VS Code' },
      { name: 'Jupyter Notebook' },
      { name: 'Google Colab' },
      { name: 'ChatGPT' },
      { name: 'Claude' }

    ]
  }
];

// Initial projects list populated sequentially from GitHub repositories
export const initialProjects: Project[] = [
  {
    id: 'stockflow',
    title: 'StockFlow',
    category: 'Full-Stack SaaS',
    thumbnail: '/projects/stockflow.svg',
    description: 'A multi-tenant SaaS inventory management platform featuring strict organization data isolation, immutable stock ledger auditing, financial valuation metrics, and RFC 4180 CSV exports.',
    longDescription: 'StockFlow is a production-grade multi-tenant inventory management system engineered for small-to-medium businesses. It delivers complete organization-level data segregation, automated inventory health tracking, and an immutable double-entry style stock ledger that captures every physical stock change alongside historical cost and price snapshots.',
    features: [
      'Multi-tenant architecture with strict organization data isolation and composite unique constraints',
      'Immutable stock ledger tracking every inventory movement with timestamped cost/price snapshots',
      'Investment & profit/loss analytics calculating weighted average unit cost and realized margins',
      'Dynamic low-stock alerts with customizable organization-wide and per-product thresholds',
      'Server-side paginated catalog with column-based sorting and multi-field search',
      'RFC 4180-compliant CSV export engine with UTF-8 BOM encoding for Excel compatibility',
      'Full authentication lifecycle utilizing secure HttpOnly JWT session cookies and bcrypt password hashing'
    ],
    technologies: [
      'React 18',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'Tailwind CSS',
      'Zod',
      'JWT',
      'Vitest'
    ],
    githubUrl: 'https://github.com/BALAJI-GORREPATI/stockflow',
    liveUrl: 'https://stockflow-client-five.vercel.app/'
  },
  {
    id: 'work-force-scheduler',
    title: 'Work Force Scheduler',
    category: 'Enterprise AI & Optimization',
    thumbnail: '/projects/workforce-scheduler.svg',
    description: 'Autonomous workforce scheduling and constraint optimization platform engineered for IT organizations managing 2,000+ engineers, 100 squads, and multi-tier labor rules.',
    longDescription: 'Work Force Scheduler is an enterprise-grade autonomous workforce management and scheduling platform. It reconciles multi-tier employee availability, 60 IT skill competencies, shift templates, statutory labor ceilings (48h max/week), and 5,000+ leave records using a Python constraint optimization engine backed by a live Supabase PostgreSQL database with Row Level Security (RLS).',
    features: [
      'High-concurrency scale orchestrating 2,000+ distinct IT employees, 100 squads, and 90 consecutive days of operational shifts',
      'Python constraint optimization & validation engine enforcing strict overtime ceilings, skill matching, and non-overlapping shifts',
      'Rigorously benchmarked anomaly detection achieving a perfect 1.0000 F1-Score (100% precision & 100% recall) with deterministic seed reproducibility',
      'Interactive employee directory with instant SQL mutations, soft-termination toggles, and multi-level IT skill mappings',
      'Comprehensive leave lifecycle management with permanent cloud persistence, self-approval guards, and manager authorization audits',
      'High-performance data hydration utilizing PostgREST range pagination to handle thousands of records seamlessly',
      'Global edge deployment on Netlify backed by live Supabase PostgreSQL with Row Level Security (RLS) policies'
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Python',
      'FastAPI',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Pydantic v2',
      'Recharts'
    ],
    githubUrl: 'https://github.com/BALAJI-GORREPATI/Work_Force_Scheduler',
    liveUrl: 'https://workforce-scheduler-balaji.netlify.app'
  },
  {
    id: 'inamigos-impact-platform',
    title: 'InAmigos Social Impact Platform',
    category: 'Web Engineering & NGO',
    thumbnail: '/projects/inamigos.svg',
    description: 'An interactive, responsive community impact and volunteer management platform developed for the InAmigos Foundation NGO.',
    longDescription: 'InAmigos Social Impact Platform is a modern, responsive web application engineered to amplify non-profit community outreach. It features dynamic hero image cycling, scroll-triggered reveal animations via IntersectionObserver, an interactive event modal system, a volunteer application pipeline with client-side sanitization, and an accessible FAQ accordion.',
    features: [
      'Dynamic automated hero carousel transitioning across high-resolution initiative photography',
      'Performance-tuned IntersectionObserver revealing milestones, statistics, and impact cards progressively',
      'Interactive event exploration system with real-time modal DOM injection of schedules and agendas',
      'Accessible volunteer onboarding pipeline with validation, field sanitization, and formatted dispatch',
      'Custom accordion FAQ component featuring aria-expanded accessibility and smooth animation transitions',
      'Asynchronous clipboard utility for quick contact copying with fallback and toast feedback',
      'Optimized lightweight asset delivery structured with Vercel single-page rewrite configurations'
    ],
    technologies: [
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 Variables',
      'CSS Grid & Flexbox',
      'IntersectionObserver',
      'Clipboard API',
      'Vercel'
    ],
    githubUrl: 'https://github.com/BALAJI-GORREPATI/InAmigos_Task_3',
    liveUrl: 'https://in-amigos-task-3.vercel.app/'
  }
];

// Actual verified internship experiences
export const initialInternships: Internship[] = [
  {
    id: 'vcodez',
    company: 'VCODEZ',
    role: 'Machine Learning Intern',
    domain: 'Machine Learning',
    duration: 'August 2025 – October 2025',
    workMode: 'Remote',
    location: '51, Rajiv Gandhi Salai, Sholinganallur, Tamil Nadu 600119',
    technologies: ['Python', 'Machine Learning Algorithms'],
    projects: [
      'Employee Attrition Prediction',
      'House Price Prediction',
      'Wine Classification'
    ],
    learningOutcomes:
      'Gained technical skills in Python and Machine Learning, along with practical knowledge through internship projects.',
    certificateUrl: '/certificates/vcodez-certificate.pdf'
  },
  {
    id: 'xylofy-ai',
    company: 'XYlofy AI',
    role: 'AI & Data Science Intern',
    domain: 'AI & Data Science',
    duration: '15 June 2026 – 15 July 2026',
    workMode: 'Online',
    technologies: ['Python', 'Machine Learning Algorithms'],
    projects: ['Stock Forecasting Prediction'],
    learningOutcomes:
      'Gained technical skills in Python and Machine Learning, along with practical knowledge through the internship project.',
    certificateUrl: '/certificates/xylofy-ai-certificate.pdf'
  },
  {
    id: 'inamigos',
    company: 'InAmigos',
    role: 'Web Development',
    domain: 'AI & Web Development',
    duration: '2 May 2026 – 16 May 2026',
    workMode: 'Online',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    projects: ['InAmigos Social Impact Website'],
    learningOutcomes:
      'Gained technical skills in HTML, CSS, and JavaScript, along with practical knowledge through the internship project.',
    certificateUrl: '/certificates/inamigos-certificate.pdf'
  }
];

// Verified certifications and professional development achievements
export const initialCertifications: Certification[] = [
  {
    id: 'tcs-ion-career-edge',
    name: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON – Tata Consultancy Services',
    startDate: '17 July 2025',
    issueDate: '31 July 2025',
    domain: 'Professional Development',
    certificateId: '240640-28668702-1016',
    description:
      'Successfully completed the TCS iON Career Edge – Young Professional course, covering communication, presentation, workplace readiness, IT foundational skills, and an overview of Artificial Intelligence.',
    skillsCovered: [
      'Communication Skills',
      'Presentation Skills',
      'Soft Skills',
      'Career Guidance Framework',
      'Resume Writing',
      'Group Discussion Skills',
      'Interview Skills',
      'Business Etiquette',
      'Effective Email Writing',
      'Telephone Etiquette',
      'Accounting Fundamentals',
      'IT Foundational Skills',
      'Overview of Artificial Intelligence'
    ],
    certificatePdfUrl: '/certificates/TCSION_SoftSkills.pdf'
  }
];
