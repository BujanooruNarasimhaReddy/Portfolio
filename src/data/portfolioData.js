export const CAREER_START_DATE = "2024-03-20";

export function getDynamicExperience(startDateStr = CAREER_START_DATE, referenceDate = new Date()) {
  const [year, month, day] = startDateStr.split("-").map(Number);
  const start = new Date(year, month - 1, day);
  let totalMonths =
    (referenceDate.getFullYear() - start.getFullYear()) * 12 +
    (referenceDate.getMonth() - start.getMonth());
  if (referenceDate.getDate() < start.getDate()) {
    totalMonths -= 1;
  }
  totalMonths = Math.max(0, totalMonths);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearPart = years > 0 ? `${years} Year${years !== 1 ? "s" : ""}` : "";
  const monthPart = months > 0 ? `${months} Month${months !== 1 ? "s" : ""}` : "";
  const fullLabel = [yearPart, monthPart].filter(Boolean).join(" ") || "0 Months";

  const decimalYears = (totalMonths / 12).toFixed(1);

  return {
    startDate: startDateStr,
    startDateFormatted: "Mar 2024",
    period: "Mar 2024 – Present",
    totalMonths,
    years,
    months,
    fullLabel,
    compactLabel: fullLabel,
    decimalYears,
    decimalPlus: `${decimalYears}+`
  };
}

export const dynamicExperience = getDynamicExperience();

export const personalInfo = {
  fullName: "Bujanooru Narasimha Reddy",
  name: "Narasimha Reddy",
  role: "Frontend Developer (React.js)",
  experienceYears: dynamicExperience.fullLabel,
  experienceFull: dynamicExperience.fullLabel,
  careerStartDate: CAREER_START_DATE,
  email: "reddynarasimha164@gmail.com",
  phone: "+91 8247804969",
  location: "Hyderabad, Telangana, India",
  relocation: "Open to Relocation: Hyderabad, Bengaluru, Chennai, Mumbai",
  pincode: "518468",
  company: "Pyro Holdings Pvt. Ltd.",
  companyLocation: "Hyderabad, Telangana, India",
  portfolioUrl: "https://narasimhareddy-portfolio.netlify.app",
  resumeUrl: "/Narasimha_Reddy_Resume.pdf",
  resumeDoc: "/B_Narasimha_Reddy_Resume.pdf",
  avatarUrl: "/avatar.jpg",
  coreStackPills: ["React.js", "Redux", "TanStack Query", "JavaScript (ES6+)", "REST APIs", "Spring Boot", "Core Java"],
  summary:
    `Frontend Developer (React.js) with ${dynamicExperience.fullLabel} of experience (Mar 2024 – Present) architecting responsive, mission-critical enterprise web applications using React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into reusable component systems, integrating JWT-authenticated RESTful APIs with granular Role-Based Access Control (RBAC), and building client-side Excel (SheetJS) and PDF (jsPDF) reporting engines across 85+ production screens serving 54.8M+ devices and 23+ pan-India telecom circles. Open to relocation across Hyderabad, Bengaluru, Chennai, and Mumbai.`,
  socials: {
    github: "https://github.com/BujanooruNarasimhaReddy/",
    linkedin: "https://www.linkedin.com/in/bujanooru-narasimha",
    portfolio: "https://narasimhareddy-portfolio.netlify.app",
    email: "mailto:reddynarasimha164@gmail.com",
    phone: "tel:+918247804969"
  }
};

