#!/usr/bin/env python3
from datetime import date
import os
import subprocess

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def get_dynamic_exp():
    start = date(2024, 3, 20)
    today = date.today()
    total_months = (today.year - start.year) * 12 + (today.month - start.month)
    if today.day < start.day:
        total_months -= 1
    total_months = max(0, total_months)
    years, months = divmod(total_months, 12)
    parts = []
    if years:
        parts.append(f"{years} Year{'s' if years != 1 else ''}")
    if months:
        parts.append(f"{months} Month{'s' if months != 1 else ''}")
    full_label = " ".join(parts) or "0 Months"
    return full_label, full_label.upper()


EXP_FULL, EXP_FULL_UPPER = get_dynamic_exp()

HTML_CONTENT = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Bujanooru Narasimha Reddy - Frontend Developer Resume</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 9mm 11mm 9mm 11mm;
  }}
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }}
  body {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    font-size: 9.8px;
    line-height: 1.44;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}

  /* Header - Clean non-table block layout for 100% ATS compliance */
  .header {{
    border-bottom: 2.5px solid #0284c7;
    padding-bottom: 7px;
    margin-bottom: 10px;
  }}
  .header-top {{
    overflow: hidden;
  }}
  .header-left {{
    float: left;
  }}
  .header-right {{
    float: right;
    padding-top: 2px;
  }}
  .name {{
    font-size: 21px;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.15;
    letter-spacing: 0.3px;
  }}
  .role {{
    font-size: 12px;
    font-weight: 700;
    color: #0284c7;
    margin-top: 2px;
  }}
  .exp-badge {{
    display: inline-block;
    background: #0f172a;
    color: #ffffff;
    border-radius: 12px;
    padding: 4px 11px;
    font-size: 8.4px;
    font-weight: 700;
    letter-spacing: 0.4px;
    white-space: nowrap;
  }}
  .contact-line {{
    margin-top: 5px;
    font-size: 9px;
    color: #334155;
    line-height: 1.45;
  }}
  .contact-line strong {{
    color: #0f172a;
  }}
  .contact-line a {{
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
  }}

  /* Standard ATS Section Headings */
  .section-heading {{
    font-size: 10.6px;
    font-weight: 800;
    letter-spacing: 0.45px;
    color: #0f172a;
    text-transform: uppercase;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 2.5px;
    margin-top: 11px;
    margin-bottom: 6px;
    page-break-after: avoid;
    break-after: avoid;
  }}

  /* Summary Box */
  .summary-box {{
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    padding: 8px 11px;
    background: #f8fafc;
    font-size: 9.4px;
    line-height: 1.46;
    color: #1e293b;
  }}
  .summary-box strong {{
    color: #0f172a;
  }}

  /* Table-free Semantic Skill Rows (Zero ATS table warnings) */
  .skills-list {{
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    background: #ffffff;
  }}
  .skill-row {{
    padding: 5.5px 10px;
    border-bottom: 1px solid #e2e8f0;
    font-size: 8.9px;
    line-height: 1.42;
    color: #0f172a;
  }}
  .skill-row:last-child {{
    border-bottom: none;
  }}
  .skill-row strong {{
    color: #0284c7;
    font-weight: 700;
  }}

  /* Experience & Project Header Lines */
  .item-header {{
    overflow: hidden;
    margin-bottom: 4px;
  }}
  .item-title {{
    float: left;
    font-size: 10.2px;
    font-weight: 800;
    color: #0f172a;
  }}
  .item-date {{
    float: right;
  }}
  .date-pill {{
    display: inline-block;
    font-size: 8.3px;
    font-weight: 700;
    color: #0369a1;
    background: #e0f2fe;
    border: 1px solid #bae6fd;
    border-radius: 10px;
    padding: 1.5px 8px;
    white-space: nowrap;
  }}

  /* Native Semantic Bullets */
  ul.ats-list {{
    list-style-type: disc;
    margin: 2px 0 4px 16px;
    padding: 0;
  }}
  ul.ats-list li {{
    font-size: 9.1px;
    line-height: 1.42;
    color: #1e293b;
    margin-bottom: 3.5px;
  }}
  ul.ats-list li strong {{
    color: #0f172a;
  }}

  /* Project Blocks */
  .project-card {{
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #0284c7;
    border-radius: 4px;
    padding: 8px 11px;
    background: #ffffff;
    margin-bottom: 9px;
    page-break-inside: avoid;
    break-inside: avoid;
  }}
  .project-meta {{
    font-size: 8.7px;
    font-weight: 700;
    color: #0284c7;
    margin: 2px 0 4px 0;
    line-height: 1.35;
  }}
  .project-intro {{
    font-size: 9px;
    line-height: 1.4;
    color: #334155;
    margin-bottom: 4px;
  }}
  .modules-banner {{
    border: 1px solid #bae6fd;
    border-left: 3px solid #0284c7;
    border-radius: 3px;
    padding: 5.5px 9px;
    background: #f0f9ff;
    font-size: 8.5px;
    line-height: 1.38;
    color: #0c4a6e;
    margin-top: 5px;
  }}
  .modules-banner strong {{
    color: #0369a1;
  }}

  .page-break {{
    page-break-before: always;
    break-before: page;
  }}

  /* Table-free Education Block */
  .edu-card {{
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #0f172a;
    border-radius: 4px;
    padding: 8px 11px;
    background: #f8fafc;
  }}
  .edu-sub {{
    font-size: 9.1px;
    color: #334155;
    margin-top: 2px;
  }}

  /* Page Footer */
  .doc-footer {{
    border-top: 1px solid #e2e8f0;
    margin-top: 8px;
    padding-top: 5px;
    font-size: 8.2px;
    color: #64748b;
    overflow: hidden;
  }}
  .footer-left {{
    float: left;
  }}
  .footer-right {{
    float: right;
  }}
  .doc-footer a {{
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
  }}
