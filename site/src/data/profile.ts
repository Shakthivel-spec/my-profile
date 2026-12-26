// Every fact on the site comes from Shakthivel_Resume_ATS_Optimized.docx. Do not add claims that are not in the resume.
export const PROFILE = {
  name: 'Shakthivel',
  initial: 'S',
  title: 'Software Developer',
  city: 'Chennai',
  email: 'shakthivel801@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shakthi-vel-078891142',
  github: 'https://github.com/Shakthivel-spec',
  resumePdf: './Shakthivel_Resume_ATS_Optimized.pdf',
  summary:
    'Full-stack software, built from database to deployment. Laravel, Node.js and React for enterprise and government teams.',
  roles: ['Full-stack', 'Laravel', 'React', 'Node.js'],
  heroVideo:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261218_054309_b09a4384-16cb-4fdf-86fe-cf74feff578e.mp4',
}

export type Project = {
  id: string
  title: string
  tag: string
  subtitle: string
  tech: string[]
  points: string[]
}

// In22 Labs systems (Jan 2026 to present), copied from the resume bullets.
export const PROJECTS: Project[] = [
  {
    id: 'hrms', title: 'Team22 HRMS', tag: 'Web + Android', subtitle: 'Human Resource Management System',
    tech: ['Node.js', 'React.js', 'React Native', 'REST APIs'],
    points: [
      'Full-stack HRMS: a React.js web application and a React Native Android app backed by Node.js REST APIs.',
      'Organization and employee management with role-based access control across the web, mobile and backend layers.',
      'Attendance management with face authentication and geolocation-based attendance, plus subscription management with organization-specific user limits.',
      'Deployed to production and published the Android app on Google Play as Team22-HRMS.',
    ],
  },
  {
    id: 'nhm-finance', title: 'NHM Finance', tag: 'E-governance', subtitle: 'SNA SPARSH fund flow management system',
    tech: ['Laravel', 'Eloquent', 'Queues', 'Middleware', 'PHP', 'MySQL', 'Supervisor'],
    points: [
      'Fund-flow system for budget allocation, reallocation and withdrawal, with multi-stage approval chains (ROP Approval, Mother Sanction) and beneficiary payment processing.',
      'MIS reports and real-time financial dashboards across four organizational levels: Treasury, HOA, Agency and District.',
      'User management, bulk upload and validation, using queued Laravel jobs for long-running Excel and CSV imports run by Supervisor workers on Linux.',
      'Tally accounting integration through a service layer with authentication, retry handling, validation and request logging.',
      'Security hardening with custom middleware (menu-level access, single-session enforcement, session integrity checks, SSRF protection, Content Security Policy, security headers) and OTP-based password reset.',
    ],
  },
  {
    id: 'nhm-hmis', title: 'NHM-HMIS', tag: 'E-governance', subtitle: 'Hospital / Health Management Information System',
    tech: ['Laravel', 'PHP', 'MySQL', 'Laravel Sanctum', 'Firebase Cloud Messaging', 'PHPUnit'],
    points: [
      'Institution management, a user portal and role-based access control, with facility-scoped access enforced through middleware.',
      'Inspection and observation workflows with history tracking and status management, plus institution-wise dashboards, admin configuration and master-data modules.',
      'Token-authenticated REST APIs (Laravel Sanctum) for mobile access, Firebase Cloud Messaging notifications for inspection assignments, and a scheduled Artisan reminder command.',
      'PHPUnit feature tests and Artisan commands to import district and block master data; redesigned the inspection history view (status badges, sticky header, search, export).',
    ],
  },
  {
    id: 'tn-fd', title: 'TN-FD Knowledge Intelligence', tag: 'AI', subtitle: 'AI chat and document-search platform',
    tech: ['Laravel', 'Python', 'FastAPI', 'Qdrant', 'Docker Compose'],
    points: [
      'AI chat and document-search platform combining Retrieval-Augmented Generation (RAG) with LLM integration.',
      'Natural-language-to-SQL pipeline of cooperating agents (retriever, query builder, SQL generator, synthesizer) so users can query structured data in plain language.',
      'Laravel connected to the FastAPI service through API service classes, with role-based middleware and a guest search limit; MySQL and Qdrant set up with Docker Compose.',
    ],
  },
  {
    id: 'tender', title: 'Tender Intelligence', tag: 'AI', subtitle: 'Tender search with AI-assisted analysis',
    tech: ['Laravel', 'Python', 'FastAPI', 'Claude API'],
    points: [
      'Tender search platform with AI-assisted analysis of scraped tender data, using the Claude API and web research features through Laravel service classes.',
      'Automated scraping workflows with run-status tracking, plus keyword-based search and notifications.',
    ],
  },
  {
    id: 'pmis', title: 'NHM-TN PMIS', tag: 'E-governance', subtitle: 'Program management information system',
    tech: ['Laravel', 'PHP', 'MySQL'],
    points: ['Project and program management workflow modules with user administration, reporting and dashboards for program monitoring.'],
  },
  {
    id: 'nippon', title: 'NHM Nippon', tag: 'E-governance', subtitle: 'Administrative and mobile API work',
    tech: ['CodeIgniter 4', 'PHP', 'MySQL'],
    points: ['Administrative and user-management modules with reporting, and revised mobile REST APIs, including changes for a security audit.'],
  },
]

