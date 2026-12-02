#!/usr/bin/env python3
import base64
from datetime import date
import os
import shutil
import subprocess

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AVATAR_PATH = os.path.join(BASE_DIR, "public", "avatar.jpg")

with open(AVATAR_PATH, "rb") as img_f:
    AVATAR_B64 = base64.b64encode(img_f.read()).decode("ascii")


def get_dynamic_exp():
    start = date(2024, 3, 20)
    today = date.today()
    total_months = (today.year - start.year) * 12 + (today.month - start.month)
    if today.day < start.day:
        total_months -= 1
    total_months = max(0, total_months)
    years, months = divmod(total_months, 12)
    parts = []
    compact_parts = []
    if years:
        parts.append(f"{years} Year{'s' if years != 1 else ''}")
        compact_parts.append(f"{years} Yr{'s' if years != 1 else ''}")
    if months:
        parts.append(f"{months} Month{'s' if months != 1 else ''}")
        compact_parts.append(f"{months} Mo{'s' if months != 1 else ''}")
    return " ".join(parts) or "0 Months", (" ".join(compact_parts) or "0 Mos").upper()


EXP_FULL, EXP_COMPACT_UPPER = get_dynamic_exp()

HTML_CONTENT = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Narasimha Reddy - Resume</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 9mm 10mm 8mm 10mm;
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
    font-size: 10px;
    line-height: 1.46;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}
  .page {{
    width: 100%;
    min-height: 278mm;
    max-height: 279mm;
    page-break-after: always;
    break-after: page;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .page-2 {{
    page-break-after: avoid;
    break-after: avoid;
  }}
  .page-content {{
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }}

  /* Header */
  .resume-header {{
    display: flex;
    align-items: center;
    gap: 14px;
    padding-bottom: 8px;
  }}
  .avatar {{
    width: 62px;
    height: 62px;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    border: 2.5px solid #0284c7;
    flex-shrink: 0;
  }}
  .header-main {{
    flex: 1;
  }}
  .header-top {{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }}
  .name {{
    font-size: 21px;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.12;
    letter-spacing: 0.3px;
  }}
  .role {{
    font-size: 12.5px;
    font-weight: 700;
    color: #0284c7;
    margin-top: 3px;
  }}
  .exp-badge {{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #0f172a;
    color: #ffffff;
    border-radius: 9999px;
    padding: 4.5px 11px;
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    white-space: nowrap;
  }}
  .exp-dot {{
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #38bdf8;
  }}
  .contact-line {{
    margin-top: 6px;
    font-size: 9.2px;
    color: #334155;
  }}
  .contact-line strong {{
    color: #0f172a;
  }}
  .contact-line a {{
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
  }}
  .contact-sep {{
    margin: 0 6px;
    color: #cbd5e1;
  }}
  .header-accent-bar {{
    height: 2.5px;
    background: #0284c7;
    margin: 2px 0 12px 0;
  }}

  /* Section Heading */
  .section-bar {{
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 3px;
    margin-top: 15px;
    margin-bottom: 8px;
  }}
  .section-title {{
    font-size: 10.8px;
    font-weight: 800;
    letter-spacing: 0.45px;
    color: #0f172a;
    text-transform: uppercase;
  }}

  /* Summary Card */
  .summary-card {{
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    padding: 10px 13px;
    background: #f8fafc;
    font-size: 9.7px;
    line-height: 1.5;
    color: #1e293b;
  }}
  .summary-card strong {{
    color: #0f172a;
  }}

  /* Skills Table */
  .skills-table {{
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    overflow: hidden;
  }}
  .skills-row {{
    display: grid;
    grid-template-columns: 150px 1fr;
    border-bottom: 1px solid #e2e8f0;
  }}
  .skills-row:last-child {{
    border-bottom: none;
  }}
  .skills-label {{
    background: #f8fafc;
    padding: 7px 10px;
    font-size: 9.2px;
    font-weight: 700;
    color: #0f172a;
    border-right: 1px solid #e2e8f0;
    display: flex;
    align-items: center;
  }}
  .skills-values {{
    padding: 6px 10px;
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    align-items: center;
  }}
  .skill-pill {{
    display: inline-block;
    padding: 2.5px 8px;
    font-size: 8.8px;
    font-weight: 600;
    color: #0369a1;
    background: #e0f2fe;
    border: 1px solid #bae6fd;
    border-radius: 4px;
    white-space: nowrap;
  }}

  /* Experience */
  .exp-header {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }}
  .exp-role {{
    font-size: 10.5px;
    font-weight: 800;
    color: #0f172a;
  }}
  .exp-period {{
    font-size: 8.6px;
    font-weight: 700;
    color: #0369a1;
    background: #e0f2fe;
    border: 1px solid #bae6fd;
    border-radius: 9999px;
    padding: 2.5px 10px;
    white-space: nowrap;
  }}

  /* Bullets */
  .bullet-list {{
    list-style: none;
    padding: 0;
    margin: 0;
  }}
  .bullet-list li {{
    position: relative;
    padding-left: 12px;
    margin-bottom: 4.5px;
    font-size: 9.3px;
    line-height: 1.44;
    color: #1e293b;
  }}
  .bullet-list li::before {{
    content: "•";
    position: absolute;
    left: 2px;
    color: #0f172a;
    font-weight: bold;
    font-size: 11px;
    line-height: 1.15;
  }}
  .bullet-list li strong {{
    color: #0f172a;
  }}

  /* Project Cards */
  .project-card {{
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #0284c7;
    border-radius: 5px;
    padding: 11px 13px;
    background: #ffffff;
    margin-bottom: 14px;
  }}
  .project-header {{
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }}
  .project-title {{
    font-size: 10.6px;
    font-weight: 800;
    color: #0f172a;
  }}
  .project-period {{
    font-size: 8.4px;
    font-weight: 700;
    color: #0369a1;
    background: #e0f2fe;
    border: 1px solid #bae6fd;
    border-radius: 9999px;
    padding: 2px 8px;
    white-space: nowrap;
    flex-shrink: 0;
  }}
  .project-sub {{
    font-size: 9px;
    font-weight: 700;
    color: #0284c7;
    margin: 3px 0 5px 0;
    line-height: 1.38;
  }}
  .project-intro {{
    font-size: 9.2px;
    line-height: 1.42;
    color: #334155;
    margin-bottom: 5px;
  }}
  .modules-banner {{
    border: 1px solid #bae6fd;
    border-left: 3px solid #0284c7;
    border-radius: 4px;
    padding: 6.5px 10px;
    background: #f0f9ff;
    font-size: 8.7px;
    line-height: 1.4;
    color: #0c4a6e;
    margin-top: 6px;
  }}
  .modules-banner strong {{
    color: #0369a1;
  }}

  /* Education Table */
  .edu-table {{
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    overflow: hidden;
  }}
  .edu-thead {{
    display: grid;
    grid-template-columns: 1.1fr 1.6fr 0.6fr;
    background: #0f172a;
    color: #ffffff;
    font-size: 8.6px;
    font-weight: 700;
    letter-spacing: 0.4px;
    padding: 7px 10px;
  }}
  .edu-row {{
    display: grid;
    grid-template-columns: 1.1fr 1.6fr 0.6fr;
    padding: 9px 10px;
    font-size: 9.3px;
    color: #1e293b;
    align-items: center;
  }}
  .edu-qual {{
    font-weight: 700;
    color: #0f172a;
  }}

  /* Footer */
  .resume-footer {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #e2e8f0;
    padding-top: 6px;
    margin-top: 8px;
    font-size: 8.5px;
    color: #64748b;
  }}
  .resume-footer a {{
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
  }}
