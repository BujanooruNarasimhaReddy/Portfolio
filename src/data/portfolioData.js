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
    startDateFormatted: "20/03/2024",
    period: "20/03/2024 - Present",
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
  coreStackPills: ["React.js", "JavaScript (ES6+)", "Redux", "REST APIs", "Spring Boot", "Core Java"],
  summary:
    `Frontend Developer (React.js) with ${dynamicExperience.fullLabel} of experience (since March 20, 2024) designing and delivering responsive, mission-critical enterprise web applications using React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into modular component architectures, integrating RESTful APIs with JWT and Role-Based Access Control (RBAC), building real-time telemetry dashboards, and engineering client-side Excel (SheetJS) and PDF (jsPDF) reporting engines for large-scale BSNL telecom portals across 54.8M+ devices.`,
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
    title: "Frontend & UI Libraries",
    icon: "Code",
    description: "Core expertise in crafting reactive, high-speed, accessible user interfaces.",
    skills: [
      { name: "React.js", level: 95, tag: "Primary", detail: "Hooks, Context API, Functional Components, Custom Hooks, Virtual DOM optimization" },
      { name: "JavaScript (ES6+)", level: 92, tag: "Primary", detail: "Async/Await, Promises, Closures, DOM manipulation, Array & Object transformations" },
      { name: "React Router", level: 92, tag: "Primary", detail: "Dynamic routing, Nested routes, Protected routes, Role-based navigation" },
      { name: "Redux & TanStack Query", level: 88, tag: "State", detail: "Centralized state management, server-state caching, pagination, optimistic updates" },
      { name: "React Hook Form", level: 88, tag: "Forms", detail: "Performant form state, schema validation, multi-step workflows" },
      { name: "HTML5 & Canvas", level: 95, tag: "Core", detail: "Semantic markup, Accessibility (a11y), HTML5 Canvas CAPTCHA, Forms" },
      { name: "CSS3 & Bootstrap 5", level: 92, tag: "Core", detail: "Flexbox, Grid, Responsive Design, CSS Variables, Light/Dark themes, Bootstrap 5" },
      { name: "Material React Table", level: 86, tag: "UI", detail: "High-volume paginated data grids, column filtering, sorting" },
      { name: "ApexCharts / Chart.js / Recharts", level: 88, tag: "Charts", detail: "Real-time telemetry visualization, NOC charts, executive graphs" },
      { name: "Angular.js", level: 78, tag: "Framework", detail: "MVC architecture, Two-way binding, Directives, Dependency injection" }
    ]
  },
  {
    id: "backend",
    title: "Backend (Java) & Runtime",
    icon: "Server",
    description: "Solid foundational knowledge in Java ecosystem, Spring Boot, and Node.js runtime.",
    skills: [
      { name: "Core Java (OOPS, Collections, Exception Handling)", level: 86, tag: "Language", detail: "OOP principles, Collections Framework, Exception Handling, Multithreading basics" },
      { name: "Advanced Java (JDBC, Servlets, JSP)", level: 80, tag: "Backend", detail: "JDBC, Servlets, JSP, Database Connectivity, MVC design pattern" },
      { name: "Spring Boot", level: 80, tag: "Framework", detail: "RESTful microservices, Dependency injection, Spring Web & JPA integration" },
      { name: "Spring STS", level: 78, tag: "IDE", detail: "Spring Tool Suite project scaffolding, debugging, and service orchestration" },
      { name: "Node.js", level: 78, tag: "Runtime", detail: "Event loop, npm ecosystem, Express API fundamentals, Multi-stage Docker builds" }
    ]
  },
  {
    id: "tools",
    title: "Tools, Security, DevOps & Export",
    icon: "Wrench",
    description: "Modern development workflows, security, build tooling, containerization, and document export engines.",
    skills: [
      { name: "RESTful APIs", level: 95, tag: "Architecture", detail: "API integration, Error handling, Payload serialization, Axios & Fetch" },
      { name: "JWT & RBAC", level: 90, tag: "Security", detail: "Token authentication, Activity-aware refresh, Role-based access control" },
      { name: "jsPDF & AutoTable", level: 88, tag: "Export", detail: "Executive PDF generation, AutoTable, Canvas charts, Circle-wise reports" },
      { name: "SheetJS (XLSX)", level: 90, tag: "Export", detail: "High-volume tabular Excel export, CSV schema validation & parsing" },
      { name: "Docker & Nginx", level: 84, tag: "DevOps", detail: "Multi-stage Docker builds, Nginx SPA routing, Apache reverse proxy" },
      { name: "Kubernetes & Jenkins CI/CD", level: 80, tag: "DevOps", detail: "Helm charts, Pod monitoring, Automated CI/CD pipelines" },
      { name: "Git, Vite & VS Code", level: 94, tag: "Tools", detail: "Branching strategies, Fast HMR bundling, Linting, Production builds" },
      { name: "Responsive Web Design", level: 95, tag: "Practice", detail: "Mobile-first development, Cross-browser compatibility, Fluid viewports" }
    ]
  }
];

