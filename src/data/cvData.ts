export const CV_PDF_PATH = '/assets/aistudio/Sourav-Chakraborty-CV-Modern_c88350e4.pdf';
export const PHOTO_PATH = '/assets/aistudio/Image_bad7f609.png';

export interface ProfileInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  summary: string;
  languages: { name: string; level: string }[];
  personalDetails: { label: string; value: string }[];
}

export const profileInfo: ProfileInfo = {
  name: 'Sourav Chakraborty',
  role: 'Software Quality Assurance Engineer',
  location: 'Dhaka, Bangladesh',
  email: 's.chak692@gmail.com',
  linkedinDisplay: 'linkedin.com/in/sourav-chakraborty',
  linkedinUrl: 'https://www.linkedin.com/in/sourav-chakraborty',
  summary:
    'Results-driven Software Quality Assurance Engineer with over 7 years of experience in diverse project environments and operational roles. Demonstrates strong technical expertise and comprehensive software testing skills, with a proven ability to ensure product quality, enhance testing processes, and contribute to successful project delivery.',
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Bangla', level: 'Native' },
  ],
  personalDetails: [
    { label: "Father's Name", value: 'Banku Chakraborty' },
    { label: "Mother's Name", value: 'Chandana Chakraborty' },
    { label: 'Nationality', value: 'Bangladeshi' },
    { label: 'Marital Status', value: 'Married' },
    { label: 'Permanent Address', value: 'H-611, Middle Monipur, Mirpur-2, Dhaka-1216' },
  ],
};

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export const heroMetrics: HeroMetric[] = [
  {
    value: '7+ Years',
    label: 'QA & Engineering Tenure',
    detail: 'Diverse project environments & operational roles',
  },
  {
    value: '11 Systems',
    label: 'Delivered Platforms',
    detail: 'Mobile apps, web portals, finance & e-Governance',
  },
  {
    value: '3 Companies',
    label: 'Enterprise Organizations',
    detail: 'ASA Bangladesh, TechnoNext & Southtech',
  },
  {
    value: 'ACMP 4.0',
    label: 'IBA, University of Dhaka',
    detail: 'Advanced Management Certification (2024)',
  },
];

export interface QaLifecycleStage {
  step: string;
  title: string;
  summary: string;
  artifacts: string[];
}

export const qaLifecycleStages: QaLifecycleStage[] = [
  {
    step: '01',
    title: 'Requirement & Risk Analysis',
    summary:
      'Analyze BRS and SRS documentation, participate in Agile sprint planning, and prioritize risk-based test coverage before build execution.',
    artifacts: ['BRS & SRS Review', 'Requirement Traceability', 'Risk-Based Strategy'],
  },
  {
    step: '02',
    title: 'Test Architecture & Data Prep',
    summary:
      'Author structured test plans, scenarios, and test cases while preparing SQL test data and database validation scripts.',
    artifacts: ['Test Plans & Cases', 'SQL Data Extraction', 'Test Data Generation'],
  },
  {
    step: '03',
    title: 'Multi-Layer Test Execution',
    summary:
      'Execute manual and automated suites across web, mobile, API, load, security, cross-browser, and end-to-end UAT workflows.',
    artifacts: ['Postman & Appium', 'K6, JMeter & BlazeMeter', 'Functional, UAT & E2E'],
  },
  {
    step: '04',
    title: 'Defect Triage & Release Sign-Off',
    summary:
      'Document reproducible defects in Jira or Bugzilla, investigate root causes with engineers, and deliver test summary reports and user manuals.',
    artifacts: ['Jira & Bugzilla Triage', 'Test Summary Reports', 'Training & Rollout'],
  },
];