</style>
</head>
<body>

<!-- ==================== PAGE 1 ==================== -->
<div class="header">
  <div class="header-top">
    <div class="header-left">
      <div class="name">BUJANOORU NARASIMHA REDDY</div>
      <div class="role">Frontend Developer (React.js)</div>
    </div>
    <div class="header-right">
      <span class="exp-badge">{EXP_FULL_UPPER} EXPERIENCE</span>
    </div>
  </div>
  <div class="contact-line">
    <strong>Phone:</strong> +91 8247804969 &nbsp;|&nbsp;
    <strong>Email:</strong> <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a> &nbsp;|&nbsp;
    <strong>Location:</strong> Hyderabad, Telangana, India<br />
    <strong>Portfolio:</strong> <a href="https://narasimhareddy-portfolio.netlify.app">https://narasimhareddy-portfolio.netlify.app</a> &nbsp;|&nbsp;
    <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/bujanooru-narasimha">linkedin.com/in/bujanooru-narasimha</a> &nbsp;|&nbsp;
    <strong>GitHub:</strong> <a href="https://github.com/BujanooruNarasimhaReddy">github.com/BujanooruNarasimhaReddy</a>
  </div>
</div>

<div class="section-heading" style="margin-top: 0;">PROFESSIONAL SUMMARY</div>
<div class="summary-box">
  <strong>Frontend Developer (React.js)</strong> with <strong>{EXP_FULL} of experience</strong> (Mar 2024 – Present) architecting responsive, mission-critical enterprise web applications using React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into reusable component systems, integrating JWT-authenticated RESTful APIs with granular Role-Based Access Control (RBAC), and building client-side Excel (SheetJS) and PDF (jsPDF) reporting engines across 85+ production screens serving 54.8M+ devices and 23+ pan-India telecom circles. Open to relocation across Hyderabad, Bengaluru, Chennai, and Mumbai.
</div>

