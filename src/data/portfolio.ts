/**
 * Central portfolio data — Harijan Anil Jiyalal.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Harijan Anil Jiyalal',
  displayName: 'Anil Harijan',
  firstName: 'ANIL',
  seriesTag: 'FULL-STACK DEVELOPER',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A HARIJAN ORIGINAL',
  role: 'Full-Stack Developer',
  tagline: ['Full-Stack Developer', 'MERN · Next.js · Laravel', 'AI Integration'],
  intro:
    'A passionate Full-Stack Developer building modern web platforms with MERN, Next.js, Laravel and AI Integration — crafting seamless user experiences from front-end to back-end.',
  location: 'India',
  email: 'anilv4481@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/anil2240/',
    github: 'https://github.com/Anilv4481',
  },
  resumePdf: '/assets/Anil_Harijan_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Anil Harijan',
  },
  interests: ['System Design', 'Cloud Computing', 'AI Integration'],
};

export const education = [
  {
    school: 'Veer Narmad South Gujarat University (VNSGU)', // Tumhari college/university
    place: 'Surat, Gujarat',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2016 – 2020', // Apna exact graduation year daal dena
    score: 'CGPA / Percentage 56.3%', // Apna score daal dena (ya ye line hata sakte ho)
  },
  {
    school: 'Gaurav Madhyamik Hindi Vidyalaya', // Yahan apne 12th ke school ka naam likho
    place: 'Surat, Gujarat',
    degree: 'Higher Secondary (Class XII)', // Stream likh sakte ho jaise Commerce / Science
    period: '2015 – 2016', // Passing year update kar lena
    score: 'Percentage 49%', // Apna 12th ka percentage daal dena
  },
  // Agar 10th (SSC) bhi add karna ho toh ye third object bhi rakh sakte ho:
  {
    school: 'Gaurav Prathmik Hindi Vidyalaya',
    place: 'Surat, Gujarat',
    degree: 'Secondary School Certificate (Class X)',
    period: '2012 – 2013',
    score: 'Percentage 58%',
  },
];

export const experience = [
  {
    company: 'Dental Laboratory Management System (Academic Industry Project)',
    role: 'Full-Stack Web Developer (Intern)',
    place: 'Surat, Gujarat',
    period: '6th Semester • BCA Final Year Project',
    points: [
      'Architected and developed a dual-module web application using PHP and MySQL to streamline service workflows for both laboratory staff and end users.',
      'Built dedicated management tools for dental laboratory equipment technicians to track orders, manage equipment logs, and handle service requests efficiently.',
      'Implemented accessible, user-friendly interfaces across client and staff portals to improve day-to-day operational speed and reduce manual tracking errors.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'policyguard-ai',
    title: 'PolicyGuard AI',
    year: '2026',
    genre: 'AI • NLP • LLM',
    logline: 'An AI-powered policy analysis platform across web, browser extension, mobile and desktop applications.',
    stack: ['Next.js', 'Node.js', 'NLP', 'LLM', 'REST API'],
    build: [
      'Built an AI-powered policy analysis platform across web, browser extension, mobile, and desktop applications, processing 500+ policy documents with 92% accuracy and reducing manual review time by 60% across 8 policy categories.',
      'Engineered LLM-based Q&A, key-information extraction, and REST API integration for 10+ document types, enabling real-time policy insights and reducing decision turnaround time by 45%.',
    ],
    features: [
      'LLM-based Q&A over policy documents',
      'Key-information extraction',
      'REST API integration for 10+ document types',
      'Web, browser extension, mobile & desktop apps',
      'Real-time policy insights',
    ],
    metrics: [
      { value: '500+', label: 'policy documents processed' },
      { value: '92%', label: 'accuracy' },
      { value: '60%', label: 'less manual review time' },
      { value: '45%', label: 'faster decision turnaround' },
      { value: '8', label: 'policy categories' },
    ],
    palette: { from: '#020d1f', via: '#0a3a7a', to: '#040710', accent: '#3b8eff' },
    motif: 'shield',
  },
  {
    id: 'payment-gateway',
    title: 'Payment Gateway System',
    year: '2026',
    genre: 'Full-Stack • Fintech • Microservices',
    logline: 'A full-stack UPI & card payment gateway built around a strict payment state machine.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Docker'],
    build: [
      'Built full-stack UPI & card payment gateway processing 1,000+ transactions at 99.8% uptime with a strict payment state machine (processing → success/failed).',
      'Dockerized microservice architecture cut deployment setup by 70%; backend optimizations reduced API response time by 40% and tripled throughput under load.',
    ],
    features: [
      'UPI & card payments',
      'Strict payment state machine (processing → success / failed)',
      'Dockerized microservice architecture',
      'Backend optimizations for load',
    ],
    metrics: [
      { value: '1,000+', label: 'transactions processed' },
      { value: '99.8%', label: 'uptime' },
      { value: '70%', label: 'less deployment setup' },
      { value: '40%', label: 'faster API response' },
      { value: '3×', label: 'throughput under load' },
    ],
    github: 'https://github.com/AnilHarijan/Payment-gateway-system-Project',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'multi-tenant-saas',
    title: 'Multi-Tenant SaaS Platform',
    year: '2026',
    genre: 'SaaS • Security • DevOps',
    logline: 'Shared-database multi-tenancy with strict tenant isolation and 4-level JWT/RBAC.',
    stack: ['Laravel', 'React', 'MySQL', 'Docker Compose'],
    build: [
      'Architected shared-database multi-tenancy for 50+ concurrent tenants with strict tenant_id isolation and 4-level JWT/RBAC, achieving zero unauthorized-access incidents across 200+ users.',
      'Implemented Docker Compose one-command deployment, reducing environment setup time from 45 minutes to under 2 minutes.',
    ],
    features: [
      'Shared-database multi-tenancy',
      'Strict tenant_id isolation',
      '4-level JWT / RBAC',
      'One-command Docker Compose deployment',
    ],
    metrics: [
      { value: '50+', label: 'concurrent tenants' },
      { value: '200+', label: 'users' },
      { value: '0', label: 'unauthorized-access incidents' },
      { value: '45m → <2m', label: 'environment setup time' },
    ],
    github: 'https://github.com/AnilHarijan/Multi-Tenant-SaaS-Platform',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'algouniversity',
    title: 'Tech Fellow',
    org: 'AlgoUniversity',
    detail: 'Selected through competitive national selection — advanced DSA, algorithm optimization, and competitive coding.',
    laurel: 'National Selection',
  },
  {
    id: 'flipkart-grid',
    title: 'Semi-Finalist',
    org: 'Flipkart GRiD 7.0',
    detail: 'Competed among top national engineering talent.',
    laurel: 'Semi-Finalist',
    link: 'https://drive.google.com/file/d/16pXA2hssyJqlYMr27wfi6U4bjKDLvh9f/view?usp=drive_link',
  },
  {
    id: 'branch-topper',
    title: 'Branch Topper',
    org: 'B.Tech CSE',
    detail: '9.24 SGPA for the semester.',
    laurel: 'Branch Topper',
  },
  {
    id: 'competitive-coding',
    title: '850+ Problems Solved',
    org: 'LeetCode • GFG • CodeChef',
    detail: 'LeetCode: 350+ DSA problems (peak rating 1442). GFG: 300+ problems (rating 1436). CodeChef: 200+ problems.',
    laurel: 'Competitive Coding',
  },
  {
    id: 'hackerrank',
    title: '5-Star Badges',
    org: 'HackerRank',
    detail: '5-star badges in JavaScript, Python, SQL, and Problem Solving.',
    laurel: 'Four Categories',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'MongoDB', name: 'MongoDB Certified Associate Developer', link: 'https://www.credly.com/badges/fd3362bd-743a-4c4d-a68e-b1fdc5d46811/public_url' },
  { issuer: 'AWS', name: 'AWS Certified AI Practitioner', link: 'https://drive.google.com/file/d/1h8e5p0a9T6f5gBaOP2ROfwWHZfkkspGn/view?usp=drive_link' },
  { issuer: 'AWS', name: 'AWS Academy Graduate – Cloud Foundations', link: 'https://www.credly.com/badges/2d4810f9-3dbe-444d-99b9-61312ea5e7df/public_url' },
  { issuer: 'GitHub', name: 'GitHub Foundations', link: 'https://drive.google.com/file/d/1o0fkCAMRWTg1oMwxlqu6t6wnOpBv66Vq/view?usp=sharing' },
  { issuer: 'Pearson', name: 'IT Specialist – HTML and CSS', link: 'https://www.credly.com/badges/e4a55298-e396-41d8-a032-283aafe9fab7/public_url' },
  { issuer: 'NPTEL', name: 'Database Management System', link: 'https://drive.google.com/file/d/1MqkJHchXeaGD4S8mzPmEGxEYddAsxAjN/view?usp=drive_link' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 1', link: 'https://www.credly.com/badges/9cdd4d55-6ecc-463f-b254-811ccdd0539c/public_url' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 2', link: 'https://www.credly.com/badges/0e1b036e-4318-4c8e-b750-2aca77314442/public_url' },
  { issuer: 'Cisco', name: 'HTML Essentials', link: 'https://www.credly.com/badges/eb27ca95-3b2a-4948-bef9-0385d1d49055/public_url' },
  { issuer: 'Cisco', name: 'CSS Essentials', link: 'https://www.credly.com/badges/3b37497f-6a61-4889-af3c-ed337a460a0b/public_url' },
  { issuer: 'Cisco', name: 'Python Essentials 1', link: 'https://www.credly.com/badges/0e21e3eb-d8ef-4770-95d7-dcbd6f8696b1/public_url' },
  { issuer: 'Oracle', name: 'Oracle Certified Foundations Associate – Database', link: 'https://drive.google.com/file/d/10-DzabbcH2vHrI6bAohoT8czKRZMa2kV/view?usp=drive_link' },
  { issuer: 'Udemy', name: 'Microsoft Azure Hands-On Training (AZ-900, AZ-104, AZ-305)', link: 'https://drive.google.com/file/d/1KrXClhY0nJ3Acxs7DioNf4Q1rpaMvgPT/view?usp=sharing' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'JavaScript is the primary language',
    skills: [
      { name: 'JavaScript', mono: 'Js', note: 'Primary' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'PHP', mono: 'Php' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS / Tailwind', mono: 'Cs' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Laravel', mono: 'La' },
    ],
  },
  {
    id: 'ai',
    title: 'AI Integration',
    subtitle: 'Intelligent features',
    skills: [
      { name: 'LLM APIs', mono: 'Ll' },
      { name: 'OpenAI', mono: 'Oa' },
      { name: 'NLP', mono: 'Nl' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'Shipping & architecture',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Docker Compose', mono: 'Dc' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Microservices', mono: 'Ms' },
      { name: 'JWT Auth', mono: 'Jw' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Indexing • Normalization',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'PostgreSQL', mono: 'Pg' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Always learning',
    skills: [
      { name: 'System Design', mono: 'Sd' },
      { name: 'Cloud Computing', mono: 'Cl' },
      { name: 'AI Integration', mono: 'Ai' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped.
 */