export type ResponsibilityTag = 'testing' | 'automation-api-db' | 'delivery-process';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyNote?: string;
  location: string;
  period: string;
  durationLabel: string;
  current?: boolean;
  systemsScope: string[];
  bullets: {
    text: string;
    category: ResponsibilityTag;
  }[];
  deployedProducts?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'asa-bangladesh',
    role: 'Software Quality Assurance Engineer',
    company: 'ASA Bangladesh',
    location: 'Dhaka, Bangladesh',
    period: '11/2023 – Present',
    durationLabel: '3+ Years',
    current: true,
    systemsScope: [
      'AMAR ASA',
      'ASA Analytics',
      'ASA Connect',
      'PMIS (Web)',
      'ASA Micro-Finance',
    ],
    bullets: [
      {
        text: 'Analyze business requirements and prepare test plans, test cases, and test scenarios.',
        category: 'testing',
      },
      {
        text: 'Plan and execute functional, regression, UAT, performance, security, and E2E testing.',
        category: 'testing',
      },
      {
        text: 'Validate software functionality against business requirements.',
        category: 'testing',
      },
      {
        text: 'Conduct web, responsive, cross-browser, compatibility, and mobile application testing.',
        category: 'testing',
      },
      {
        text: 'Design and develop SQL scripts to extract data from the database.',
        category: 'automation-api-db',
      },
      {
        text: 'Perform API testing to validate payloads, status codes, and authentication.',
        category: 'automation-api-db',
      },
      {
        text: 'Apply risk-based testing and appropriate test case design techniques.',
        category: 'testing',
      },
      {
        text: 'Identify, document, track, and manage software defects through resolution.',
        category: 'delivery-process',
      },
      {
        text: 'Collaborate with developers and stakeholders to investigate issues.',
        category: 'delivery-process',
      },
      {
        text: 'Participate in Agile ceremonies, requirement reviews, and sprint planning sessions.',
        category: 'delivery-process',
      },
      {
        text: 'Prepare test reports and maintain testing documentation.',
        category: 'delivery-process',
      },
      {
        text: 'Identify opportunities to improve testing processes and overall quality.',
        category: 'delivery-process',
      },
    ],
  },
  {
    id: 'technonext',
    role: 'Software Quality Assurance Engineer',
    company: 'TechnoNext Limited',
    companyNote: 'A concern of US Bangla Group',
    location: 'Dhaka, Bangladesh',
    period: '01/2023 – 10/2023',
    durationLabel: '10 Months',
    systemsScope: [
      'ChatGPT (App)',
      'DhakaMail.Com',
      'Digital Business Card',
      'Airlines Ticketing',
    ],
    bullets: [
      {
        text: 'Reviewed software documentation and product requirements analysis.',
        category: 'delivery-process',
      },
      {
        text: 'Performed manual and automated testing.',
        category: 'automation-api-db',
      },
      {
        text: 'Designed test plans and scenarios; wrote and executed test cases.',
        category: 'testing',
      },
      {
        text: 'Wrote test summary reports upon completion of execution.',
        category: 'delivery-process',
      },
      {
        text: 'Used a bug-tracking system and reported defects to software developers.',
        category: 'delivery-process',
      },
      {
        text: 'Handled different types of testing as per project/product needs.',
        category: 'testing',
      },
      {
        text: 'Provided recommendations to developers on software usability and functionality.',
        category: 'testing',
      },
      {
        text: 'Discovered bugs within software and wrote detailed bug reports.',
        category: 'testing',
      },
    ],
  },
  {
    id: 'southtech',
    role: 'Support Engineer',
    company: 'Southtech Limited',
    companyNote: 'A concern of Southtech Group',
    location: 'Dhaka, Bangladesh',
    period: '01/2020 – 12/2022',
    durationLabel: '3 Years',
    systemsScope: ['ICT & e-Governance (CAAB)', 'Retail Management System'],
    bullets: [
      {
        text: 'Wrote test cases, created test data and test plans, and ensured testing coverage.',
        category: 'testing',
      },
      {
        text: 'Performed system testing on reported bugs after release and conducted data analysis.',
        category: 'testing',
      },
      {
        text: 'Wrote efficient SQL queries, stored procedures, and functions; updated databases.',
        category: 'automation-api-db',
      },
      {
        text: 'Prepared end-user training manuals and delivered training sessions.',
        category: 'delivery-process',
      },
      {
        text: 'Ensured end-user support and provided solutions as required.',
        category: 'delivery-process',
      },
      {
        text: 'Deployed EasyPOS, EasyVAT, DiningPlus & PatientCare to new clients.',
        category: 'delivery-process',
      },
      {
        text: 'Supported software implementation remotely and onsite.',
        category: 'delivery-process',
      },
      {
        text: 'Provided data conversion support for different kinds of modules.',
        category: 'automation-api-db',
      },
      {
        text: 'Wrote BRS according to client requirements.',
        category: 'delivery-process',
      },
      {
        text: 'Reported bugs on Bugzilla and managed customer feedback via Trello.',
        category: 'delivery-process',
      },
    ],
    deployedProducts: ['EasyPOS', 'EasyVAT', 'DiningPlus', 'PatientCare'],
  },
];

