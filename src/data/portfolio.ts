import type { PortfolioSnapshot } from '../types/portfolio'

export type {
  ProjectCategory,
  Project,
  ExperienceItem,
  EducationItem,
  SkillGroup,
  CourseItem,
  LanguageItem,
  ProfileData,
  SiteSettings,
  PortfolioSnapshot,
  ContactMessage,
} from '../types/portfolio'

export const DEFAULT_PORTFOLIO: PortfolioSnapshot = {
  profile: {
    name: 'Sumesh Shinde',
    initials: 'SS',
    role: 'Java Full-Stack Developer',
    location: 'Sangli / Pune, India',
    availability: 'Open to Full-Time SWE roles',
    email: 'sumeshshinde9@gmail.com',
    phone: '+91 87669 24531',
    whatsappUrl: 'https://wa.me/919503641102',
    githubUrl: 'https://github.com/Sumesh-Shinde',
    linkedinUrl: 'https://www.linkedin.com/in/sumesh-shinde-a469842a6',
    resumeUrl: 'https://flowcv.com/resume/em7hh1rnrq',
    resumeDownloadUrl:
      'https://drive.google.com/uc?export=download&id=1zZ_bRwuM3F-mOxWs5rEQoJr8qI_V_Jty',
    bio: 'Results-driven Java Full-Stack Developer with a strong foundation in Spring Boot, Hibernate ORM, MySQL/TiDB, and REST APIs, complemented by hands-on MERN stack experience. Currently teaching Computer Science at PVPIT, Sangli while actively shipping production-grade full-stack applications.',
    currentFocus: [
      'Spring Boot & Hibernate REST APIs',
      'React.js SPAs & state architecture',
      'TiDB / SQL schema & query optimization',
    ],
    heroHeadlinePrefix: 'Building scalable full-stack apps with',
    heroHeadlineHighlight: 'Java, Spring Boot & React',
    heroHeadlineSuffix: '.',
    heroSubtitle:
      "I'm Sumesh Shinde, a Java Full-Stack Developer and CS Assistant Professor shipping Spring Boot, Hibernate, TiDB, and MERN web applications from database design to responsive React interfaces.",
    heroStats: [
      { value: '40+', label: 'Students Mentored' },
      { value: 'Java + MERN', label: 'Full-Stack' },
      { value: 'Grade A', label: 'PG Diploma' },
    ],
    contactHeading: "Let's build something sharp together.",
    contactDescription:
      'Open to full-stack engineering roles, freelance web builds, and teaching collaborations. Fastest way to reach me is email or LinkedIn.',
    contactResponseNote: 'Typically replies within 24h',
    siteTitle: 'Sumesh Shinde — Java Full-Stack & MERN Developer',
    siteDescription:
      'Portfolio of Sumesh Shinde — Java Full-Stack Developer (Spring Boot, Hibernate, TiDB, MySQL) & MERN Engineer, and CS Assistant Professor in Sangli / Pune, India.',
  },
  projects: [
    {
      id: 'movie-management',
      title: 'Movie Management App (BookMyShow Clone)',
      category: 'Full Stack',
      year: '2026',
      summary:
        'Production-ready decoupled full-stack booking platform with CRUD movie listings, show scheduling, and real-time dynamic seat booking.',
      problem:
        'Handling concurrent seat selection, show schedules, and listing management demands transactional consistency across frontend state and relational storage.',
      solution:
        'Architected a React.js SPA (deployed on Vercel) talking to RESTful Spring Boot & Hibernate ORM APIs (Render), backed by TiDB Cloud Distributed SQL for reliable bookings.',
      highlights: [
        'Real-time dynamic seat tracking and selection flow inside a responsive React SPA',
        'Spring Boot & Hibernate ORM REST APIs managing movies, shows, and bookings',
        'TiDB Distributed SQL ensuring relational persistence & transactional consistency',
      ],
      stack: ['React.js', 'Spring Boot', 'Hibernate ORM', 'TiDB SQL'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      liveUrl: 'https://movie-hall-frontend-project.vercel.app/',
      previewKind: 'movie',
      featured: true,
      isPublished: true,
      sortOrder: 0,
    },
    {
      id: 'restaurant-ordering',
      title: 'Online Restaurant Menu & Ordering System',
      category: 'Full Stack',
      year: '2025',
      summary:
        'End-to-end MERN ordering workflow featuring responsive menu browsing, dynamic cart synchronization, and persistent backend orders.',
      problem:
        'Manual paper menus and disconnected order notes slow down peak-hour service and introduce avoidable billing mistakes.',
      solution:
        'Built a responsive React.js ordering interface paired with a Node.js, Express.js, and MongoDB backend for live cart updates and order records.',
      highlights: [
        'Dynamic cart quantity and subtotal synchronization across menu categories',
        'RESTful Node.js & Express backend storing structured order documents in MongoDB',
        'Mobile-first interface designed for fast, thumb-friendly browsing and checkout',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      previewKind: 'restaurant',
      featured: true,
      isPublished: true,
      sortOrder: 1,
    },
    {
      id: 'myntra-storefront',
      title: 'E-Commerce Storefront (Myntra Clone)',
      category: 'Frontend & UI',
      year: '2024',
      summary:
        'Deployed retail storefront exploring multi-category product grids, pricing badges, dynamic bag state, and responsive merchandising.',
      problem:
        'E-commerce catalogs pack hundreds of variants, discount badges, and live bag updates onto one screen without breaking responsiveness.',
      solution:
        'Built reusable product card components, structured category grids, and predictable cart state flows deployed live on Vercel.',
      highlights: [
        'Reusable product card and discount-pricing display system',
        'Predictable cart add/remove state management with live subtotal updates',
        'Responsive grid layout deployed and verified across desktop and mobile viewports',
      ],
      stack: ['React.js', 'JavaScript', 'CSS Grid', 'Vercel'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      liveUrl: 'https://myntraclone-delta.vercel.app/',
      previewKind: 'myntra',
      featured: true,
      isPublished: true,
      sortOrder: 2,
    },
    {
      id: 'tech-hub',
      title: 'Tech-Hub',
      category: 'Full Stack',
      year: '2025',
      summary:
        'A centralized full-stack learning and resource platform built for browsing, organizing, and managing developer topics.',
      problem:
        'Students and self-taught developers often lose hours jumping between scattered docs, tutorials, and bookmarks without a structured hub.',
      solution:
        'Designed a full-stack web platform with clean category navigation, RESTful CRUD endpoints, and structured database schemas for fast discovery.',
      highlights: [
        'REST API backend with structured validation and modular route handlers',
        'Clean responsive catalog UI with instant search and category filtering',
        'Normalized database schema built for painless content expansion',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      previewKind: 'tech-hub',
      featured: false,
      isPublished: true,
      sortOrder: 3,
    },
    {
      id: 'pocket-cafe',
      title: 'Pocket Cafe',
      category: 'Frontend & UI',
      year: '2024',
      summary:
        'Modern cafe storefront emphasizing warm visual hierarchy, crisp menu presentation, and frictionless mobile browsing.',
      problem:
        'Local food brands often rely on cluttered PDFs or dated pages that drop mobile visitors before they even see the menu.',
      solution:
        'Crafted a clean, responsive web experience highlighting signature offerings, quick category browsing, and effortless mobile navigation.',
      highlights: [
        'Mobile-first CSS layout scaling cleanly from phones to wide desktops',
        'Clear visual hierarchy guiding visitors straight to signature items',
        'Fast, lightweight assets for snappy initial page loads',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      previewKind: 'cafe',
      featured: false,
      isPublished: true,
      sortOrder: 4,
    },
    {
      id: 'portfolio-v2',
      title: 'Developer Portfolio v2',
      category: 'Frontend & UI',
      year: '2026',
      summary:
        'Editorial portfolio redesign engineered with dark/light theming, live project previews, a Ctrl+K command palette, and accessible motion.',
      problem:
        'Legacy CRA templates with heavy particle canvases hurt readability, mobile polish, and first-impression credibility.',
      solution:
        'Rebuilt from scratch on Vite, React, TypeScript, Tailwind CSS v4, and Framer Motion with strict design tokens and case-study modals.',
      highlights: [
        'Keyboard-first Ctrl+K command palette with quick jumps & theme toggle',
        'GPU-friendly Framer Motion transitions respecting reduced motion',
        'Semantic markup, zero broken assets, and full dark/light theme parity',
      ],
      stack: ['React.js', 'TypeScript', 'Tailwind v4', 'Framer Motion'],
      githubUrl: 'https://github.com/Sumesh-Shinde',
      liveUrl: 'https://portfolio-sumesh.vercel.app/',
      previewKind: 'portfolio',
      featured: false,
      isPublished: true,
      sortOrder: 5,
    },
  ],
  experiences: [
    {
      id: 'exp-pvpit',
      role: 'Assistant Professor',
      department: 'Department of Computer Science',
      organization:
        'Padmabhooshan Vasantraodada Patil Institute of Technology (PVPIT)',
      location: 'Sangli, Maharashtra',
      period: 'Jul 2026 – Present',
      type: 'Academic',
      bullets: [
        'Teaching Problem Solving in C to undergraduate CS students — emphasizing algorithmic thinking, structured programming, pointers, memory fundamentals, and hands-on labs.',
        'Appointed Deputy Senior Supervisor for Mid-Semester (MSE) and End-Semester (ESE) examinations, overseeing operations, schedule compliance, and academic integrity.',
        'Mentoring students in systematic debugging and problem decomposition while actively shipping full-stack software projects.',
      ],
      isPublished: true,
      sortOrder: 0,
    },
    {
      id: 'exp-zeal',
      role: 'Assistant Professor',
      department: 'Department of Information Technology',
      organization: 'Zeal College of Engineering & Research',
      location: 'Pune, Maharashtra',
      period: 'Sep 2025 – Jun 2026',
      type: 'Academic',
      bullets: [
        'Designed and delivered industry-aligned curriculum for Web Development (HTML5, CSS3, JavaScript, React.js) and Computer Networks.',
        'Mentored 40+ undergraduate students on academic mini-projects, improving completion quality through structured code reviews and debugging sessions.',
        'Translated complex backend architecture and system design concepts into accessible, project-based learning modules.',
      ],
      isPublished: true,
      sortOrder: 1,
    },
    {
      id: 'exp-rn-software',
      role: 'Junior .NET Developer (Internship)',
      organization: 'RN Software & Consultants',
      location: 'Kolhapur, Maharashtra',
      period: 'Jan 2024 – May 2024',
      type: 'Engineering',
      bullets: [
        'Developed ERP-based software modules using ASP.NET, C#, and MSSQL to automate business processes for enterprise clients.',
        'Optimized SQL database queries, improving backend response times across key reporting modules.',
        'Contributed across the full SDLC in an Agile team — requirements, implementation, sprint planning, code reviews, and client handoff.',
      ],
      isPublished: true,
      sortOrder: 2,
    },
  ],
  educations: [
    {
      id: 'edu-spark',
      degree: 'Postgraduate Diploma in Full-Stack Development',
      institution: 'Spark IT Training Institute',
      period: 'Jun 2024 – Feb 2025',
      detail: 'Grade: A',
      note: 'Top performer in Java Full Stack and Web Development modules; earned dual certifications.',
      isPublished: true,
      sortOrder: 0,
    },
    {
      id: 'edu-shivaji',
      degree: 'M.Sc (Technology) — Industrial Mathematics with Computer Applications',
      institution: 'Shivaji University, Kolhapur',
      period: 'Jul 2021 – Mar 2024',
      detail: '65.55%',
      note: 'Combined applied mathematics with DSA, OOP, DBMS, Numerical Methods, and Web Technologies.',
      isPublished: true,
      sortOrder: 1,
    },
  ],
  skillGroups: [
    {
      id: 'skills-languages',
      label: 'Languages',
      description: 'Core programming',
      skills: ['Java (Core & Adv)', 'JavaScript (ES6+)', 'C#', 'C', 'TypeScript'],
      sortOrder: 0,
    },
    {
      id: 'skills-backend',
      label: 'Backend',
      description: 'APIs & server logic',
      skills: [
        'Spring Boot',
        'Hibernate ORM',
        'Node.js',
        'Express.js',
        'JSP / Servlets',
        'ASP.NET Core',
        'RESTful APIs',
      ],
      sortOrder: 1,
    },
    {
      id: 'skills-frontend',
      label: 'Frontend',
      description: 'Interfaces & UI',
      skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
      sortOrder: 2,
    },
    {
      id: 'skills-db-cloud',
      label: 'Databases & Cloud',
      description: 'Storage & deployment',
      skills: [
        'TiDB (Distributed SQL)',
        'MySQL',
        'MSSQL',
        'MongoDB',
        'Git / GitHub',
        'Postman',
        'Vercel',
        'Render',
      ],
      sortOrder: 3,
    },
  ],
  coreConcepts: [
    'Data Structures & Algorithms',
    'OOP',
    'MVC Architecture',
    'System Design Fundamentals',
  ],
  coursesTaught: [
    {
      id: 'course-c',
      code: 'C / CS',
      title: 'Problem Solving in C',
      summary:
        'Algorithmic thinking, structured programming, control structures, pointers, memory fundamentals, and hands-on lab builds at PVPIT.',
      sortOrder: 0,
    },
    {
      id: 'course-wad',
      code: 'WAD',
      title: 'Web Development',
      summary:
        'Industry-aligned HTML5, CSS3, JavaScript, and React.js curriculum with real-world mini-project code reviews at Zeal College.',
      sortOrder: 1,
    },
    {
      id: 'course-cn',
      code: 'CN',
      title: 'Computer Networks',
      summary:
        'OSI/TCP-IP models, IP addressing, routing fundamentals, and practical networking concepts aligned with engineering standards.',
      sortOrder: 2,
    },
  ],
  teachingSubjects: [
    'Data Structures & Algorithms',
    'OOP (Java / C#)',
    'DBMS & SQL',
    'Numerical Methods',
    'System Design Basics',
    'REST API Development',
    'Git & Version Control',
    'Full-Stack Web Apps',
  ],
  certifications: [
    'Java Full Stack Developer Certification — Grade A',
    'Web Development Certification — Grade A',
  ],
  languages: [
    { id: 'lang-en', name: 'English', level: 'Professional Working', sortOrder: 0 },
    { id: 'lang-hi', name: 'Hindi', level: 'Full Professional', sortOrder: 1 },
    { id: 'lang-mr', name: 'Marathi', level: 'Native / Bilingual', sortOrder: 2 },
  ],
  siteSettings: {
    defaultTheme: 'dark',
    sectionVisibility: {
      work: true,
      about: true,
      experience: true,
      contact: true,
    },
    updatedAt: new Date().toISOString(),
  },
}

// Backwards-compatible named exports
export const PROFILE = DEFAULT_PORTFOLIO.profile
export const PROJECTS = DEFAULT_PORTFOLIO.projects
export const SKILL_GROUPS = DEFAULT_PORTFOLIO.skillGroups
export const CORE_CONCEPTS = DEFAULT_PORTFOLIO.coreConcepts
export const TEACHING_TAUGHT = DEFAULT_PORTFOLIO.coursesTaught
export const TEACHING_SUBJECTS = DEFAULT_PORTFOLIO.teachingSubjects
export const CERTIFICATIONS = DEFAULT_PORTFOLIO.certifications
export const LANGUAGES = DEFAULT_PORTFOLIO.languages
export const EXPERIENCE = DEFAULT_PORTFOLIO.experiences
export const EDUCATION = DEFAULT_PORTFOLIO.educations
