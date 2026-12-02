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
  relocation: "Open to Relocate (Hyderabad, Bengaluru, Chennai, Mumbai)",
  pincode: "518468",
  company: "Pyro Holdings Pvt. Ltd.",
  companyLocation: "Hyderabad, Telangana, India",
  portfolioUrl: "https://narasimhareddy-portfolio.netlify.app",
  resumeUrl: "/Narasimha_Reddy_Resume.pdf",
  resumeDoc: "/B_Narasimha_Reddy_Resume.pdf",
  avatarUrl: "/avatar.jpg",
  coreStackPills: ["React.js", "Redux", "TanStack Query", "JavaScript (ES6+)", "REST APIs", "Spring Boot", "Core Java"],
  summary:
    `Frontend Developer (React.js) with ${dynamicExperience.fullLabel} of experience (Mar 2024 – Present) architecting responsive, mission-critical enterprise web applications using React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into reusable component systems, integrating JWT-authenticated RESTful APIs with granular Role-Based Access Control (RBAC), and building client-side Excel (SheetJS) & PDF (jsPDF) reporting engines across 85+ production screens serving 54.8M+ devices and 23+ Pan-India telecom circles.`,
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
      `Spearheading frontend architecture (${dynamicExperience.fullLabel}, Mar 2024 – Present) across 4 mission-critical BSNL enterprise telecom portals spanning 85+ screens, real-time telemetry dashboards, JWT/RBAC security, and client-side Excel/PDF reporting engines.`,
    highlights: [
      "Architected and shipped 4 enterprise React SPAs (45+ NOC views in PyIOTA, ~85 screens in SCM GUI, CVPS, and CYMN) using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap 5 across 23+ Pan-India telecom circles.",
      "Engineered scalable state management, form validation, and real-time data pipelines using Redux, TanStack Query, React Hook Form, Axios/Fetch, and StompJS/SockJS WebSockets across 28+ RESTful API modules.",
      "Implemented enterprise security and multi-tier approval workflows, including JWT authentication with activity-aware token refresh, 2FA/OTP verification (60s and 3-min timers), HTML5 Canvas CAPTCHA, and granular Role-Based Access Control (RBAC).",
      "Built high-volume reporting and bulk-processing engines with SheetJS (XLSX), jsPDF-AutoTable, ApexCharts, Chart.js, and Recharts, powering 20+ Excel/PDF exports, >250 MB archive downloads, and client-side CSV/Excel schema validation.",
      "Optimized production delivery with Vite, code splitting, lazy loading, runtime config.json externalization, Docker, Nginx, and Jenkins/Kubernetes CI/CD pipelines."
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
    title: "1. The BSNL-OTA & USIM Ecosystem Portal (PyIOTA)",
    category: "telecom-ota",
    categoryLabel: "Telecom & OTA Platform",
    period: "20/03/2024 - Present",
    client: "Bharat Sanchar Nigam Limited (BSNL)",
    role: "Frontend Developer",
    techStack: "React 18, Vite 5, React Router v6, ApexCharts, SheetJS, jsPDF, Docker & Apache Proxy",
    featured: true,
    bannerColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    shortDesc:
      "Enterprise Telecom NOC, OTA provisioning & USIM lifecycle portal built with modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark & Dense NOC design system).",
    description:
      "Enterprise Telecom NOC, OTA provisioning & USIM lifecycle portal built with modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark & Dense NOC design system):",
    deliverables: [
      "Network Intelligence Dashboards: Real-time ApexCharts & SheetJS dashboards monitoring 54.8M+ devices (5G/4G/2G/IoT, OEM/model, circle maturity) and 5.3M+ USIM stock across 23+ Pan-India circles.",
      "OTA & OMACP Provisioning Suite: Manual OTA Push Gateway (USIM/Non-USIM/eSIM flows, 12-digit MSISDN normalization, Tier-1 safety modals) plus Device/TAC, Group, APN/MMS, Pre/Post Messages & OMACP Campaign Uploader.",
      "TAC Database Hub & Executive PDF Engine: Server-side paginated TAC lookup, upload history, and monthly new-arrival delta reports with client-side Executive PDF Generator (jsPDF, AutoTable & Canvas charts).",
      "National USIM Pools & Bulk Pipelines: PIMSI/TMSISDN Pools, HLR Parameters, USIM Inventory Check, SancharAadhaar Manual Trigger, CPS/OUT bulk ingestion & SuperAdmin USIM OTA SLA latency buckets (0–5 to 60+ min).",
      "Live Kubernetes, SS7 & Server Telemetry: NOC consoles for Kubernetes Pods (namespace filter, scaling, rolling restarts, interleaved multi-pod logs), SS7/SCTP Signalling Links, STK Connectivity, Node Status & DC/DR/MySQL health.",
      "Enterprise Reporting, RBAC & Proxy: 20+ Excel/PDF/streaming reports (DMCB >250 MB archives, CEIR, TSD1000, Handset/Band, SA Failed, TIMSI, C-Topup, 4G/Non-4G, CCBS, TPS) with CASSO 2FA OTP (3-min timer), RBAC & /proxy/* across 7+ services."
    ],
    modulesSummaryLabel: "Implemented Modules & Reports:",
    modulesSummary:
      "Device/USIM Dashboards, Manual OTA Push, STK/Node/Signalling/Server Health, Kubernetes Pods, Device/Group/Settings/Pre- & Post-Messages, TAC DB Hub, OMACP Uploader, PIMSI/TMSISDN/HLR, CPS/OUT Files, USIM Check & SLA Stats, CEIR, TSD1000, Handset/DMCB/SA Failed/TIMSI/C-Topup/4G/CCBS/TPS Reports, Role Permissions & User Management.",
    tags: ["React 18", "Vite 5", "React Router v6", "ApexCharts", "SheetJS", "jsPDF", "Docker", "RBAC"],
    demoType: "ota-simulator"
  },
  {
    id: "cvps",
    title: "2. CVPS – Centralized VAS Provisioning System (BSNL / Pyro Holdings Pvt. Ltd.)",
    category: "provisioning",
    categoryLabel: "VAS Provisioning & Workflow",
    period: "20/03/2024 - Present",
    client: "BSNL & Vendors",
    role: "Frontend Developer",
    techStack: "React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF (AutoTable), SheetJS (xlsx), Docker, Jenkins CI/CD & Kubernetes",
    featured: true,
    bannerColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    shortDesc:
      "Enterprise web portal for BSNL & Content Providers (Vendors) managing the full telecom VAS lifecycle—vendor creation, nodal validation, BSNL approval, de-subscription, user/vendor admin & analytics.",
    description:
      "Enterprise web portal for BSNL & Content Providers (Vendors) managing the full telecom VAS lifecycle—vendor creation, nodal validation, BSNL approval, de-subscription, user/vendor admin & analytics:",
    deliverables: [
      "Architected Multi-Role Telecom VAS Portal: Built a React 18 SPA using React Router v6 & RBAC (ProtectedRoute, role-driven sidebar) supporting VENDORUSER, TESTMODE, BSNLADMIN, and a dedicated /Admin portal.",
      "3-Stage Service Provisioning & Approval Pipeline: Enabled VENDORUSER creation (single form & Excel bulk upload with fallback charge tiers), TESTMODE nodal testing, and BSNLADMIN final production publishing.",
      "User, Vendor & Permission Admin (/Admin): Built vendor onboarding & validity-renewal screens, role-aware user CRUD with real-time email/mobile validation, and a per-user page permission matrix.",
      "OTP-Secured De-Subscription & Auth: Integrated JWT login, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60s OTP verification for batch VAS de-subscription.",
      "9 Report Dashboards & Multi-Format Exports: Built CVPS Activation Count, Daily/Summary VAS, Daily Circle Wise, Circle Summary, Error Code, CP Success/Failure & DeSubscription reports with CSV/PDF (AutoTable) & Excel exports.",
      "Containerized CI/CD Deployment: Externalized API URLs via runtime config.json and packaged the frontend with Nginx, Docker, Jenkins pipelines, and Helm charts for Kubernetes."
    ],
    tags: ["React 18", "React Router v6", "Bootstrap 5", "JWT", "jsPDF (AutoTable)", "SheetJS", "Docker", "Kubernetes"],
    demoType: "cvps-workflow"
  },
  {
    id: "bsnl-cymn",
    title: "3. BSNL CYMN (Choose Your Mobile Number) Portal — BSNL / Pyro Holdings Pvt. Ltd.",
    category: "customer-portal",
    categoryLabel: "Franchise & Vanity Numbers",
    period: "20/03/2024 - Present",
    client: "BSNL / Pyro Holdings Pvt. Ltd.",
    role: "Frontend Developer",
    techStack: "React 19, React Router v7, JavaScript (ES6+), HTML5 Canvas, CSS3, REST APIs, Docker & Nginx",
    featured: true,
    bannerColor: "linear-gradient(135deg, #10b981, #06b6d4)",
    shortDesc:
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN.",
    description:
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN:",
    deliverables: [
      "OTP & CAPTCHA Authentication Flow: Two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and interactive OTP modal (60s countdown timer, resend, session-gated routing).",
      "Multi-Criteria Number Search: Search engine across Premium & Non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) & numerology sum (1–9).",
      "Interactive Selection & 72-Hour Reservation: Modal number selection displaying circle tags, numerology sums, and pricing, followed by reservation ticket review & submission locking the number for 72 hours.",
      "Responsive UI & Light/Dark Theme: Modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.",
      "Runtime Config & Containerized Deployment: Externalized API endpoints (db_url, sim_url) into runtime config.json and packaged via multi-stage Node/Nginx Docker image with SPA fallback routing."
    ],
    tags: ["React 19", "React Router v7", "HTML5 Canvas", "CSS3", "OTP & CAPTCHA", "Docker", "Nginx"],
    demoType: "cymn-search"
  },
  {
    id: "scm-gui",
    title: "4. Commission on BSNL SCM GUI (BSNL c-topup Sales Channel Management)",
    category: "fintech-admin",
    categoryLabel: "Fintech & Commission Systems",
    period: "20/03/2024 - Present",
    client: "Bharat Sanchar Nigam Limited (BSNL)",
    role: "Frontend Developer",
    techStack: "React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts/Chart.js/Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker & Nginx",
    featured: true,
    bannerColor: "linear-gradient(135deg, #f59e0b, #ef4444)",
    shortDesc:
      "Enterprise SPA for BSNL c-topup telecom recharge & SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions & audit reporting.",
    description:
      "Enterprise SPA for BSNL c-topup telecom recharge & SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions & audit reporting:",
    deliverables: [
      "Role-Based Commission & Denomination Access: Permission-gated sidebar navigation & protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).",
      "Bulk CSV Upload & Validation Workflows: Bulk create/delete uploaders with client-side CSV schema/row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs for failed rows.",
      "Zone & Circle Analytics Export & Dashboards: Cascading Zone/Circle filtering for OTP-authenticated bulk CSV downloads (progress/timeout handling) and date-range batch summary reports with audit details.",
      "Microservice & Runtime Config Integration: Integrated bulk commission & denomination workflows with data-migration and master-data REST APIs via runtime ConfigLoader endpoints for zero-rebuild Docker/Nginx."
    ],
    modulesSummaryLabel: "Major Functionalities & Portal Scope:",
    modulesSummary:
      "HRMS ID & OTP login across ~85 screens with idle auto-logout; Dealer/franchise onboarding, hierarchy tree, MPIN resets, wallet adjustments, stock cancellation & bulk recharge/purge; FRC/OTF/postpaid/landline/MNP/CBP/CAF/FOS/SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals & CSV/Excel/PDF exports.",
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