export type ProjectCategory = 'mobile' | 'web' | 'enterprise';

export interface ProjectItem {
  id: string;
  name: string;
  platformTag: string;
  period: string;
  organization: string;
  category: ProjectCategory;
  ongoing?: boolean;
  featured?: boolean;
  qaScope: string[];
  summary: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'amar-asa',
    name: 'AMAR ASA (App)',
    platformTag: 'Mobile Application',
    period: '02/2026 – Present',
    organization: 'ASA Bangladesh',
    category: 'mobile',
    ongoing: true,
    featured: true,
    summary:
      'Flagship mobile application for ASA Bangladesh operations, validated across functional, regression, compatibility, API payload, and database verification workflows.',
    qaScope: [
      'Mobile application & cross-device compatibility testing',
      'API payload, status code & authentication validation',
      'End-to-end functional, regression & UAT execution',
      'SQL verification for transactional integrity',
    ],
  },
  {
    id: 'asa-analytics',
    name: 'ASA Analytics (App)',
    platformTag: 'Mobile Application',
    period: '02/2026 – Present',
    organization: 'ASA Bangladesh',
    category: 'mobile',
    ongoing: true,
    featured: true,
    summary:
      'Analytics mobile platform ensuring accurate operational reporting through database script validation, API verification, and responsive mobile QA.',
    qaScope: [
      'SQL script design for data accuracy verification',
      'API response & authentication validation',
      'Functional, regression & UAT test execution',
      'Defect tracking & sprint review collaboration',
    ],
  },
  {
    id: 'asa-connect',
    name: 'ASA Connect Management Application (App)',
    platformTag: 'Mobile Application',
    period: '02/2025 – Present',
    organization: 'ASA Bangladesh',
    category: 'mobile',
    ongoing: true,
    summary:
      'Management mobile application tested under Agile sprint cycles with risk-based test case design, E2E verification, and defect resolution.',
    qaScope: [
      'Risk-based test planning & test scenario authoring',
      'Mobile compatibility & E2E functional testing',
      'Performance & security verification checks',
      'Jira defect lifecycle & test summary reporting',
    ],
  },
  {
    id: 'pmis-web',
    name: 'Personal Management & Information System (Web)',
    platformTag: 'Web Application',
    period: '07/2024 – Present',
    organization: 'ASA Bangladesh',
    category: 'web',
    ongoing: true,
    summary:
      'Enterprise web system managing personnel records and workflows, validated for cross-browser consistency, responsive UI, and business requirement compliance.',
    qaScope: [
      'Web, responsive & cross-browser testing',
      'Requirement traceability & UAT sign-off',
      'Database validation via SQL scripts',
      'Regression & security testing across releases',
    ],
  },
  {
    id: 'asa-microfinance',
    name: 'ASA Micro-Finance & Management System (Web & App)',
    platformTag: 'Enterprise Web & App',
    period: '11/2023 – Present',
    organization: 'ASA Bangladesh',
    category: 'enterprise',
    ongoing: true,
    featured: true,
    summary:
      'Core micro-finance and management platform spanning web and mobile interfaces, requiring high-rigor functional, database, API, performance, and E2E quality assurance.',
    qaScope: [
      'Full-cycle STLC planning, functional & regression suites',
      'API payload & authentication testing',
      'Load, performance & security validation',
      'SQL data extraction & multi-platform QA',
    ],
  },
  {
    id: 'chatgpt-app',
    name: 'ChatGPT (App)',
    platformTag: 'Mobile Application',
    period: '08/2023 – 10/2023',
    organization: 'TechnoNext Limited',
    category: 'mobile',
    summary:
      'Mobile AI client application tested at TechnoNext Limited through structured test plans, manual and automated verification, and usability feedback.',
    qaScope: [
      'Manual & automated mobile test execution',
      'Test plan, scenario & detailed bug reporting',
      'Usability & functional recommendations to engineering',
    ],
  },
  {
    id: 'dhakamail',
    name: 'DhakaMail.Com (Online News Portal)',
    platformTag: 'Online News Portal',
    period: '01/2023 – 10/2023',
    organization: 'TechnoNext Limited',
    category: 'web',
    summary:
      'High-traffic online news portal tested for editorial publishing workflows, cross-device responsiveness, defect resolution, and release readiness.',
    qaScope: [
      'Documentation & product requirements review',
      'Manual & automated regression testing',
      'Test summary reports & defect tracking',
    ],
  },
  {
    id: 'digital-business-card',
    name: 'Digital Business Card (App)',
    platformTag: 'Mobile Application',
    period: '07/2023 – 09/2023',
    organization: 'TechnoNext Limited',
    category: 'mobile',
    summary:
      'Mobile networking application tested for card creation, sharing flows, UI responsiveness, and defect verification prior to release.',
    qaScope: [
      'Test case authoring & scenario execution',
      'Usability & edge-case bug discovery',
      'Bug-tracking workflow & developer triage',
    ],
  },
  {
    id: 'airlines-ticketing',
    name: 'Airlines Ticketing & Reservation System',
    platformTag: 'Enterprise Reservation System',
    period: '01/2023 – 03/2023',
    organization: 'TechnoNext Limited',
    category: 'enterprise',
    summary:
      'Mission-critical airline ticketing and booking platform validated across multi-step reservation flows, documentation checks, and defect triage.',
    qaScope: [
      'Product requirement analysis & test planning',
      'End-to-end reservation flow & edge-case testing',
      'Detailed bug reports & execution summaries',
    ],
  },
  {
    id: 'retail-management',
    name: 'Retail Management System',
    platformTag: 'Enterprise Retail Platform',
    period: '07/2022 – 12/2022',
    organization: 'Southtech Limited',
    category: 'enterprise',
    summary:
      'Commercial retail and POS management suite supported across system testing, SQL database updates, client BRS authoring, and onsite/remote deployment.',
    qaScope: [
      'Post-release system testing & data analysis',
      'SQL queries, stored procedures & data conversion',
      'Client BRS writing & end-user training',
    ],
  },
  {
    id: 'ict-egov-caab',
    name: 'ICT & e-Governance (CAAB)',
    platformTag: 'Government & Enterprise System',
    period: '01/2020 – 07/2022',
    organization: 'Southtech Limited',
    category: 'enterprise',
    summary:
      'Long-term public-sector ICT & e-Governance engagement supporting test coverage, data conversion, SQL operations, client training, and Bugzilla/Trello issue management.',
    qaScope: [
      'Test case design, test data & coverage verification',
      'Database stored procedures & module data conversion',
      'Remote/onsite implementation & training manuals',
    ],
  },
];

