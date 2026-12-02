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

  /* Header - Clean linear block layout for 100% ATS parsing */
  .header {{
    border-bottom: 2.5px solid #0284c7;
    padding-bottom: 7px;
    margin-bottom: 10px;
  }}
  .name-row {{
    width: 100%;
    border-collapse: collapse;
  }}
  .name-cell {{
    vertical-align: top;
    text-align: left;
  }}
  .badge-cell {{
    vertical-align: top;
    text-align: right;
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

  /* Section Headings */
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

  /* Native Semantic Table for Technical Skills (100% linear ATS reading order) */
  .skills-table {{
    width: 100%;
    border-collapse: collapse;
    border: 1px solid #cbd5e1;
  }}
  .skills-table th,
  .skills-table td {{
    border: 1px solid #e2e8f0;
    padding: 5.5px 9px;
    vertical-align: middle;
    text-align: left;
  }}
  .skills-table th {{
    width: 148px;
    background: #f8fafc;
    font-size: 8.9px;
    font-weight: 700;
    color: #0f172a;
  }}
  .skills-table td {{
    font-size: 8.8px;
    color: #0f172a;
    line-height: 1.42;
  }}

  /* Experience & Project Header Table (avoids SkPDF flex text reordering) */
  .row-header {{
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 4px;
  }}
  .row-header td {{
    padding: 0;
    vertical-align: baseline;
  }}
  .row-title {{
    font-size: 10.3px;
    font-weight: 800;
    color: #0f172a;
    text-align: left;
  }}
  .row-date {{
    text-align: right;
    white-space: nowrap;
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
  }}

  /* Native Semantic Bullets (Zero position:absolute pseudo-elements) */
  ul.ats-list {{
    list-style-type: disc;
    margin: 2px 0 4px 16px;
    padding: 0;
  }}
  ul.ats-list li {{
    font-size: 9.1px;
    line-height: 1.4;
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
    line-height: 1.38;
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
    line-height: 1.36;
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

  /* Education Native Table */
  .edu-table {{
    width: 100%;
    border-collapse: collapse;
    border: 1px solid #cbd5e1;
  }}
  .edu-table th {{
    background: #0f172a;
    color: #ffffff;
    font-size: 8.4px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-align: left;
    padding: 6px 9px;
  }}
  .edu-table td {{
    padding: 7px 9px;
    font-size: 9px;
    color: #1e293b;
    border-top: 1px solid #e2e8f0;
  }}
  .edu-qual {{
    font-weight: 700;
    color: #0f172a;
  }}

  /* Page Footer */
  .doc-footer {{
    width: 100%;
    border-collapse: collapse;
    border-top: 1px solid #e2e8f0;
    margin-top: 8px;
  }}
  .doc-footer td {{
    padding-top: 5px;
    font-size: 8.2px;
    color: #64748b;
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
  <table class="name-row">
    <tr>
      <td class="name-cell">
        <div class="name">BUJANOORU NARASIMHA REDDY</div>
        <div class="role">Frontend Developer (React.js)</div>
      </td>
      <td class="badge-cell">
        <span class="exp-badge">{EXP_FULL_UPPER} EXPERIENCE</span>
      </td>
    </tr>
  </table>
  <div class="contact-line">
    <strong>Phone:</strong> +91 8247804969 &nbsp;|&nbsp;
    <strong>Email:</strong> <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a> &nbsp;|&nbsp;
    <strong>Location:</strong> Hyderabad, Telangana, India (Open to Relocate: Hyderabad, Bengaluru, Chennai, Mumbai)<br />
    <strong>Portfolio:</strong> <a href="https://narasimhareddy-portfolio.netlify.app">https://narasimhareddy-portfolio.netlify.app</a> &nbsp;|&nbsp;
    <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/bujanooru-narasimha">linkedin.com/in/bujanooru-narasimha</a> &nbsp;|&nbsp;
    <strong>GitHub:</strong> <a href="https://github.com/BujanooruNarasimhaReddy">github.com/BujanooruNarasimhaReddy</a>
  </div>
</div>

<div class="section-heading" style="margin-top: 0;">PROFESSIONAL SUMMARY</div>
<div class="summary-box">
  <strong>Frontend Developer (React.js)</strong> with <strong>{EXP_FULL} of experience</strong> (Mar 2024 – Present) architecting responsive, mission-critical enterprise web applications using React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into reusable component systems, integrating JWT-authenticated RESTful APIs with granular Role-Based Access Control (RBAC), and building client-side Excel (SheetJS) &amp; PDF (jsPDF) reporting engines across 85+ production screens serving 54.8M+ devices and 23+ Pan-India telecom circles.
</div>

<div class="section-heading">TECHNICAL SKILLS</div>
<table class="skills-table">
  <tr>
    <th>Frontend &amp; UI</th>
    <td>React.js (React 18 / 19), JavaScript (ES6+), React Router (v6 / v7), HTML5, CSS3, Bootstrap 5, Angular.js, Responsive Web Design</td>
  </tr>
  <tr>
    <th>State, Forms &amp; Data Viz</th>
    <td>Redux, TanStack Query (React Query), Context API, Custom Hooks, React Hook Form, Material React Table, ApexCharts, Chart.js, Recharts</td>
  </tr>
  <tr>
    <th>Backend &amp; Databases</th>
    <td>Core Java (OOPs, Collections, Exception Handling), Advanced Java (JDBC, Servlets, JSP), Spring Boot, Spring STS, Node.js, MySQL, RESTful APIs (Axios / Fetch)</td>
  </tr>
  <tr>
    <th>Security, Export &amp; DevOps</th>
    <td>JWT Authentication, Role-Based Access Control (RBAC), WebSockets (StompJS / SockJS), SheetJS (XLSX), jsPDF (AutoTable), Docker, Nginx, Jenkins CI/CD, Kubernetes, Git, Vite, VS Code</td>
  </tr>
</table>

<div class="section-heading">WORK EXPERIENCE</div>
<table class="row-header">
  <tr>
    <td class="row-title">Frontend Developer (React) — Pyro Holdings Pvt. Ltd., Hyderabad, India</td>
    <td class="row-date"><span class="date-pill">Mar 2024 – Present ({EXP_FULL})</span></td>
  </tr>
</table>
<ul class="ats-list">
  <li><strong>Architected &amp; shipped 4 enterprise React SPAs</strong> (45+ NOC views in PyIOTA, ~85 screens in SCM GUI, CVPS, and CYMN) using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap 5 serving 23+ Pan-India telecom circles.</li>
  <li><strong>Engineered state management, forms, and real-time data pipelines</strong> with Redux, TanStack Query, React Hook Form, Axios/Fetch, and StompJS/SockJS WebSockets across 28+ RESTful API modules.</li>
  <li><strong>Implemented enterprise security &amp; multi-tier approval workflows</strong>, including JWT authentication with activity-aware token refresh, 2FA/OTP verification (60s and 3-min timers), HTML5 Canvas CAPTCHA, and granular Role-Based Access Control (RBAC).</li>
  <li><strong>Built high-volume reporting &amp; bulk-processing engines</strong> using SheetJS (XLSX), jsPDF-AutoTable, ApexCharts, Chart.js, and Recharts, supporting 20+ Excel/PDF exports, &gt;250 MB archive downloads, and client-side CSV/Excel schema validation.</li>
  <li><strong>Optimized production delivery &amp; containerized deployment</strong> using Vite, modular code splitting, lazy loading, runtime <code>config.json</code> externalization, Docker, Nginx, and Jenkins/Kubernetes CI/CD pipelines.</li>
</ul>

<div class="section-heading">ENTERPRISE TELECOM PORTALS (BSNL &amp; PYRO HOLDINGS PVT. LTD.) — KEY PROJECTS</div>
<div class="project-card">
  <table class="row-header">
    <tr>
      <td class="row-title">1. The BSNL-OTA &amp; USIM Ecosystem Portal (PyIOTA)</td>
      <td class="row-date"><span class="date-pill">Mar 2024 – Present</span></td>
    </tr>
  </table>
  <div class="project-meta">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, Vite 5, React Router v6, ApexCharts, SheetJS, jsPDF, Docker &amp; Apache Proxy</div>
  <p class="project-intro">Enterprise Telecom NOC, OTA provisioning &amp; USIM lifecycle portal built with modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark &amp; Dense NOC design system):</p>
  <ul class="ats-list">
    <li><strong>Network Intelligence Dashboards:</strong> Real-time ApexCharts &amp; SheetJS dashboards monitoring 54.8M+ devices (5G/4G/2G/IoT, OEM/model, circle maturity) and 5.3M+ USIM stock across 23+ Pan-India circles.</li>
    <li><strong>OTA &amp; OMACP Provisioning Suite:</strong> Manual OTA Push Gateway (USIM/Non-USIM/eSIM flows, 12-digit MSISDN normalization, Tier-1 safety modals) plus Device/TAC, Group, APN/MMS, Pre/Post Messages &amp; OMACP Campaign Uploader.</li>
    <li><strong>TAC Database Hub &amp; Executive PDF Engine:</strong> Server-side paginated TAC lookup, upload history, and monthly new-arrival delta reports with client-side Executive PDF Generator (jsPDF, AutoTable &amp; Canvas charts).</li>
    <li><strong>National USIM Pools &amp; Bulk Pipelines:</strong> PIMSI/TMSISDN Pools, HLR Parameters, USIM Inventory Check, SancharAadhaar Manual Trigger, CPS/OUT bulk ingestion &amp; SuperAdmin USIM OTA SLA latency buckets (0–5 to 60+ min).</li>
    <li><strong>Live Kubernetes, SS7 &amp; Server Telemetry:</strong> NOC consoles for Kubernetes Pods (namespace filter, scaling, rolling restarts, interleaved multi-pod logs), SS7/SCTP Signalling Links, STK Connectivity, Node Status &amp; DC/DR/MySQL health.</li>
    <li><strong>Enterprise Reporting, RBAC &amp; Proxy:</strong> 20+ Excel/PDF/streaming reports (DMCB &gt;250 MB archives, CEIR, TSD1000, Handset/Band, SA Failed, TIMSI, C-Topup, 4G/Non-4G, CCBS, TPS) with CASSO 2FA OTP (3-min timer), RBAC &amp; /proxy/* across 7+ services.</li>
  </ul>
  <div class="modules-banner">
    <strong>Implemented Modules &amp; Reports:</strong> Device/USIM Dashboards, Manual OTA Push, STK/Node/Signalling/Server Health, Kubernetes Pods, Device/Group/Settings/Pre- &amp; Post-Messages, TAC DB Hub, OMACP Uploader, PIMSI/TMSISDN/HLR, CPS/OUT Files, USIM Check &amp; SLA Stats, CEIR, TSD1000, Handset/DMCB/SA Failed/TIMSI/C-Topup/4G/CCBS/TPS Reports, Role Permissions &amp; User Management.
  </div>
</div>

<table class="doc-footer">
  <tr>
    <td>Bujanooru Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></td>
    <td style="text-align: right;">Page 1 of 2</td>
  </tr>
</table>

<!-- ==================== PAGE 2 ==================== -->
<div class="page-break"></div>

<div class="section-heading" style="margin-top: 0;">ENTERPRISE TELECOM PORTALS — KEY PROJECTS (CONTINUED)</div>

<div class="project-card">
  <table class="row-header">
    <tr>
      <td class="row-title">2. CVPS – Centralized VAS Provisioning System (BSNL / Pyro Holdings Pvt. Ltd.)</td>
      <td class="row-date"><span class="date-pill">Mar 2024 – Present</span></td>
    </tr>
  </table>
  <div class="project-meta">Role: Frontend Developer | Client: BSNL &amp; Vendors | Stack: React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF (AutoTable), SheetJS (xlsx), Docker, Jenkins CI/CD &amp; Kubernetes</div>
  <p class="project-intro">Enterprise web portal for BSNL &amp; Content Providers (Vendors) managing the full telecom VAS lifecycle—vendor creation, nodal validation, BSNL approval, de-subscription, user/vendor admin &amp; analytics:</p>
  <ul class="ats-list">
    <li><strong>Architected Multi-Role Telecom VAS Portal:</strong> Built a React 18 SPA using React Router v6 &amp; RBAC (ProtectedRoute, role-driven sidebar) supporting VENDORUSER, TESTMODE, BSNLADMIN, and a dedicated /Admin portal.</li>
    <li><strong>3-Stage Service Provisioning &amp; Approval Pipeline:</strong> Enabled VENDORUSER creation (single form &amp; Excel bulk upload with fallback charge tiers), TESTMODE nodal testing, and BSNLADMIN final production publishing.</li>
    <li><strong>User, Vendor &amp; Permission Admin (/Admin):</strong> Built vendor onboarding &amp; validity-renewal screens, role-aware user CRUD with real-time email/mobile validation, and a per-user page permission matrix.</li>
    <li><strong>OTP-Secured De-Subscription &amp; Auth:</strong> Integrated JWT login, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60s OTP verification for batch VAS de-subscription.</li>
    <li><strong>9 Report Dashboards &amp; Multi-Format Exports:</strong> Built CVPS Activation Count, Daily/Summary VAS, Daily Circle Wise, Circle Summary, Error Code, CP Success/Failure &amp; DeSubscription reports with CSV/PDF (AutoTable) &amp; Excel exports.</li>
    <li><strong>Containerized CI/CD Deployment:</strong> Externalized API URLs via runtime config.json and packaged the frontend with Nginx, Docker, Jenkins pipelines, and Helm charts for Kubernetes.</li>
  </ul>
</div>

<div class="project-card">
  <table class="row-header">
    <tr>
      <td class="row-title">3. BSNL CYMN (Choose Your Mobile Number) Portal — BSNL / Pyro Holdings Pvt. Ltd.</td>
      <td class="row-date"><span class="date-pill">Mar 2024 – Present</span></td>
    </tr>
  </table>
  <div class="project-meta">Role: Frontend Developer | Stack: React 19, React Router v7, JavaScript (ES6+), HTML5 Canvas, CSS3, REST APIs, Docker &amp; Nginx</div>
  <p class="project-intro">Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN:</p>
  <ul class="ats-list">
    <li><strong>OTP &amp; CAPTCHA Authentication Flow:</strong> Two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and interactive OTP modal (60s countdown timer, resend, session-gated routing).</li>
    <li><strong>Multi-Criteria Number Search:</strong> Search engine across Premium &amp; Non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) &amp; numerology sum (1–9).</li>
    <li><strong>Interactive Selection &amp; 72-Hour Reservation:</strong> Modal number selection displaying circle tags, numerology sums, and pricing, followed by reservation ticket review &amp; submission locking the number for 72 hours.</li>
    <li><strong>Responsive UI &amp; Light/Dark Theme:</strong> Modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.</li>
    <li><strong>Runtime Config &amp; Containerized Deployment:</strong> Externalized API endpoints (db_url, sim_url) into runtime config.json and packaged via multi-stage Node/Nginx Docker image with SPA fallback routing.</li>
  </ul>
</div>

<div class="project-card">
  <table class="row-header">
    <tr>
      <td class="row-title">4. Commission on BSNL SCM GUI (BSNL c-topup Sales Channel Management)</td>
      <td class="row-date"><span class="date-pill">Mar 2024 – Present</span></td>
    </tr>
  </table>
  <div class="project-meta">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts/Chart.js/Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker &amp; Nginx</div>
  <p class="project-intro">Enterprise SPA for BSNL c-topup telecom recharge &amp; SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions &amp; audit reporting:</p>
  <ul class="ats-list">
    <li><strong>Role-Based Commission &amp; Denomination Access:</strong> Permission-gated sidebar navigation &amp; protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).</li>
    <li><strong>Bulk CSV Upload &amp; Validation Workflows:</strong> Bulk create/delete uploaders with client-side CSV schema/row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs for failed rows.</li>
    <li><strong>Zone &amp; Circle Analytics Export &amp; Dashboards:</strong> Cascading Zone/Circle filtering for OTP-authenticated bulk CSV downloads (progress/timeout handling) and date-range batch summary reports with audit details.</li>
    <li><strong>Microservice &amp; Runtime Config Integration:</strong> Integrated bulk commission &amp; denomination workflows with data-migration and master-data REST APIs via runtime ConfigLoader endpoints for zero-rebuild Docker/Nginx.</li>
  </ul>
  <div class="modules-banner">
    <strong>Major Functionalities &amp; Portal Scope:</strong> HRMS ID &amp; OTP login across ~85 screens with idle auto-logout; Dealer/franchise onboarding, hierarchy tree, MPIN resets, wallet adjustments, stock cancellation &amp; bulk recharge/purge; FRC/OTF/postpaid/landline/MNP/CBP/CAF/FOS/SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals &amp; CSV/Excel/PDF exports.
  </div>
</div>

<div class="section-heading">EDUCATION</div>
<table class="edu-table">
  <thead>
    <tr>
      <th style="width: 34%;">QUALIFICATION</th>
      <th style="width: 48%;">INSTITUTION &amp; LOCATION</th>
      <th style="width: 18%;">YEAR &amp; SCORE</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="edu-qual">Bachelor of Technology (B.Tech) in Information Technology</td>
      <td>Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India</td>
      <td>2018 – 2022 (66.78%)</td>
    </tr>
  </tbody>
</table>

<table class="doc-footer">
  <tr>
    <td>Bujanooru Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></td>
    <td style="text-align: right;">Page 2 of 2</td>
  </tr>
</table>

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
