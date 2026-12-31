// Navigation configuration
export const navLinks = [
  {
    name: 'About',
    url: '#about'
  },
  {
    name: 'Experience',
    url: '#experience'
  },
  {
    name: 'Work',
    url: '#projects'
  },
  {
    name: 'Blog',
    url: '#blog'
  },
  {
    name: 'Contact',
    url: '#contact'
  }
];

// Social media links
export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/nishadkindre',
    icon: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/nishad-kindre',
    icon: 'linkedin'
  },
  {
    name: 'Twitter',
    url: 'https://x.com/NishadKindre',
    icon: 'twitter'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/nishadkindre',
    icon: 'instagram'
  }
  // {
  //   name: 'NPM',
  //   url: 'https://www.npmjs.com/nishadkindre',
  //   icon: 'npm',
  // }
];

// Skills and technologies
export const skills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'MySQL', 'Docker'];

// Work experience data
export const workExperience = [
  {
    title: 'Full Stack Developer',
    company: 'medtigo',
    url: 'https://medtigo.com',
    range: 'Nov 2024 - Present',
    // headline numbers shown as callouts; keep them in step with the description
    // highlights: [
    //   { value: '$2.5M+', label: 'invoiced across 5K+ automated invoices' },
    //   { value: '~80%', label: 'faster LMS API responses' },
    //   { value: '$300K+', label: 'in credit transactions handled' }
    // ],
    description: [
      // 'Designed comprehensive database architecture and delivered full-stack features for global healthcare professionals',
      // 'Automated licensing invoice workflow for US healthcare professionals with QuickBooks integration, processing invoices in real-time, with 5K+ invoices ($2.5M+) and $2M+ payments handled to date with zero manual intervention post invoice creation',
      'Automated licensing invoices for US healthcare professionals through QuickBooks, created in real time: 5K+ invoices ($2.5M+) and $2M+ in payments to date, with no manual steps after creation',
      // "Replaced Clerk Chat's shared client-chat workflow with job-specific Twilio messaging system featuring dedicated phone numbers, two-way messaging, file sharing, scheduled communications, and sender/read tracking, improving conversation traceability and reducing confusion across teams handling multiple jobs for the same client",
      "Replaced Clerk Chat's shared client-chat workflow with job-specific Twilio messaging (dedicated numbers, two-way texts, file sharing, scheduling, read tracking), cutting confusion for teams handling several jobs for one client",
      "Built revenue analytics module for senior management: KPI comparisons, financial breakdowns, historical trends and automated data verification",
      // 'Created automated PDF certificate generation system for course certification, replacing manual Figma workflows and paid third-party services to improve accuracy, speed, and reduce operational costs',
      'Automated course certificate PDFs, replacing manual Figma work and paid third-party services. Faster, more accurate and cheaper',
      // "Implemented MFA setup across medtigo platform, adding an extra layer of account security as part of the platform's SOC compliance initiatives",
      "Added multi-factor authentication across the medtigo platform as part of its SOC 2 compliance work",
      // 'Built a hierarchical invoice analytics dashboard (year → month → day) for senior management with calendar and chart views, enabling trend analysis of invoice volume, revenue, and distinct users across time periods',
      // 'Improved crucial cross-platform LMS API response time by ~80%, replacing N+1 query patterns with batched parallel processing and reducing queries from O(N) to O(1)',
      'Cut response time on a core LMS API by ~80% by replacing N+1 queries with batched, parallel ones (O(N) → O(1))',
      // 'Built a ledger-based credit management system to track user transactions with full auditability, ensuring accurate balance computation and enabling scalable credit-based workflows, handling $300K+ in credit transactions to date',
      // 'Built an SMS-based communication system using Twilio for consultation workflows, enabling automated notifications and real-time messaging between users and internal teams',
      'Built a ledger-based credit system with a full audit trail, which has handled $300K+ in credit transactions',
      'Built multi-currency payments with Stripe and Razorpay across multiple products.',
      // 'Led modernization initiative migrating legacy codebase to current frameworks, establishing best practices and improving system performance',
      // 'Implemented bulk onboarding system to process over 100K users, handle duplicates, ensure data quality, and manage system load to avoid failures',
    ]
  },
  {
    title: 'Intern - Full Stack Developer',
    company: 'medtigo',
    url: 'https://medtigo.com',
    range: 'May 2024 - Nov 2024',
    // highlights: [{ value: '70%', label: 'smaller application bundle' }],
    description: [
      // 'Implemented SOC 2 compliance features ensuring enterprise security standards',
      'Shipped SOC 2 compliance features to meet enterprise security standards',
      // 'Led website transformation project, modernizing legacy UI to modern scalable design system',
      'Led a website redesign, replacing the legacy UI with a scalable design system',
      // 'Reduced application bundle size by 70% through code optimization and efficient asset management',
      'Cut application bundle size by 70% through code optimisation and leaner assets',
      // 'Created real-time quiz tracking capabilities and detailed user engagement metrics',
      'Built real-time quiz tracking and detailed engagement metrics',
      // 'Developed a centralized “My Learning” dashboard to manage course lifecycle (purchase → progress → certification), improving user navigation and visibility of course status',
      'Built a “My Learning” dashboard that follows each course from purchase to progress to certification',
      // 'Built a manuscript workflow management system with centralized tracking, task management, and audit logs, improving visibility and coordination across journal publication stages',
      'Built a manuscript workflow system with central tracking, task management and audit logs across publication stages'
    ]
  }
];