<div class="section-heading">TECHNICAL SKILLS</div>
<div class="skills-list">
  <div class="skill-row">
    <strong>Frontend and UI:</strong> React.js (React 18 and 19), JavaScript (ES6+), React Router (v6 and v7), HTML5, CSS3, Bootstrap 5, Angular.js, Responsive Web Design
  </div>
  <div class="skill-row">
    <strong>State, Forms, and Visualization:</strong> Redux, TanStack Query (React Query), Context API, Custom Hooks, React Hook Form, Material React Table, ApexCharts, Chart.js, Recharts
  </div>
  <div class="skill-row">
    <strong>Backend and Databases:</strong> Core Java (OOPs, Collections, Exception Handling), Advanced Java (JDBC, Servlets, JSP), Spring Boot, Spring STS, Node.js, MySQL, RESTful APIs (Axios and Fetch)
  </div>
  <div class="skill-row">
    <strong>Security, Export, and DevOps:</strong> JWT Authentication, Role-Based Access Control (RBAC), WebSockets (StompJS and SockJS), SheetJS (XLSX), jsPDF-AutoTable, Docker, Nginx, Jenkins CI/CD, Kubernetes, Git, Vite, VS Code
  </div>
</div>

<div class="section-heading">WORK EXPERIENCE</div>
<div class="item-header">
  <span class="item-title">Frontend Developer (React) — Pyro Holdings Pvt. Ltd., Hyderabad, India</span>
  <span class="item-date"><span class="date-pill">Mar 2024 – Present ({EXP_FULL})</span></span>
</div>
<ul class="ats-list">
  <li><strong>Architected and shipped 4 enterprise React SPAs</strong> (45+ NOC views in PyIOTA and 85+ screens across SCM GUI, CVPS, and CYMN) using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap 5 across 23+ pan-India telecom circles.</li>
  <li><strong>Engineered state management, forms, and real-time data pipelines</strong> with Redux, TanStack Query, React Hook Form, Axios, Fetch, and StompJS/SockJS WebSockets across 28+ RESTful API modules.</li>
  <li><strong>Implemented enterprise security and multi-tier approval workflows</strong>, including JWT authentication with activity-aware token refresh, 2FA OTP verification (60-second and 3-minute timers), HTML5 Canvas CAPTCHA, and granular Role-Based Access Control (RBAC).</li>
  <li><strong>Built high-volume reporting and bulk-processing engines</strong> using SheetJS (XLSX), jsPDF-AutoTable, ApexCharts, Chart.js, and Recharts, supporting 20+ Excel and PDF exports, 250+ MB archive downloads, and client-side CSV and Excel schema validation.</li>
  <li><strong>Optimized production delivery and containerized deployment</strong> using Vite, modular code splitting, lazy loading, runtime configuration externalization, Docker, Nginx, and Jenkins CI/CD with Kubernetes.</li>
</ul>

<div class="section-heading">KEY PROJECTS</div>
<div class="project-card">
  <div class="item-header">
    <span class="item-title">1. BSNL OTA and USIM Ecosystem Portal (PyIOTA)</span>
    <span class="item-date"><span class="date-pill">Mar 2024 – Present</span></span>
  </div>
  <div class="project-meta">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, Vite 5, React Router v6, ApexCharts, SheetJS, jsPDF, Docker, and Apache Proxy</div>
  <p class="project-intro">Enterprise telecom NOC, OTA provisioning, and USIM lifecycle portal built with a modular layered architecture across 45+ routed views, 28 API modules, and a Light/Dark NOC design system.</p>
  <ul class="ats-list">
    <li><strong>Network Intelligence Dashboards:</strong> Built real-time ApexCharts and SheetJS dashboards monitoring 54.8M+ devices (5G, 4G, 2G, IoT, OEM models, and circle maturity) and 5.3M+ USIM stock across 23+ pan-India circles.</li>
    <li><strong>OTA and OMACP Provisioning Suite:</strong> Developed a Manual OTA Push Gateway (USIM, non-USIM, and eSIM flows, 12-digit MSISDN normalization, and Tier-1 safety modals) plus Device, TAC, Group, APN, MMS, and OMACP Campaign upload tools.</li>
    <li><strong>TAC Database Hub and Executive PDF Engine:</strong> Implemented server-side paginated TAC lookup, upload history, and monthly new-arrival delta reports with a client-side Executive PDF Generator using jsPDF-AutoTable and Canvas charts.</li>
    <li><strong>National USIM Pools and Bulk Pipelines:</strong> Managed PIMSI and TMSISDN pools, HLR parameters, USIM inventory checks, Sanchar Aadhaar manual triggers, CPS and OUT bulk ingestion, and OTA SLA latency tracking (0–5 to 60+ minutes).</li>
    <li><strong>Live Kubernetes, SS7, and Server Telemetry:</strong> Built NOC consoles for Kubernetes pods (namespace filtering, scaling, rolling restarts, and multi-pod logs), SS7 and SCTP signaling links, STK connectivity, node status, and server health.</li>
    <li><strong>Enterprise Reporting, RBAC, and Proxy:</strong> Delivered 20+ Excel, PDF, and streaming reports (250+ MB DMCB archives, CEIR, TSD1000, handset bands, TIMSI, C-Topup, 4G, CCBS, and TPS) with 2FA OTP (3-minute timer) and RBAC across 7+ services.</li>
  </ul>
  <div class="modules-banner">
    <strong>Implemented Modules and Reports:</strong> Device and USIM Dashboards, Manual OTA Push, STK, Node, Signaling, and Server Health, Kubernetes Pods, Device and Group Settings, Pre- and Post-Messages, TAC DB Hub, OMACP Uploader, PIMSI, TMSISDN, HLR, CPS and OUT Files, USIM Check, SLA Stats, CEIR, TSD1000, Handset, DMCB, TIMSI, C-Topup, 4G, CCBS, TPS Reports, Role Permissions, and User Management.
  </div>