</style>
</head>
<body>

<!-- ==================== PAGE 1 ==================== -->
<div class="page page-1">
  <div class="page-content">
    <div class="resume-header">
      <img src="data:image/jpeg;base64,{AVATAR_B64}" alt="Narasimha Reddy" class="avatar" />
      <div class="header-main">
        <div class="header-top">
          <div>
            <div class="name">BUJANOORU NARASIMHA REDDY</div>
            <div class="role">Frontend Developer (React.js)</div>
          </div>
          <div class="exp-badge">
            <span class="exp-dot"></span>
            <span>{EXP_COMPACT_UPPER} EXPERIENCE</span>
          </div>
        </div>
        <div class="contact-line">
          <strong>Phone:</strong> +91 8247804969
          <span class="contact-sep">|</span>
          <strong>Email:</strong> <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a>
          <span class="contact-sep">|</span>
          <strong>Location:</strong> Hyderabad, Telangana, India
          <span class="contact-sep">|</span>
          <a href="https://www.linkedin.com/in/bujanooru-narasimha">LinkedIn</a> • <a href="https://github.com/BujanooruNarasimhaReddy/">GitHub</a>
        </div>
      </div>
    </div>
    <div class="header-accent-bar"></div>

    <div class="section-bar" style="margin-top: 4px;">
      <span class="section-title">PROFESSIONAL SUMMARY</span>
    </div>
    <div class="summary-card">
      <strong>Frontend Developer (React.js)</strong> with <strong>{EXP_FULL} of experience</strong> (since March 20, 2024) building responsive, mission-critical enterprise web applications using React.js and modern JavaScript (ES6+). Proven expertise in translating UI/UX wireframes into reusable component architectures, integrating RESTful APIs with role-based JWT security, and engineering client-side Excel (SheetJS) &amp; PDF (jsPDF) reporting engines for large-scale BSNL telecom portals. Seeking a challenging frontend role to deliver high-impact user experiences while growing toward senior-level responsibilities.
    </div>

    <div class="section-bar">
      <span class="section-title">TECHNICAL SKILLS</span>
    </div>
    <div class="skills-table">
      <div class="skills-row">
        <div class="skills-label">Frontend</div>
        <div class="skills-values">
          <span class="skill-pill">React.js</span>
          <span class="skill-pill">JavaScript (ES6+)</span>
          <span class="skill-pill">React Router</span>
          <span class="skill-pill">HTML5</span>
          <span class="skill-pill">CSS3</span>
          <span class="skill-pill">Bootstrap</span>
          <span class="skill-pill">Angular.js</span>
        </div>
      </div>
      <div class="skills-row">
        <div class="skills-label">Backend (Java) &amp; Runtime</div>
        <div class="skills-values">
          <span class="skill-pill">Core Java (OOPS, Collections, Exception Handling)</span>
          <span class="skill-pill">Advanced Java (JDBC, Servlets, JSP)</span>
          <span class="skill-pill">Spring Boot</span>
          <span class="skill-pill">Spring STS</span>
          <span class="skill-pill">Node.js</span>
        </div>
      </div>
      <div class="skills-row">
        <div class="skills-label">Tools, Security &amp; Export</div>
        <div class="skills-values">
          <span class="skill-pill">Git</span>
          <span class="skill-pill">VS Code</span>
          <span class="skill-pill">Vite</span>
          <span class="skill-pill">REST APIs</span>
          <span class="skill-pill">JWT &amp; RBAC</span>
          <span class="skill-pill">jsPDF</span>
          <span class="skill-pill">SheetJS (XLSX)</span>
          <span class="skill-pill">Responsive Web Design</span>
        </div>
      </div>
    </div>

    <div class="section-bar">
      <span class="section-title">WORK EXPERIENCE</span>
    </div>
    <div class="exp-header">
      <span class="exp-role">Frontend Developer (React) — Pyro Holdings Pvt. Ltd., Hyderabad</span>
      <span class="exp-period">20/03/2024 - Present ({EXP_FULL})</span>
    </div>
    <ul class="bullet-list">
      <li>Developed and maintained responsive, user-friendly enterprise web applications using <strong>React.js, JavaScript (ES6+), HTML5, and CSS3</strong>.</li>
      <li>Collaborated closely with backend engineering teams to integrate <strong>RESTful APIs and JWT-authenticated workflows</strong>, ensuring reliable data flow across national telecom portals.</li>
      <li>Translated UI/UX design wireframes into clean, modular, and reusable frontend components with real-time dashboards and client-side Excel/PDF export capabilities.</li>
      <li>Implemented <strong>role-based access control (RBAC)</strong>, multi-tier approval workflows, and bulk file upload/validation interfaces across high-volume BSNL telecom portals.</li>
    </ul>

    <div class="section-bar">
      <span class="section-title">ENTERPRISE TELECOM PORTALS (BSNL &amp; PYRO HOLDINGS PVT. LTD.) — KEY PROJECTS</span>
    </div>
    <div class="project-card">
      <div class="project-header">
        <div class="project-title">1. The BSNL-OTA &amp; USIM Ecosystem Portal (PyIOTA)</div>
        <span class="project-period">20/03/2024 - Present</span>
      </div>
      <div class="project-sub">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, Vite 5, React Router v6, ApexCharts, SheetJS, jsPDF, Docker &amp; Apache Proxy</div>
      <p class="project-intro">Enterprise Telecom NOC, OTA provisioning &amp; USIM lifecycle portal built with modular layered architecture (45+ routed views, 28 API modules, Pyro 3.0 Light/Dark &amp; Dense NOC design system):</p>
      <ul class="bullet-list">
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
  </div>

  <div class="resume-footer">
    <span>Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></span>
    <span>Page 1 of 2</span>
  </div>