export const skillEvidence: Record<string, string[]> = {
  JavaScript: ['Payment Gateway System', 'Cisco JavaScript Essentials 1 & 2'],
  TypeScript: ['Multi-Tenant SaaS Platform'],
  PHP: ['Multi-Tenant SaaS Platform (Laravel)'],
  Python: ['PolicyGuard AI', 'Cisco Python Essentials 1'],
  React: ['Payment Gateway System', 'Multi-Tenant SaaS Platform'],
  'Next.js': ['PolicyGuard AI'],
  HTML: ['Pearson IT Specialist – HTML and CSS', 'Cisco HTML Essentials'],
  'CSS / Tailwind': ['Pearson IT Specialist – HTML and CSS', 'Cisco CSS Essentials'],
  'Node.js': ['Payment Gateway System', 'Multi-Tenant SaaS Platform'],
  'Express.js': ['Payment Gateway System'],
  Laravel: ['Multi-Tenant SaaS Platform'],
  'LLM APIs': ['PolicyGuard AI'],
  OpenAI: ['PolicyGuard AI'],
  NLP: ['PolicyGuard AI'],
  Docker: ['Payment Gateway System'],
  'Docker Compose': ['Multi-Tenant SaaS Platform'],
  'REST APIs': ['PolicyGuard AI'],
  Microservices: ['Payment Gateway System'],
  'JWT Auth': ['Multi-Tenant SaaS Platform'],
  'Git / GitHub': ['GitHub Foundations'],
  MongoDB: ['MongoDB Certified Associate Developer'],
  MySQL: ['Multi-Tenant SaaS Platform'],
  PostgreSQL: ['Payment Gateway System'],
  DBMS: ['NPTEL Database Management System', 'Oracle Database Foundations'],
  DSA: ['AlgoUniversity Tech Fellow', '850+ problems solved'],
  'Cloud Computing': ['AWS Certified AI Practitioner', 'AWS Academy Cloud Foundations'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const blue: Palette = { from: '#020d1f', via: '#0a3a7a', to: '#040710', accent: '#3b8eff' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2021 – 2023',
    synopsis: 'Intermediate years at Sri Chaitanya Junior College, Kakinada — Mathematics, Physics and Chemistry.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'BIEAP, MPC at Sri Chaitanya Junior College, Kakinada — finishing with a score of 925/1000.',
        tags: ['MPC', 'BIEAP'],
        runtime: 'Jun 2021 – May 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Engineering',
    period: '2023 – Present',
    synopsis: 'B.Tech in Computer Science & Engineering at Aditya Engineering College, Surampalem.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Computer Science & Engineering — CGPA 9.10.',
        tags: ['B.Tech', 'CSE', 'CGPA 9.10'],
        runtime: 'Oct 2023 – Present',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Topper',
        description: 'CSE Branch Topper with a 9.24 SGPA for the semester.',
        tags: ['9.24 SGPA', 'Branch Topper'],
        runtime: 'One semester',
        palette: blue,
      },
      {
        code: 'S02 E03',
        title: 'The Problem Solver',
        description: 'LeetCode 350+ (peak 1442), GFG 300+ (1436), CodeChef 200+ and HackerRank 5-star badges.',
        tags: ['DSA', 'LeetCode', 'GFG', 'CodeChef', 'HackerRank'],
        runtime: '850+ problems',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2025 – 2026',
    synopsis: 'One year of intensive Full-Stack Development training as a Trainee at Technical Hub Pvt Ltd.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Trainee',
        description: 'Intensive Full-Stack Development training covering frontend, backend, database integration and deployment workflows.',
        tags: ['FSD', 'Frontend', 'Backend', 'Databases'],
        runtime: 'May 2025 – Jun 2026',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Developer',
        description: 'Developed responsive web applications — user interfaces, server-side logic and database connectivity with MERN & Laravel.',
        tags: ['React', 'Node.js', 'Laravel', 'Next.js'],
        runtime: 'Technical Hub',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The Deployer',
        description: 'Deployed and managed web applications with version control, debugging and end-to-end development practices.',
        tags: ['Git / GitHub', 'Deployment', 'Docker'],
        runtime: 'Technical Hub',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'Three Originals — an AI platform, a payment gateway and a multi-tenant SaaS — plus national-level recognition.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The AI Builder',
        description: 'PolicyGuard AI — LLM-based Q&A and key-information extraction across 500+ policy documents at 92% accuracy.',
        tags: ['Next.js', 'NLP', 'LLM', 'AI Integration'],
        runtime: '2026',
        palette: blue,
      },
      {
        code: 'S04 E02',
        title: 'The Architect',
        description: 'Payment Gateway System and Multi-Tenant SaaS Platform — state machines, microservices, tenant isolation and RBAC.',
        tags: ['Node.js', 'Laravel', 'MySQL', 'Docker'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Fellow',
        description: 'Selected as a Tech Fellow at AlgoUniversity and reached the Semi-Finals of Flipkart GRiD 7.0.',
        tags: ['AlgoUniversity', 'Flipkart GRiD 7.0'],
        runtime: 'National stage',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The interests on the resume point to the next arc of the story.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring System Design, Cloud Computing and AI Integration at scale.',
        tags: ['System Design', 'Cloud', 'AI Integration'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'JavaScript', detail: 'Listed as primary · Full-stack usage', palette: amber },
  { label: 'The AI Original', title: 'PolicyGuard AI', detail: '500+ documents • 92% accuracy', palette: blue },
  { label: 'Biggest stage', title: 'Flipkart GRiD 7.0', detail: 'Semi-Finalist', palette: ocean },
  { label: 'National selection', title: 'AlgoUniversity', detail: 'Tech Fellow', palette: violet },
  { label: 'Academic high', title: 'Branch Topper', detail: '9.24 SGPA in CSE', palette: jade },
  { label: 'Cloud credential', title: 'AWS AI Practitioner', detail: 'AWS Certified', palette: amber },
  { label: 'Problems solved', title: '850+', detail: 'LeetCode 350+ • GFG 300+ • CodeChef 200+', palette: blue },
  { label: 'The training arc', title: '1 Year of FSD', detail: 'Technical Hub Pvt Ltd', palette: ocean },
  { label: 'Database credential', title: 'MongoDB', detail: 'Certified Associate Developer', palette: jade },
  { label: 'Current focus', title: 'AI Integration', detail: 'with System Design & Cloud', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

// export const introSlides: IntroSlide[] = [
//   {
//     kicker: 'Education',
//     title: 'B.Tech · CSE',
//     lines: ['Aditya Engineering College, Surampalem', 'October 2023 – Present'],
//     chips: ['CGPA 9.10'],
//   },
//   {
//     kicker: 'Skills',
//     title: 'MERN first.',
//     lines: ['JavaScript, TypeScript, PHP · React, Next.js, Laravel, Node.js', 'MongoDB, MySQL, PostgreSQL · Docker, REST, JWT'],
//     chips: ['JavaScript', 'React', 'Next.js', 'Laravel', 'Node.js', 'MongoDB'],
//   },
//   {
//     kicker: 'Training',
//     title: 'The Training Arc',
//     lines: ['One year of intensive Full‑Stack Development training', 'Trainee · Technical Hub Pvt Ltd · May 2025 – June 2026', 'Frontend · Backend · Databases · Deployment'],
//   },
//   {
//     kicker: 'Projects',
//     title: 'Three Originals',
//     lines: ['PolicyGuard AI — 500+ documents, 92% accuracy', 'Payment Gateway — 1,000+ transactions, 99.8% uptime', 'Multi-Tenant SaaS — 50+ tenants, zero unauthorized access'],
//   },
//   {
//     kicker: 'Achievements',
//     title: 'Top Moments',
//     lines: ['Tech Fellow — AlgoUniversity', 'Semi-Finalist — Flipkart GRiD 7.0', 'CSE Branch Topper — 9.24 SGPA'],
//   },
//   {
//     kicker: 'Certified',
//     title: `${13} Certifications`,
//     lines: ['AWS · MongoDB · Oracle · GitHub · Pearson', 'NPTEL · Cisco · Udemy'],
//   },
//   {
//     kicker: 'Current mission',
//     title: 'Now exploring',
//     lines: ['System Design · Cloud Computing · AI Integration at Scale'],
//   },
// ];
export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'BCA · Computer Applications',
    lines: ['Veer Narmad South Gujarat University (VNSGU)', 'Surat, Gujarat'],
    chips: ['Computer Applications'], // Chaaho toh yahan apna CGPA ya graduation year daal dena
  },
  {
    kicker: 'Skills',
    title: 'Full-Stack & Cloud.',
    lines: [
      'JavaScript, TypeScript, Python, Go, PHP · React, Next.js, Node.js, Flask',
      'PostgreSQL, MySQL, SQLite, Supabase · Docker, Nginx, Linux VPS',
    ],
    chips: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL'],
  },
  {
    kicker: 'Experience',
    title: 'Project & Dev Arc',
    lines: [
      'Dental Laboratory Management System · Full-Stack Web Developer (Intern)',
      'Dual-module PHP & MySQL portal for lab staff, technicians & clients',
      'End-to-End Frontend · Backend · Linux VPS Deployment',
    ],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: [
      'MeghaStream — Async Telegram bot & token verification on PostgreSQL',
      'PaytmService — Multi-tenant UPI gateway with strict state machine',
      'Honeybox — Cloud storage & JWT chunked media streaming backend',
    ],
  },
  {
    kicker: 'Strengths',
    title: 'Core Highlights',
    lines: [
      'Production VPS Deployment — Nginx, PM2, Docker & SSL',
      'Multi-Tenant Backend Architecture & Webhook Automation',
      'Responsive UI Engineering with React, Next.js & Tailwind CSS',
    ],
  },
  {
    kicker: 'Certified',
    title: 'Certifications & Badges',
    lines: ['Platzi · Academlo · Full-Stack Web Development', 'JavaScript · React.js · Backend APIs'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Scalable SaaS Systems · Cloud Infrastructure · High-Performance Web Apps'],
  },
];

export type ProfileId = 'anil' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'anil',
    name: 'Anil',
    blurb: 'Full portfolio, in order',
    color: '#0e5fd8',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: blue },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: blue },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