</div>

<div class="doc-footer">
  <span class="footer-left">Bujanooru Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></span>
  <span class="footer-right">Page 1 of 2</span>
</div>

<!-- ==================== PAGE 2 ==================== -->
<div class="page-break"></div>

<div class="section-heading" style="margin-top: 0;">KEY PROJECTS (CONTINUED)</div>

<div class="project-card">
  <div class="item-header">
    <span class="item-title">2. CVPS – Centralized VAS Provisioning System (BSNL and Pyro Holdings)</span>
    <span class="item-date"><span class="date-pill">Mar 2024 – Present</span></span>
  </div>
  <div class="project-meta">Role: Frontend Developer | Client: BSNL and Vendors | Stack: React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF-AutoTable, SheetJS, Docker, Jenkins CI/CD, and Kubernetes</div>
  <p class="project-intro">Enterprise web portal for BSNL and Content Providers (Vendors) managing the complete telecom VAS lifecycle, including vendor onboarding, nodal validation, BSNL approval, de-subscription, and analytics.</p>
  <ul class="ats-list">
    <li><strong>Multi-Role Telecom VAS Portal:</strong> Built a React 18 SPA using React Router v6 and RBAC with protected routes and role-driven navigation supporting Vendor Users, Test Mode, BSNL Admins, and a dedicated Admin portal.</li>
    <li><strong>Three-Stage Service Provisioning Pipeline:</strong> Enabled Vendor User creation (single forms and Excel bulk upload with fallback charge tiers), Test Mode nodal validation, and BSNL Admin production publishing.</li>
    <li><strong>User, Vendor, and Permission Admin:</strong> Built vendor onboarding and validity-renewal screens, role-aware user CRUD with real-time email and mobile validation, and a per-user page permission matrix.</li>
    <li><strong>OTP-Secured De-Subscription and Authentication:</strong> Integrated JWT login, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60-second OTP verification for batch de-subscription.</li>
    <li><strong>Nine Report Dashboards and Exports:</strong> Built CVPS Activation Count, Daily and Summary VAS, Daily Circle-Wise, Circle Summary, Error Code, CP Success and Failure, and De-subscription reports with CSV, PDF, and Excel exports.</li>
    <li><strong>Containerized CI/CD Deployment:</strong> Externalized API URLs via runtime configuration and packaged the frontend with Nginx, Docker, Jenkins pipelines, and Helm charts for Kubernetes.</li>
  </ul>
</div>