</div>

<!-- ==================== PAGE 2 ==================== -->
<div class="page page-2">
  <div class="page-content">
    <div class="section-bar" style="margin-top: 0;">
      <span class="section-title">ENTERPRISE TELECOM PORTALS — KEY PROJECTS (CONTINUED)</span>
    </div>

    <div class="project-card">
      <div class="project-header">
        <div class="project-title">2. CVPS – Centralized VAS Provisioning System (BSNL / Pyro Holdings Pvt. Ltd.)</div>
        <span class="project-period">20/03/2024 - Present</span>
      </div>
      <div class="project-sub">Role: Frontend Developer | Client: BSNL &amp; Vendors | Stack: React 18, React Router v6, Bootstrap 5, REST APIs, JWT, jsPDF (AutoTable), SheetJS (xlsx), Docker, Jenkins CI/CD &amp; Kubernetes</div>
      <p class="project-intro">Enterprise web portal for BSNL &amp; Content Providers (Vendors) managing the full telecom VAS lifecycle—vendor creation, nodal validation, BSNL approval, de-subscription, user/vendor admin &amp; analytics:</p>
      <ul class="bullet-list">
        <li><strong>Architected Multi-Role Telecom VAS Portal:</strong> Built a React 18 SPA using React Router v6 &amp; RBAC (ProtectedRoute, role-driven sidebar) supporting VENDORUSER, TESTMODE, BSNLADMIN, and a dedicated /Admin portal.</li>
        <li><strong>3-Stage Service Provisioning &amp; Approval Pipeline:</strong> Enabled VENDORUSER creation (single form &amp; Excel bulk upload with fallback charge tiers), TESTMODE nodal testing, and BSNLADMIN final production publishing.</li>
        <li><strong>User, Vendor &amp; Permission Admin (/Admin):</strong> Built vendor onboarding &amp; validity-renewal screens, role-aware user CRUD with real-time email/mobile validation, and a per-user page permission matrix.</li>
        <li><strong>OTP-Secured De-Subscription &amp; Auth:</strong> Integrated JWT login, activity-aware token refresh, OTP-verified password recovery, and MSISDN subscriber lookup with 60s OTP verification for batch VAS de-subscription.</li>
        <li><strong>9 Report Dashboards &amp; Multi-Format Exports:</strong> Built CVPS Activation Count, Daily/Summary VAS, Daily Circle Wise, Circle Summary, Error Code, CP Success/Failure &amp; DeSubscription reports with CSV/PDF (AutoTable) &amp; Excel exports.</li>
        <li><strong>Containerized CI/CD Deployment:</strong> Externalized API URLs via runtime config.json and packaged the frontend with Nginx, Docker, Jenkins pipelines, and Helm charts for Kubernetes.</li>
      </ul>
    </div>

    <div class="project-card">
      <div class="project-header">
        <div class="project-title">3. BSNL CYMN (Choose Your Mobile Number) Portal — BSNL / Pyro Holdings Pvt. Ltd.</div>
        <span class="project-period">20/03/2024 - Present</span>
      </div>
      <div class="project-sub">Role: Frontend Developer | Stack: React 19, React Router v7, JavaScript (ES6+), HTML5 Canvas, CSS3, REST APIs, Docker &amp; Nginx</div>
      <p class="project-intro">Responsive SPA enabling BSNL subscribers to authenticate via OTP, search nationwide Premium (VIP/vanity) and Non-Premium mobile numbers across circles, and reserve a number for 72 hours with an SMS PIN:</p>
      <ul class="bullet-list">
        <li><strong>OTP &amp; CAPTCHA Authentication Flow:</strong> Two-step login with 10-digit mobile validation, theme-aware HTML5 Canvas CAPTCHA with refresh, and interactive OTP modal (60s countdown timer, resend, session-gated routing).</li>
        <li><strong>Multi-Criteria Number Search:</strong> Search engine across Premium &amp; Non-Premium categories, dynamically loading telecom circles from master APIs with 3-digit pattern filtering (Contains, Starts With, Ends With) &amp; numerology sum (1–9).</li>
        <li><strong>Interactive Selection &amp; 72-Hour Reservation:</strong> Modal number selection displaying circle tags, numerology sums, and pricing, followed by reservation ticket review &amp; submission locking the number for 72 hours.</li>
        <li><strong>Responsive UI &amp; Light/Dark Theme:</strong> Modular React layout (Header, collapsible mobile Sidebar, Dashboard Home, Footer) with CSS custom properties, OS color-scheme detection, and localStorage persistence.</li>
        <li><strong>Runtime Config &amp; Containerized Deployment:</strong> Externalized API endpoints (db_url, sim_url) into runtime config.json and packaged via multi-stage Node/Nginx Docker image with SPA fallback routing.</li>
      </ul>
    </div>

    <div class="project-card">
      <div class="project-header">
        <div class="project-title">4. Commission on BSNL SCM GUI (BSNL c-topup Sales Channel Management)</div>
        <span class="project-period">20/03/2024 - Present</span>
      </div>
      <div class="project-sub">Role: Frontend Developer | Client: Bharat Sanchar Nigam Limited (BSNL) | Stack: React 18, React Router DOM 6, Redux, TanStack Query, React Hook Form, Material React Table, Bootstrap 5, ApexCharts/Chart.js/Recharts, SheetJS, jsPDF-AutoTable, StompJS/SockJS, Docker &amp; Nginx</div>
      <p class="project-intro">Enterprise SPA for BSNL c-topup telecom recharge &amp; SIM distribution (~85 screens) managing dealer hierarchies, wallet balances, plans, denominations, multi-tier commissions, bulk transactions &amp; audit reporting:</p>
      <ul class="bullet-list">
        <li><strong>Role-Based Commission &amp; Denomination Access:</strong> Permission-gated sidebar navigation &amp; protected routes for Bulk Denomination and Prepaid, Postpaid, and Landline Commission modules (Admin Support Role ID 6).</li>
        <li><strong>Bulk CSV Upload &amp; Validation Workflows:</strong> Bulk create/delete uploaders with client-side CSV schema/row validation, OTP-verified API submission, batch ID tracking, and downloadable error-record CSVs for failed rows.</li>
        <li><strong>Zone &amp; Circle Analytics Export &amp; Dashboards:</strong> Cascading Zone/Circle filtering for OTP-authenticated bulk CSV downloads (progress/timeout handling) and date-range batch summary reports with audit details.</li>
        <li><strong>Microservice &amp; Runtime Config Integration:</strong> Integrated bulk commission &amp; denomination workflows with data-migration and master-data REST APIs via runtime ConfigLoader endpoints for zero-rebuild Docker/Nginx.</li>
      </ul>
      <div class="modules-banner">
        <strong>Major Functionalities &amp; Portal Scope:</strong> HRMS ID &amp; OTP login across ~85 screens with idle auto-logout; Dealer/franchise onboarding, hierarchy tree, MPIN resets, wallet adjustments, stock cancellation &amp; bulk recharge/purge; FRC/OTF/postpaid/landline/MNP/CBP/CAF/FOS/SIM-upgrade commissions; VAREP monitoring, deferred invoice approvals &amp; CSV/Excel/PDF exports.
      </div>
    </div>

    <div class="section-bar">
      <span class="section-title">EDUCATION</span>
    </div>
    <div class="edu-table">
      <div class="edu-thead">
        <div>QUALIFICATION</div>
        <div>INSTITUTION &amp; LOCATION</div>
        <div>YEAR &amp; SCORE</div>
      </div>
      <div class="edu-row">
        <div class="edu-qual">Bachelor of Technology (B.Tech) in Information Technology</div>
        <div>Dr. K.V. Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India</div>
        <div>2018 – 2022 (66.78%)</div>
      </div>
    </div>
  </div>

  <div class="resume-footer">
    <span>Narasimha Reddy — Frontend Developer (React.js) • <a href="mailto:reddynarasimha164@gmail.com">reddynarasimha164@gmail.com</a></span>
    <span>Page 2 of 2</span>
  </div>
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

    shutil.copyfile(output_pdf, os.path.join(BASE_DIR, "public", "B_Narasimha_Reddy_Resume.pdf"))
    shutil.copyfile(output_pdf, os.path.join(BASE_DIR, "public", "resume.pdf"))
    print("Copied to B_Narasimha_Reddy_Resume.pdf and resume.pdf")

    preview_prefix = os.path.join(BASE_DIR, "scratch", "preview_page")
    subprocess.run(["pdftoppm", "-png", "-r", "150", output_pdf, preview_prefix], check=True)
    print("Rendered preview PNGs in scratch/")


if __name__ == "__main__":
    main()