// Featured projects
export const featuredProjects = [
  {
    title: 'medtigo Conference',
    description: "Event registration for medtigo's annual health conferences, with abstract submission and payments in INR and USD",
    technologies: ['React', 'Vite', 'Razorpay', 'Stripe', 'Node.js', 'Express', 'MySQL'],
    external: 'https://conference.medtigo.com',
    image: './featured-projects/medtigo-conference.png'
  },
  {
    title: 'GitFlex',
    // description: 'A platform for developers to showcase their GitHub Profile with enhanced features like analytics, one page portfolio & more.',
    description: 'Turns a GitHub profile into a one-page portfolio with analytics',
    technologies: ['React', 'Tailwind CSS', 'GitHub API', 'PWA'],
    github: 'https://github.com/nishadkindre/gitflex',
    external: 'https://gitflexx.vercel.app',
    image: './featured-projects/gitflex-new.png'
  },
  // {
  //   title: 'SQLHub',
  //   description: 'A SQL learning platform that runs entirely in your browser. Practice with real databases, execute complex queries, and master SQL without any setup or backend.',
  //   technologies: ['React', 'Material-UI', 'SQL', 'Real-time DB'],
  //   github: 'https://github.com/nishadkindre/sqlhub',
  //   external: 'https://sqlhub.vercel.app',
  //   image: './featured-projects/sqlhub.png'
  // },
  {
    title: 'RupeeShift',
    // description: 'Financial analysis tool to understand USD/INR exchange rate movements',
    description: 'Shows what USD/INR movement does to a salary, contract or budget, month by month',
    technologies: ['TypeScript', 'React', 'Recharts'],
    github: 'https://github.com/nishadkindre/rupee-shift',
    external: 'https://rupee-shift.vercel.app/',
    image: './featured-projects/rupee-shift.png'
  },
  // {
  //   title: 'Nova UI',
  //   description: 'A modern, JavaScript-first UI component library with 8 essential components & Storybook documentation. Perfect for learning modern React development.',
  //   technologies: ['TypeScript', 'React', 'Storybook', 'npm package'],
  //   github: 'https://github.com/nishadkindre/nova-ui',
  //   external: 'https://nova-ui.vercel.app/',
  //   image: './featured-projects/nova-ui.png'
  // }
];

// Other notable projects
export const otherProjects = [
  {
    title: 'Nova UI',
    description: 'A React component library, documented in Storybook',
    technologies: ['TypeScript', 'React', 'Storybook', 'npm package'],
    github: 'https://github.com/nishadkindre/nova-ui',
    external: 'https://nova-ui.vercel.app/',
    image: './featured-projects/nova-ui.png'
  },
  {
    title: 'SQLHub',
    description: 'Practise SQL in your browser. No setup, no backend',
    technologies: ['React', 'Material-UI', 'SQL', 'Real-time DB'],
    github: 'https://github.com/nishadkindre/sqlhub',
    external: 'https://sqlhub.vercel.app'
  },
  {
    title: 'Viewport Sense',
    description: 'A lightweight library for viewport-aware, responsive web apps',
    technologies: ['npm package', 'TypeScript', 'React Hooks'],
    github: 'https://github.com/nishadkindre/viewport-sense',
    external: 'https://www.npmjs.com/package/viewport-sense'
  },
  {
    title: 'JS Exercises',
    description: 'Interactive JavaScript exercises for practice and interview prep',
    technologies: ['JavaScript', 'Interview Prep', 'Coding Challenges'],
    github: 'https://github.com/nishadkindre/js-exercises'
  },
  // {
  //   title: 'NoteKeep',
  //   description: 'A full stack CRUD note-taking app with user authentication and responsive design.',
  //   technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
  //   github: 'https://github.com/nishadkindre/notekeep-app-client',
  //   external: 'https://notekeepapp.vercel.app'
  // },
  {
    title: 'Python Module Info',
    description: 'A CLI tool that shows details of installed Python modules',
    technologies: ['Python', 'CLI'],
    github: 'https://github.com/nishadkindre/python-projects/tree/main/ModuleInfo'
  },
  // {
  //   title: 'Portfolio Website',
  //   description: 'Personal portfolio website showcasing projects and skills with smooth animations.',
  //   technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
  //   github: 'https://github.com/nishadkindre/portfolio',
  //   external: 'https://nishadkindre.vercel.app'
  // }
];

// Personal information
export const personalInfo = {
  name: 'Nishad Kindre',
  email: 'nishadkindre@gmail.com',
  location: 'Pune, India',
  resumeUrl: '../../public/Nishad_Kindre_Developer_Resume_2026.pdf'
};
