// Project details shown in the dialog. Every line below comes from the resume (Shakthivel_Resume_ATS_Optimized.docx).
export const PROJECTS = [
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
    id: 'nhm-finance', title: 'NHM Finance / SNA SPARSH', tag: 'E-governance', subtitle: 'Fund Flow Management System',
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
];