export const stats = [
  { label: "Experience (Since March 2024)", value: dynamicExperience.fullLabel, sub: "React.js & Modern Frontend", isLongText: true },
  { label: "Telecom Enterprise Projects", value: "4", sub: "BSNL & Pyro Holdings Pvt. Ltd." },
  { label: "Screens & Modules Built", value: "85+", sub: "NOC, VAS, CYMN & SCM Portals" },
  { label: "Scale & Performance", value: "54M+", sub: "Devices & Pan-India Circles" }
];

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend & UI",
    icon: "Code",
    description: "Core expertise in crafting reactive, high-speed, accessible user interfaces.",
    skills: [
      { name: "React.js (18 / 19)", level: 95, tag: "Primary", detail: "Hooks, Context API, Custom Hooks, Code Splitting, Lazy Loading, Virtual DOM optimization" },
      { name: "JavaScript (ES6+)", level: 92, tag: "Primary", detail: "Async/Await, Promises, Closures, DOM manipulation, Array/Object methods" },
      { name: "React Router (v6 / v7)", level: 92, tag: "Primary", detail: "Dynamic routing, Nested routes, Protected routes, Role-based navigation" },
      { name: "HTML5", level: 95, tag: "Core", detail: "Semantic markup, Accessibility (a11y), Canvas CAPTCHA, Forms" },
      { name: "CSS3", level: 92, tag: "Core", detail: "Flexbox, Grid, Animations, Responsive Design, CSS Variables, Light/Dark themes" },
      { name: "Bootstrap 5", level: 90, tag: "Framework", detail: "Responsive layouts, Grid system, Enterprise dashboard styling" },
      { name: "Angular.js", level: 78, tag: "Framework", detail: "MVC architecture, Two-way binding, Directives, Dependency injection" },
      { name: "Responsive Web Design", level: 95, tag: "Practice", detail: "Mobile-first development, Cross-browser compatibility, Fluid viewports" }
    ]
  },
  {
    id: "state-viz",
    title: "State, Forms & Data Viz",
    icon: "Layers",
    description: "Enterprise state management, form validation, and high-density charting libraries.",
    skills: [
      { name: "Redux", level: 88, tag: "State", detail: "Centralized state management, Slices, Async thunks across ~85 enterprise screens" },
      { name: "TanStack Query", level: 88, tag: "Data", detail: "Server-state caching, Background refetching, Paginated & filtered API queries" },
      { name: "Context API & Custom Hooks", level: 92, tag: "State", detail: "Reusable stateful logic, Auth/Theme providers, Role-scoped state" },
      { name: "React Hook Form", level: 88, tag: "Forms", detail: "Schema validation, Multi-step workflows, Performant uncontrolled forms" },
      { name: "Material React Table", level: 86, tag: "UI", detail: "Server-side pagination, Sorting, Filtering, High-volume enterprise grids" },
      { name: "ApexCharts / Chart.js / Recharts", level: 88, tag: "Charts", detail: "Real-time telecom telemetry dashboards and executive chart exports" }
    ]
  },
  {
    id: "backend",
    title: "Backend (Java) & Databases",
    icon: "Server",
    description: "Solid foundational knowledge in Java ecosystem, Spring Boot, MySQL, and Node.js runtime.",
    skills: [
      { name: "Core Java (OOPS, Collections, Exception Handling)", level: 86, tag: "Language", detail: "OOPs Principles, Collections Framework, Exception Handling, Multithreading basics" },
      { name: "Advanced Java (JDBC, Servlets, JSP)", level: 80, tag: "Backend", detail: "JDBC, Servlets, JSP, Database Connectivity, MVC design pattern" },
      { name: "Spring Boot", level: 80, tag: "Framework", detail: "RESTful microservices, Dependency injection, Spring Web & JPA integration" },
      { name: "Spring STS", level: 78, tag: "IDE", detail: "Spring Tool Suite project scaffolding, debugging, and service orchestration" },
      { name: "Node.js", level: 78, tag: "Runtime", detail: "Event loop, npm ecosystem, Express API fundamentals, Multi-stage Docker builds" },
      { name: "MySQL", level: 80, tag: "Database", detail: "Relational queries, Telecom master-data integration, DC/DR DB telemetry" },
      { name: "RESTful APIs", level: 95, tag: "Architecture", detail: "Axios & Fetch integration, Error handling, Payload serialization, /proxy/* routing" }
    ]
  },
  {
    id: "tools",
    title: "Security, Export & DevOps",
    icon: "Wrench",
    description: "Security workflows, real-time sockets, document export engines, and CI/CD deployment.",
    skills: [
      { name: "JWT & RBAC", level: 90, tag: "Security", detail: "Token authentication, Activity-aware refresh, Role-based access control, 2FA OTP" },
      { name: "WebSockets (StompJS / SockJS)", level: 84, tag: "Realtime", detail: "Live telemetry streams, Real-time pod logs and commission status updates" },
      { name: "SheetJS (XLSX)", level: 90, tag: "Export", detail: "High-volume tabular Excel export, CSV/Excel schema validation & parsing" },
      { name: "jsPDF (AutoTable)", level: 88, tag: "Export", detail: "Executive PDF generation, Canvas charts, Circle-wise reports" },
      { name: "Docker & Nginx", level: 82, tag: "DevOps", detail: "Multi-stage Node/Nginx containers, SPA fallback routing, Runtime config.json" },
      { name: "Jenkins CI/CD & Kubernetes", level: 78, tag: "DevOps", detail: "CI/CD pipelines, Helm deployments, Pod monitoring & rolling restarts" },
      { name: "Git", level: 90, tag: "Tools", detail: "Branching strategies, Merge requests, Version tracking, Collaborative workflows" },
      { name: "Vite & VS Code", level: 93, tag: "Tools", detail: "Fast HMR bundling, Production optimization, ESLint/Oxlint debugging" }
    ]
  }
];