export const professionalSkills: {
  title: string;
  focus: string;
}[] = [
  {
    title: 'Manual & Automation Testing',
    focus: 'End-to-end functional, regression, UAT, compatibility, and automated test suites.',
  },
  {
    title: 'Test Case & Test Plan',
    focus: 'Risk-based test planning, test scenario design, and coverage traceability.',
  },
  {
    title: 'BRS & SRS Analysis',
    focus: 'Business and Software Requirement Specifications authoring and requirement validation.',
  },
  {
    title: 'Bug Report & Test Report',
    focus: 'Detailed defect documentation, root-cause triage, and test summary reporting.',
  },
  {
    title: 'SDLC & STLC',
    focus: 'Structured quality governance across every stage of software delivery.',
  },
  {
    title: 'DB, API & Load Testing',
    focus: 'SQL data extraction, payload/auth API checks, and load/performance validation.',
  },
  {
    title: 'Jira & Agile',
    focus: 'Sprint planning, Agile ceremonies, requirement reviews, and release collaboration.',
  },
];

export type ToolDomain = 'all' | 'testing-api' | 'mobile-ide' | 'databases' | 'code-web' | 'ops-office';

export interface ToolGroup {
  id: Exclude<ToolDomain, 'all'>;
  category: string;
  items: string[];
  context: string;
}