// Divinfosys client projects (Aug 2021 to Nov 2025).
export type ClientProject = { id: string; title: string; tag: string; desc: string; stack: string }
export const CLIENT_PROJECTS: ClientProject[] = [
  { id: 'shopyfest', title: 'Shopyfest', tag: 'E-commerce', desc: 'E-commerce backend and payments.', stack: 'Backend, Razorpay, PayPal' },
  { id: 'bea', title: 'Bea Site', tag: 'E-commerce', desc: 'Bharath Electronics e-commerce.', stack: 'Front end and back end' },
  { id: 'amazon', title: 'Amazon Seller Center', tag: 'Automation', desc: 'Listing and inventory automation.', stack: 'Amazon SP API' },
  { id: 'navilu', title: 'Navilu LMS', tag: 'CRM', desc: 'Zoho Bigin lead management.', stack: 'Zoho Bigin CRM' },
  { id: 'blue', title: 'Project Blue', tag: 'Marketing', desc: 'Google Campaign API lead uploads.', stack: 'Google Campaign API' },
  { id: 'eprice', title: 'Eprice Track', tag: 'Data', desc: 'Competitor price tracking.', stack: 'Sathya Stores price tracking' },
  { id: 'aws', title: 'AWS Scraper Tool', tag: 'Data', desc: 'Selenium and MongoDB scraper.', stack: 'Selenium, MongoDB' },
  { id: 'protocol', title: 'Protocol Hero', tag: 'Workflow', desc: 'Task and protocol management.', stack: 'User input, location data' },
]

export const EXPERIENCE = [
  {
    role: 'Software Developer', org: 'In22 Labs', place: 'Chennai', dates: 'Jan 2026 – Present',
    note: 'Delivering 7 e-governance, enterprise and AI systems. Owning features from database to UI to deployment.',
  },
  {
    role: 'Web Developer', org: 'Divinfosys', place: 'Madurai', dates: 'Aug 2021 – Nov 2025',
    note: 'Built Laravel and React apps for multiple clients; led a development team. Payments, Amazon SP API and Zoho Bigin integrations.',
  },
  {
    role: 'Retail Snacks Distribution Partner', org: 'Self-employed', place: 'Non-software', dates: 'May 2017 – Aug 2021',
    note: 'Ran a distribution business across 4 districts before moving into web development.',
  },
  {
    role: 'B.Tech, Information Technology', org: 'SCSVMV University', place: 'Kanchipuram', dates: '2013 – 2017',
    note: 'GPA 7.4.',
  },
]

export const SKILLS = [
  { group: 'Frontend', items: ['JavaScript', 'React.js', 'React Native', 'HTML', 'CSS'] },
  { group: 'Backend', items: ['PHP', 'Laravel', 'Node.js', 'Python', 'FastAPI', 'REST APIs'] },
  { group: 'Data', items: ['MySQL', 'MongoDB'] },
  { group: 'AI & Tools', items: ['RAG', 'LLM integration', 'Git'] },
]

export const CERTIFICATIONS = ['AI Foundations (OpenAI Academy)', 'Claude 101 (Anthropic), Aug 2026']
export const AWARDS = ['Good Job Award, May 2023', 'Good Developer, May 2024']

export const STATS = [
  { value: '5+', label: 'Years Experience', sub: 'Since Aug 2021' },
  { value: '7', label: 'Systems Delivered', sub: 'At In22 Labs' },
  { value: '8', label: 'Client Projects', sub: 'At Divinfosys' },
]