export const experienceData = [
  {
    id: "pyro-holdings",
    role: "Frontend Developer (React)",
    company: "Pyro Holdings Pvt. Ltd.",
    location: "Hyderabad, Telangana, India",
    period: dynamicExperience.period,
    type: "Full-Time",
    duration: dynamicExperience.fullLabel,
    summary:
      `Spearheaded frontend architecture (${dynamicExperience.fullLabel}, Mar 2024 – Present) across 4 mission-critical BSNL enterprise telecom portals spanning 85+ screens, real-time telemetry dashboards, JWT and RBAC security, and client-side Excel and PDF reporting engines.`,
    highlights: [
      "Architected and shipped 4 enterprise React SPAs (45+ NOC views in PyIOTA and 85+ screens across SCM GUI, CVPS, and CYMN) using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap 5 across 23+ pan-India telecom circles.",
      "Engineered scalable state management, form validation, and real-time data pipelines using Redux, TanStack Query, React Hook Form, Axios, Fetch, and StompJS/SockJS WebSockets across 28+ RESTful API modules.",
      "Implemented enterprise security and multi-tier approval workflows, including JWT authentication with activity-aware token refresh, 2FA OTP verification (60-second and 3-minute timers), HTML5 Canvas CAPTCHA, and granular Role-Based Access Control (RBAC).",
      "Built high-volume reporting and bulk-processing engines with SheetJS (XLSX), jsPDF-AutoTable, ApexCharts, Chart.js, and Recharts, powering 20+ Excel and PDF exports, 250+ MB archive downloads, and client-side CSV and Excel schema validation.",
      "Optimized production delivery using Vite, code splitting, lazy loading, runtime configuration externalization, Docker, Nginx, and Jenkins/Kubernetes CI/CD pipelines."
    ],
    technologies: [
      "React.js",
      "Redux",
      "TanStack Query",
      "JavaScript (ES6+)",
      "React Router",
      "RESTful APIs",
      "JWT & RBAC",
      "SheetJS (XLSX)",
      "jsPDF",
      "Docker & Nginx"
    ]
  }
];