export const toolGroups: ToolGroup[] = [
  {
    id: 'testing-api',
    category: 'API, Load & Performance',
    items: ['Postman', 'K6', 'JMeter', 'BlazeMeter'],
    context: 'API contract validation, authentication checks, and load/stress benchmarking.',
  },
  {
    id: 'mobile-ide',
    category: 'Mobile Automation & IDEs',
    items: ['Appium', 'Appium Inspector', 'Eclipse', 'Android Studio'],
    context: 'Mobile UI element inspection, automated test scripting, and Android debugging.',
  },
  {
    id: 'databases',
    category: 'Databases & Data Management',
    items: ['SQL Server', 'MySQL (basic)', 'IIS Database Manager', 'DB Browser (SQLite)'],
    context: 'Complex SQL queries, stored procedures, functions, and data conversion checks.',
  },
  {
    id: 'code-web',
    category: 'Programming & Web Technologies',
    items: ['Java', 'C', 'Python (basic)', 'MATLAB', 'HTML5', 'CSS3', 'Bootstrap'],
    context: 'Test scripting foundations, web markup inspection, and responsive layout verification.',
  },
  {
    id: 'ops-office',
    category: 'Bug Tracking, Remote & Productivity',
    items: ['Jira', 'Bugzilla', 'Trello', 'VNC', 'AnyDesk', 'TeamViewer', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Adobe Photoshop', 'Micro Media Flash'],
    context: 'Issue lifecycle tracking, client support, training manuals, and stakeholder reporting.',
  },
];

export interface EducationItem {
  title: string;
  institution: string;
  score: string;
  period: string;
  location: string;
  type: 'academic' | 'certification';
  credentialLabel?: string;
}

export const educationAndCertifications: EducationItem[] = [
  {
    title: 'B.Sc in Computer Science & Engineering',
    institution: 'Premier University',
    score: 'CGPA: 2.57 / 4.00',
    period: '2020',
    location: 'Chattogram, Bangladesh',
    type: 'academic',
  },
  {
    title: 'H.S.C',
    institution: 'Chattogram Collegiate School',
    score: 'Grade: 3.70 / 5.00',
    period: '2013',
    location: 'Chattogram, Bangladesh',
    type: 'academic',
  },
  {
    title: 'S.S.C',
    institution: 'Chattogram Collegiate School',
    score: 'Grade: 5.00 / 5.00',
    period: '2011',
    location: 'Chattogram, Bangladesh',
    type: 'academic',
  },
  {
    title: 'Advanced Certificate for Management Professionals (ACMP 4.0)',
    institution: 'Institute of Business Administration (IBA), University of Dhaka',
    score: 'Certification',
    period: 'Aug 2024 – Nov 2024',
    location: 'Dhaka, Bangladesh',
    type: 'certification',
    credentialLabel: 'Certification',
  },
  {
    title: 'Software Testing & Quality Assurance',
    institution: 'Basis Institute of Technology & Management (BITM)',
    score: 'Training',
    period: 'May 2022 – Aug 2022',
    location: 'Dhaka, Bangladesh',
    type: 'certification',
    credentialLabel: 'Training',
  },
  {
    title: 'Web Design',
    institution: 'Basis Institute of Technology & Management (BITM)',
    score: 'Training',
    period: 'Feb 2019 – Apr 2019',
    location: 'Chattogram, Bangladesh',
    type: 'certification',
    credentialLabel: 'Training',
  },
];

export interface ReferencePerson {
  name: string;
  title: string;
  organization: string;
  email: string;
}

export const references: ReferencePerson[] = [
  {
    name: 'Ahmed Ibrahim Rubayet',
    title: 'Lead SQA Engineer',
    organization: 'ASA Bangladesh',
    email: 'rubayet51@gmail.com',
  },
  {
    name: 'Md. Iqbal Hossain',
    title: 'People & Culture Lead',
    organization: 'Kolpolok Limited',
    email: 'iqbal@kolpolok.com',
  },
];