<div class="project-card">
  <div class="item-header">
    <span class="item-title">3. BSNL CYMN (Choose Your Mobile Number) Portal</span>
    <span class="item-date"><span class="date-pill">Mar 2024 – Present</span></span>
  </div>
  <div class="project-meta">Role: Frontend Developer | Client: BSNL and Pyro Holdings Pvt. Ltd. | Stack: React 19, React Router v7, JavaScript (ES6+), HTML5 Canvas, CSS3, REST APIs, Docker, and Nginx</div>
  <p class="project-intro">Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP and vanity) and non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN.</p>
  <ul class="ats-list">
    <li><strong>OTP and CAPTCHA Authentication Flow:</strong> Implemented a two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and an interactive OTP modal featuring a 60-second timer and resend flow.</li>
    <li><strong>Multi-Criteria Number Search:</strong> Built a search engine across Premium and non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) and numerology sums (1–9).</li>
    <li><strong>Interactive Selection and 72-Hour Reservation:</strong> Created a modal number selection workflow displaying circle tags, numerology sums, and pricing, followed by reservation ticket review and submission locking the number for 72 hours.</li>
    <li><strong>Responsive UI and Light/Dark Theme:</strong> Designed a modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, and Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.</li>
    <li><strong>Runtime Config and Containerized Deployment:</strong> Externalized API endpoints into runtime configuration and packaged the app via a multi-stage Node and Nginx Docker image with SPA fallback routing.</li>
  </ul>
</div>

<div class="project-card">
  <div class="item-header">
    <span class="item-title">4. Commission on BSNL SCM GUI (C-Topup Sales Channel Management)</span>
    <span class="item-date"><span class="date-pill">Mar 2024 – Present</span></span>
  </div>
  <div class="project-meta">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts, Chart.js, Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker, and Nginx</div>
  <p class="project-intro">Enterprise SPA for BSNL C-Topup telecom recharge and SIM distribution (85+ screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions, and audit reporting.</p>
  <ul class="ats-list">
    <li><strong>Role-Based Commission and Denomination Access:</strong> Implemented permission-gated sidebar navigation and protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).</li>
    <li><strong>Bulk CSV Upload and Validation Workflows:</strong> Engineered bulk create and delete uploaders with client-side CSV schema and row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs.</li>
    <li><strong>Zone and Circle Analytics Export:</strong> Integrated cascading zone and circle filtering for OTP-authenticated bulk CSV downloads (with progress and timeout handling) and date-range batch summary reports with audit details.</li>
    <li><strong>Microservice and Runtime Config Integration:</strong> Connected bulk commission and denomination workflows to data-migration and master-data REST APIs via a runtime config loader for zero-rebuild Docker and Nginx deployments.</li>
  </ul>
  <div class="modules-banner">
    <strong>Major Functionalities and Portal Scope:</strong> HRMS ID and OTP login across 85+ screens with idle auto-logout; dealer and franchise onboarding, hierarchy trees, MPIN resets, wallet adjustments, stock cancellation, and bulk recharge; FRC, OTF, postpaid, landline, MNP, CBP, CAF, FOS, and SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals, and CSV, Excel, and PDF exports.
  </div>
</div>

<div class="section-heading">EDUCATION</div>
<div class="edu-card">
  <div class="item-header" style="margin-bottom: 2px;">
    <span class="item-title">Bachelor of Technology (B.Tech) in Information Technology</span>
    <span class="item-date"><span class="date-pill">2018 – 2022 | 66.78%</span></span>
  </div>
  <div class="edu-sub">Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India</div>
</div>

<div class="doc-footer">
  <span class="footer-left">Bujanooru Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></span>
  <span class="footer-right">Page 2 of 2</span>
</div>

</body>
</html>
"""


def main():
    template_path = os.path.join(BASE_DIR, "scratch", "resume_template.html")
    with open(template_path, "w", encoding="utf-8") as f:
        f.write(HTML_CONTENT)
    print(f"Wrote {template_path}")

    output_pdf = os.path.join(BASE_DIR, "public", "Narasimha_Reddy_Resume.pdf")
    cmd = [
        "google-chrome",
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={output_pdf}",
        template_path,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Chrome PDF failed ({res.returncode}): {res.stderr}")
    print(f"Generated PDF at {output_pdf}")


if __name__ == "__main__":
    main()