export const projectsData = [
  {
    id: "bsnl-ota",
    title: "1. BSNL OTA and USIM Ecosystem Portal (PyIOTA)",
    category: "telecom-ota",
    categoryLabel: "Telecom & OTA Platform",
    period: dynamicExperience.period,
    client: "Bharat Sanchar Nigam Limited (BSNL)",
    role: "Frontend Developer",
    techStack: "React 18, Vite 5, React Router v6, ApexCharts, SheetJS, jsPDF, Docker, and Apache Proxy",
    featured: true,
    bannerColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    shortDesc:
      "Enterprise telecom NOC, OTA provisioning, and USIM lifecycle portal built with modular layered architecture across 45+ routed views and 28 API modules.",
    description:
      "Enterprise telecom NOC, OTA provisioning, and USIM lifecycle portal built with a modular layered architecture (45+ routed views, 28 API modules, and Light/Dark NOC design system).",
    deliverables: [
      "Network Intelligence Dashboards: Built real-time ApexCharts and SheetJS dashboards monitoring 54.8M+ devices (5G, 4G, 2G, IoT, OEM models, and circle maturity) and 5.3M+ USIM stock across 23+ pan-India circles.",
      "OTA and OMACP Provisioning Suite: Developed a Manual OTA Push Gateway (USIM, non-USIM, and eSIM flows, 12-digit MSISDN normalization, and Tier-1 safety modals) plus Device, TAC, Group, APN, MMS, and OMACP Campaign upload tools.",
      "TAC Database Hub and Executive PDF Engine: Implemented server-side paginated TAC lookup, upload history, and monthly new-arrival delta reports with a client-side Executive PDF Generator using jsPDF, AutoTable, and Canvas charts.",
      "National USIM Pools and Bulk Pipelines: Managed PIMSI and TMSISDN pools, HLR parameters, USIM inventory checks, Sanchar Aadhaar manual triggers, CPS and OUT bulk ingestion, and OTA SLA latency tracking (0–5 to 60+ minutes).",
      "Live Kubernetes, SS7, and Server Telemetry: Built NOC consoles for Kubernetes pods (namespace filtering, scaling, rolling restarts, and multi-pod logs), SS7 and SCTP signaling links, STK connectivity, node status, and server health.",
      "Enterprise Reporting, RBAC, and Proxy: Delivered 20+ Excel, PDF, and streaming reports (250+ MB DMCB archives, CEIR, TSD1000, handset bands, TIMSI, C-Topup, 4G, CCBS, and TPS) with 2FA OTP (3-minute timer) and RBAC across 7+ services."
    ],
    modulesSummaryLabel: "Implemented Modules and Reports:",
    modulesSummary:
      "Device and USIM Dashboards, Manual OTA Push, STK/Node/Signaling/Server Health, Kubernetes Pods, Device/Group Settings, Pre- and Post-Messages, TAC DB Hub, OMACP Uploader, PIMSI/TMSISDN/HLR, CPS/OUT Files, USIM Check and SLA Stats, CEIR, TSD1000, Handset/DMCB/TIMSI/C-Topup/4G/CCBS/TPS Reports, Role Permissions, and User Management.",
    tags: ["React 18", "Vite 5", "React Router v6", "ApexCharts", "SheetJS", "jsPDF", "Docker", "RBAC"],
    demoType: "ota-simulator"
  },
  {
    id: "cvps",
    title: "2. CVPS – Centralized VAS Provisioning System (BSNL and Pyro Holdings)",
    category: "provisioning",
    categoryLabel: "VAS Provisioning & Workflow",
    period: dynamicExperience.period,
    client: "BSNL and Vendors",
    role: "Frontend Developer",
    techStack: "React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF-AutoTable, SheetJS, Docker, Jenkins CI/CD, and Kubernetes",
    featured: true,
    bannerColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    shortDesc:
      "Enterprise web portal for BSNL and Content Providers managing the full telecom VAS lifecycle, nodal validation, approvals, de-subscription, and analytics.",
    description:
      "Enterprise web portal for BSNL and Content Providers (Vendors) managing the complete telecom VAS lifecycle, including vendor onboarding, nodal validation, BSNL approval, de-subscription, and analytics.",
    deliverables: [
      "Multi-Role Telecom VAS Portal: Built a React 18 SPA using React Router v6 and RBAC with protected routes and role-driven navigation supporting Vendor Users, Test Mode, BSNL Admins, and a dedicated Admin portal.",
      "Three-Stage Service Provisioning Pipeline: Enabled Vendor User creation (single forms and Excel bulk upload with fallback charge tiers), Test Mode nodal validation, and BSNL Admin production publishing.",
      "User, Vendor, and Permission Admin: Built vendor onboarding and validity-renewal screens, role-aware user CRUD with real-time email and mobile validation, and a per-user page permission matrix.",
      "OTP-Secured De-Subscription and Auth: Integrated JWT login, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60-second OTP verification for batch de-subscription.",
      "Nine Report Dashboards and Exports: Built CVPS Activation Count, Daily/Summary VAS, Daily Circle-Wise, Circle Summary, Error Code, CP Success/Failure, and De-subscription reports with CSV, PDF, and Excel exports.",
      "Containerized CI/CD Deployment: Externalized API URLs via runtime configuration and packaged the frontend with Nginx, Docker, Jenkins pipelines, and Helm charts for Kubernetes."
    ],
    tags: ["React 18", "React Router v6", "Bootstrap 5", "JWT", "jsPDF (AutoTable)", "SheetJS", "Docker", "Kubernetes"],
    demoType: "cvps-workflow"
  },
  {
    id: "bsnl-cymn",
    title: "3. BSNL CYMN (Choose Your Mobile Number) Portal",
    category: "customer-portal",
    categoryLabel: "Franchise & Vanity Numbers",
    period: dynamicExperience.period,
    client: "BSNL and Pyro Holdings Pvt. Ltd.",
    role: "Frontend Developer",
    techStack: "React 19, React Router v7, JavaScript (ES6+), HTML5 Canvas, CSS3, REST APIs, Docker, and Nginx",
    featured: true,
    bannerColor: "linear-gradient(135deg, #10b981, #06b6d4)",
    shortDesc:
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium and non-Premium mobile numbers across circles, and reserve numbers for 72 hours.",
    description:
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN.",
    deliverables: [
      "OTP and CAPTCHA Authentication Flow: Implemented a two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and an interactive OTP modal featuring a 60-second timer and resend flow.",
      "Multi-Criteria Number Search: Built a search engine across Premium and non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) and numerology sums (1–9).",
      "Interactive Selection and 72-Hour Reservation: Created a modal number selection workflow displaying circle tags, numerology sums, and pricing, followed by reservation ticket review and submission locking the number for 72 hours.",
      "Responsive UI and Light/Dark Theme: Designed a modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, and Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.",
      "Runtime Config and Containerized Deployment: Externalized API endpoints into runtime configuration and packaged the app via a multi-stage Node and Nginx Docker image with SPA fallback routing."
    ],
    tags: ["React 19", "React Router v7", "HTML5 Canvas", "CSS3", "OTP & CAPTCHA", "Docker", "Nginx"],
    demoType: "cymn-search"
  },
  {
    id: "scm-gui",
    title: "4. Commission on BSNL SCM GUI (C-Topup Sales Channel Management)",
    category: "fintech-admin",
    categoryLabel: "Fintech & Commission Systems",
    period: dynamicExperience.period,
    client: "Bharat Sanchar Nigam Limited (BSNL)",
    role: "Frontend Developer",
    techStack: "React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts, Chart.js, Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker, and Nginx",
    featured: true,
    bannerColor: "linear-gradient(135deg, #f59e0b, #ef4444)",
    shortDesc:
      "Enterprise SPA for BSNL C-Topup telecom recharge and SIM distribution (85+ screens) managing dealer hierarchies, wallet balances, plans, denominations, commissions, and audit reporting.",
    description:
      "Enterprise SPA for BSNL C-Topup telecom recharge and SIM distribution (85+ screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions, and audit reporting.",
    deliverables: [
      "Role-Based Commission and Denomination Access: Implemented permission-gated sidebar navigation and protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).",
      "Bulk CSV Upload and Validation Workflows: Engineered bulk create and delete uploaders with client-side CSV schema and row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs.",
      "Zone and Circle Analytics Export: Integrated cascading zone and circle filtering for OTP-authenticated bulk CSV downloads (with progress and timeout handling) and date-range batch summary reports with audit details.",
      "Microservice and Runtime Config Integration: Connected bulk commission and denomination workflows to data-migration and master-data REST APIs via a runtime config loader for zero-rebuild Docker and Nginx deployments."
    ],
    modulesSummaryLabel: "Major Functionalities and Portal Scope:",
    modulesSummary:
      "HRMS ID and OTP login across 85+ screens with idle auto-logout; dealer and franchise onboarding, hierarchy trees, MPIN resets, wallet adjustments, stock cancellation, and bulk recharge; FRC, OTF, postpaid, landline, MNP, CBP, CAF, FOS, and SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals, and CSV, Excel, and PDF exports.",
    tags: ["React 18", "Redux", "TanStack Query", "React Hook Form", "Material React Table", "StompJS/SockJS", "Docker"],
    demoType: "scm-batch"
  }
];

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech) in Information Technology",
    field: "Information Technology",
    institution: "Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India",
    period: "2018 – 2022",
    location: "Kurnool, Andhra Pradesh, India",
    grade: "66.78%",
    icon: "GraduationCap",
    details: "Completed Bachelor of Technology (B.Tech) in Information Technology (2018 – 2022) at Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India with 66.78% aggregate."
  }
];