export const experienceData = [
  {
    id: "pyro-holdings",
    role: "Frontend Developer (React.js)",
    company: "Pyro Holdings Pvt. Ltd.",
    location: "Hyderabad, Telangana, India",
    period: dynamicExperience.period,
    type: "Full-Time",
    duration: dynamicExperience.fullLabel,
    summary:
      `Spearheading frontend engineering (${dynamicExperience.fullLabel}, started March 20, 2024) across 4 mission-critical BSNL enterprise telecom portals spanning 85+ screens, modular React component architectures, JWT/RBAC security, real-time telemetry dashboards, and client-side Excel/PDF export engines.`,
    highlights: [
      "Architected and maintained responsive, high-throughput enterprise web applications across 4 BSNL telecom portals (85+ screens) using React.js, JavaScript (ES6+), Redux, HTML5, and CSS3.",
      "Integrated RESTful APIs and JWT-authenticated workflows in close collaboration with backend teams, ensuring reliable, low-latency data flow across 23+ Pan-India telecom circles.",
      "Translated complex UI/UX wireframes into reusable component libraries with real-time ApexCharts/Recharts telemetry dashboards and client-side SheetJS (XLSX) and jsPDF reporting engines.",
      "Implemented granular Role-Based Access Control (RBAC), multi-tier approval pipelines, OTP/CAPTCHA security flows, and bulk CSV/Excel validation interfaces for high-volume telecom operations."
    ],
    technologies: [
      "React.js",
      "JavaScript (ES6+)",
      "Redux",
      "TanStack Query",
      "RESTful APIs",
      "JWT & RBAC",
      "SheetJS (XLSX)",
      "jsPDF",
      "Bootstrap 5",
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
      "Enterprise Telecom NOC, OTA provisioning, and USIM lifecycle portal built with a modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark and Dense NOC design system).",
    description:
      "Enterprise Telecom NOC, OTA provisioning, and USIM lifecycle portal built with a modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark and Dense NOC design system).",
    deliverables: [
      "Network Intelligence Dashboards: Built real-time ApexCharts and SheetJS dashboards monitoring 54.8M+ devices (5G/4G/2G/IoT, OEM/model, circle maturity) and 5.3M+ USIM stock across 23+ Pan-India circles.",
      "OTA & OMACP Provisioning Suite: Developed a Manual OTA Push Gateway (USIM/Non-USIM/eSIM flows, 12-digit MSISDN normalization, Tier-1 safety modals) alongside Device/TAC, Group, APN/MMS, Pre/Post Messages, and OMACP Campaign Uploader modules.",
      "TAC Database Hub & Executive PDF Engine: Engineered server-side paginated TAC lookup, upload history, and monthly new-arrival delta reports with a client-side Executive PDF Generator (jsPDF, AutoTable, and Canvas charts).",
      "National USIM Pools & Bulk Pipelines: Implemented PIMSI/TMSISDN Pools, HLR Parameters, USIM Inventory Check, SancharAadhaar Manual Trigger, CPS/OUT bulk ingestion, and SuperAdmin USIM OTA SLA latency buckets (0–5 to 60+ min).",
      "Live Kubernetes, SS7 & Server Telemetry: Built NOC consoles for Kubernetes Pods (namespace filtering, scaling, rolling restarts, interleaved multi-pod logs), SS7/SCTP Signaling Links, STK Connectivity, Node Status, and DC/DR/MySQL health.",
      "Enterprise Reporting, RBAC & Proxy: Delivered 20+ Excel, PDF, and streaming reports (DMCB >250 MB archives, CEIR, TSD1000, Handset/Band, SA Failed, TIMSI, C-Topup, 4G/Non-4G, CCBS, TPS) secured with CASSO 2FA OTP (3-minute timer), RBAC, and /proxy/* across 7+ services."
    ],
    modulesSummaryLabel: "Implemented Modules & Reports:",
    modulesSummary:
      "Device/USIM Dashboards, Manual OTA Push, STK/Node/Signaling/Server Health, Kubernetes Pods, Device/Group/Settings/Pre- & Post-Messages, TAC DB Hub, OMACP Uploader, PIMSI/TMSISDN/HLR, CPS/OUT Files, USIM Check & SLA Stats, CEIR, TSD1000, Handset, DMCB, SA Failed, TIMSI, C-Topup, 4G/Non-4G, CCBS, and TPS Reports, Role Permissions, and User Management.",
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
    techStack: "React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF (AutoTable), SheetJS (XLSX), Docker, Jenkins CI/CD & Kubernetes",
    featured: true,
    bannerColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    shortDesc:
      "Enterprise web portal for BSNL and Content Providers (Vendors) managing the complete telecom VAS lifecycle—vendor onboarding, nodal validation, BSNL approval, de-subscription, user/vendor administration, and analytics.",
    description:
      "Enterprise web portal for BSNL and Content Providers (Vendors) managing the complete telecom VAS lifecycle—vendor onboarding, nodal validation, BSNL approval, de-subscription, user/vendor administration, and analytics.",
    deliverables: [
      "Multi-Role Telecom VAS Portal Architecture: Built a React 18 SPA using React Router v6 and RBAC (ProtectedRoute, role-driven sidebar) supporting VENDORUSER, TESTMODE, BSNLADMIN, and a dedicated /Admin portal.",
      "3-Stage Service Provisioning & Approval Pipeline: Enabled VENDORUSER service creation (single form and Excel bulk upload with fallback charge tiers), TESTMODE nodal validation, and BSNLADMIN final production publishing.",
      "User, Vendor & Permission Admin (/Admin): Developed vendor onboarding and validity-renewal screens, role-aware user CRUD with real-time email/mobile validation, and a per-user page permission matrix.",
      "OTP-Secured De-Subscription & Authentication: Integrated JWT authentication, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60-second OTP verification for batch VAS de-subscription.",
      "9 Report Dashboards & Multi-Format Exports: Delivered CVPS Activation Count, Daily/Summary VAS, Daily Circle-Wise, Circle Summary, Error Code, CP Success/Failure, and De-subscription reports with CSV, PDF (AutoTable), and Excel exports.",
      "Containerized CI/CD Deployment: Externalized API URLs via runtime config.json and packaged the frontend using Nginx, Docker, Jenkins CI/CD pipelines, and Helm charts for Kubernetes."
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
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across telecom circles, and reserve a number for 72 hours with an SMS PIN.",
    description:
      "Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across telecom circles, and reserve a number for 72 hours with an SMS PIN.",
    deliverables: [
      "OTP & CAPTCHA Authentication Flow: Implemented a two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and an interactive OTP modal (60-second countdown timer, resend, and session-gated routing).",
      "Multi-Criteria Number Search Engine: Built a search engine across Premium and Non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) and numerology sum (1–9).",
      "Interactive Selection & 72-Hour Reservation: Created modal number selection displaying circle tags, numerology sums, and pricing, followed by reservation ticket review and submission locking the number for 72 hours.",
      "Responsive UI & Light/Dark Theme: Designed a modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.",
      "Runtime Config & Containerized Deployment: Externalized API endpoints (db_url, sim_url) into runtime config.json and packaged via a multi-stage Node/Nginx Docker image with SPA fallback routing."
    ],
    tags: ["React 19", "React Router v7", "HTML5 Canvas", "CSS3", "OTP & CAPTCHA", "Docker", "Nginx"],
    demoType: "cymn-search"
  },
  {
    id: "scm-gui",
    title: "4. Commission on BSNL SCM GUI (BSNL C-Topup Sales Channel Management)",
    category: "fintech-admin",
    categoryLabel: "Fintech & Commission Systems",
    period: "20/03/2024 - Present",
    client: "Bharat Sanchar Nigam Limited (BSNL)",
    role: "Frontend Developer",
    techStack: "React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts/Chart.js/Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker & Nginx",
    featured: true,
    bannerColor: "linear-gradient(135deg, #f59e0b, #ef4444)",
    shortDesc:
      "Enterprise SPA for BSNL C-Topup telecom recharge and SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions, and audit reporting.",
    description:
      "Enterprise SPA for BSNL C-Topup telecom recharge and SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions, and audit reporting.",
    deliverables: [
      "Role-Based Commission & Denomination Access: Implemented permission-gated sidebar navigation and protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).",
      "Bulk CSV Upload & Validation Workflows: Engineered bulk create/delete uploaders with client-side CSV schema and row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs for failed rows.",
      "Zone & Circle Analytics Export & Dashboards: Built cascading Zone/Circle filtering for OTP-authenticated bulk CSV downloads (with progress and timeout handling) and date-range batch summary reports with audit trails.",
      "Microservice & Runtime Config Integration: Integrated bulk commission and denomination workflows with data-migration and master-data REST APIs via runtime ConfigLoader endpoints for zero-rebuild Docker/Nginx deployments."
    ],
    modulesSummaryLabel: "Major Functionalities & Portal Scope:",
    modulesSummary:
      "HRMS ID & OTP login across ~85 screens with idle auto-logout; dealer/franchise onboarding, hierarchy tree, MPIN resets, wallet adjustments, stock cancellation, and bulk recharge/purge; FRC/OTF/postpaid/landline/MNP/CBP/CAF/FOS/SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals, and CSV/Excel/PDF exports.",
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
    grade: "Aggregate: 66.78%",
    icon: "GraduationCap",
    details: "Completed Bachelor of Technology (B.Tech) in Information Technology (2018 – 2022) at Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India with an aggregate score of 66.78%."
  }
];
