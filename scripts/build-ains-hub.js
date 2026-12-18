/**
 * Rebuilds insurance-terms.html as a clean, fast-loading, zero-3D / zero-animation
 * Free AINS Certification & P&C Study Portal.
 */

const fs = require('fs');
const path = require('path');
const { renderSidebarHtml, SIDEBAR_SCRIPT } = require('./lib/ains-nav');

const ROOT = path.join(__dirname, '..');

const AINS_TERM_DIRECTORY = [
  { term: 'Pure vs. Speculative Risk & Law of Large Numbers', cat: 'AINS 101 • Asgn 1', slug: 'ains-101-why-we-have-insurance', summary: 'Why insurers only pool Pure Risk and how risk transfer works.' },
  { term: 'Peril vs. Hazard (Physical, Moral & Morale)', cat: 'AINS 101 • Asgn 1', slug: 'ains-101-why-we-have-insurance', summary: 'Direct cause of loss vs. physical, dishonest, or careless risk conditions.' },
  { term: 'Principle of Indemnity & Insurable Interest', cat: 'AINS 101 • Asgn 1', slug: 'ains-101-why-we-have-insurance', summary: 'Restoring pre-loss position without profit; interest required at loss.' },
  { term: 'Written Premium (GWP), Earned Premium & UPR', cat: 'AINS 101 • Asgn 2', slug: 'ains-101-how-insurers-succeed', summary: 'Daily revenue recognition and Unearned Premium Reserve refund math.' },
  { term: 'Loss Ratio, Expense Ratio & Combined Ratio', cat: 'AINS 101 • Asgn 2', slug: 'ains-101-how-insurers-succeed', summary: 'Underwriting profitability (<100%) and investment float earnings.' },
  { term: 'Adverse Selection, Exposure Units & Schedule Rating', cat: 'AINS 101 • Asgn 3', slug: 'ains-101-how-underwriting-works', summary: 'How underwriters prevent high-risk anti-selection and price exposure units.' },
  { term: 'FNOL, Case Reserves, IBNR & Reservation of Rights', cat: 'AINS 101 • Asgn 4', slug: 'ains-101-how-insurers-handle-claims', summary: 'Claims lifecycle, Staff/IA/Public Adjusters, ROR letters & Subrogation.' },
  { term: 'Independent vs. Captive Agents, Direct & Expirations', cat: 'AINS 101 • Asgn 5', slug: 'ains-101-how-insurers-reach-customers', summary: 'Distribution systems, MGAs, producer licensing & binding authority.' },
  { term: 'DICE Policy Anatomy, Modular vs. Self-Contained & Binders', cat: 'AINS 101 • Asgn 6', slug: 'ains-101-insurance-policy-anatomy', summary: 'Declarations, Definitions, Insuring Agreement, Conditions, Exclusions & Riders.' },
  { term: 'Personal Auto Policy (PAP) Vehicles, Split Limits & Permissive Use', cat: 'AINS 102 • Mod 1', slug: 'ains-102-personal-risk-and-auto-liability', summary: 'Covered household autos, livery exclusions, 100/300/100 & Primary vs. Excess.' },
  { term: 'PIP (No-Fault), MedPay, UM/UIM, Collision & Comprehensive', cat: 'AINS 102 • Mod 2', slug: 'ains-102-personal-auto-coverages-and-rating', summary: 'Parts B–D auto coverages, deer vs. guardrail, SR-22 & ZIP rating factors.' },
  { term: 'Homeowners ISO Forms (HO-2, HO-3, HO-4, HO-5, HO-6, HO-8)', cat: 'AINS 102 • Mod 3', slug: 'ains-102-homeowners-iso-forms', summary: 'Coverages A–F, Open vs. Named Perils, RCV vs. ACV & jewelry sublimits.' },
  { term: 'Personal Umbrella, Underlying Corridors, SIR & NFIP Flood', cat: 'AINS 102 • Mod 4', slug: 'ains-102-personal-umbrella-flood-specialty', summary: 'Excess liability, Water Backup, Earthquake, Boats & 30-day Flood wait.' },
  { term: 'CLUE Reports, ISO PPC 1–10 Fire Class & UBI Telematics', cat: 'AINS 102 • Mod 5', slug: 'ains-102-personal-underwriting-claims', summary: 'Address loss lookups, hydrant proximity, 2%–5% Wind ded & roof schedules.' },
  { term: 'Commercial Property (CP 00 10), CP 10 30 & 80% Coinsurance', cat: 'AINS 103 • Asgn 2', slug: 'ains-103-commercial-property', summary: 'Special Causes of Loss, Coinsurance penalty math, Ordinance/Law & BI/CBI.' },
  { term: 'CGL (CG 00 01), Occurrence vs. Claims-Made & CG 20 10', cat: 'AINS 103 • Asgn 3', slug: 'ains-103-commercial-liability-cgl', summary: 'Coverages A–C, Additional Insured, E&O Retroactive Date/Tail & Cyber MFA.' },
  { term: 'Business Auto Symbols (1–9), HNOA & MCS-90 DOT Filings', cat: 'AINS 103 • Asgn 4', slug: 'ains-103-other-commercial-policies', summary: 'Commercial fleet symbols, employee errand autos & FMCSA interstate rules.' },
  { term: "Workers' Comp Part 1 & 2, Monopolistic Stop-Gap & EMR", cat: 'AINS 103 • Asgn 4', slug: 'ains-103-other-commercial-policies', summary: 'Exclusive Remedy, OH/WA/WY/ND Stop-Gap & Experience Mod pricing.' },
  { term: 'Ocean Marine (General Average, ICC) & Inland Floaters', cat: 'AINS 103 • Asgn 4', slug: 'ains-103-other-commercial-policies', summary: 'Cargo Clauses A–C, Incoterms FOB/CIF, Aviation Smooth limits & tools.' },
  { term: 'Businessowners Policy (BOP BP 00 03) vs. CPP & Audits', cat: 'AINS 103 • Asgn 5', slug: 'ains-103-small-business-bop-cpp', summary: 'Bundled SMB property+liability, ISO class codes & year-end payroll audits.' },
  { term: 'InsurTech Core Systems (Policy, Billing & Claims Entities)', cat: 'AINS 103 • Asgn 6', slug: 'ains-103-evolving-commercial-roles', summary: 'Mapping AINS terms to software schemas, STP rules engines & IoT sensors.' },
  { term: 'Ethics 311: Good Faith, Backdating & AI Fairness', cat: 'Ethics 311', slug: 'ains-ethics-311-guide', summary: 'Mandatory Institutes ethics scenarios for UW, Claims, Producers & Devs.' }
];

function buildAinsHub() {
  const logoUrl = 'https://policyguideusa.com/assets/images/policyguide-logo.svg';
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Free AINS Certification Study Hub &amp; P&amp;C Terms (2026)</title>
  <meta name="description" content="Free Associate in Insurance (AINS) study portal: AINS 101, AINS 102, AINS 103, Ethics 311, P&amp;C diagrams &amp; 45 practice exam questions.">
  <link rel="canonical" href="https://policyguideusa.com/insurance-terms">
  <link rel="shortcut icon" type="image/x-icon" href="favicon.ico">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <meta name="google-site-verification" content="8K1eK9v8vRXnL_ZOdPvflRd18u8ICmdG-o7E-CMSFTg">

  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-K343SHL2MW"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-K343SHL2MW');
  </script>

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://policyguideusa.com/insurance-terms">
  <meta property="og:title" content="Free AINS Certification Study Hub &amp; P&amp;C Terms (2026)">
  <meta property="og:description" content="Complete free AINS 101, 102 &amp; 103 study guides, concept diagrams, policy wording comparisons &amp; 45 practice exam questions.">
  <meta property="og:image" content="${logoUrl}">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Free AINS Certification Study Hub | PolicyGuide USA">
  <meta name="twitter:description" content="Free AINS 101, AINS 102, AINS 103 &amp; Ethics 311 study portal for underwriters, claims staff, PAs, and InsurTech developers.">
  <meta name="twitter:image" content="${logoUrl}">

  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">

  <link rel="stylesheet" href="css/main.css?v=20260914d">
  <link rel="stylesheet" href="css/pc-academy.css?v=20261217b">
  <style>
    .nav-dropdown { position: relative; display: inline-flex; align-items: center; }
    .nav-dropdown-menu { display: none !important; position: absolute; top: calc(100% + 0.35rem); left: 50%; transform: translateX(-50%); background: #0F172A !important; min-width: 255px; padding: 0.5rem 0; border-radius: 12px; box-shadow: 0 20px 48px rgba(0,0,0,0.65); border: 1px solid rgba(255,255,255,0.15) !important; list-style: none !important; margin: 0; z-index: 9999; }
    .nav-dropdown:hover .nav-dropdown-menu, .nav-dropdown:focus-within .nav-dropdown-menu, .nav-dropdown.open .nav-dropdown-menu { display: block !important; }
    .nav-dropdown-menu li { list-style: none !important; margin: 0; padding: 0; }
    .nav-dropdown-menu li a { display: block !important; padding: 0.55rem 1.15rem; color: #F1F5F9 !important; font-size: 0.9rem; font-weight: 600; text-decoration: none !important; white-space: nowrap; }
    .nav-dropdown-menu li a:hover { background: #1E293B !important; color: #38BDF8 !important; }
    [data-theme="light"] .nav-dropdown-menu { background: #FFFFFF !important; border-color: rgba(226,232,240,0.95) !important; box-shadow: 0 16px 42px rgba(10,25,47,0.2) !important; }
    [data-theme="light"] .nav-dropdown-menu li a { color: #1E293B !important; }
    [data-theme="light"] .nav-dropdown-menu li a:hover { background: #F1F5F9 !important; color: #0284C7 !important; }
    @media (max-width: 768px) {
      .nav-dropdown { width: 100%; flex-direction: column; align-items: flex-start; }
      .nav-dropdown-toggle { width: 100%; justify-content: space-between; }
      .nav-dropdown-menu { position: static !important; transform: none !important; width: 100% !important; background: rgba(255,255,255,0.08) !important; box-shadow: none !important; border: none !important; margin-top: 0.35rem !important; }
    }
    .terms-badge-pill { display: inline-flex; align-items: center; gap: 0.4rem; background: rgba(5,150,105,0.1); border: 1px solid rgba(5,150,105,0.3); color: var(--color-primary); padding: 0.3rem 0.85rem; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.75rem; }
    .hero-stats-strip { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 1rem; }
    .stat-pill { background: var(--color-bg); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 0.6rem 1rem; display: flex; align-items: center; gap: 0.6rem; }
    .stat-pill-num { font-size: 1.25rem; font-weight: 800; color: var(--color-primary); font-family: var(--font-display); }
    .stat-pill-label { font-size: 0.78rem; color: var(--color-text-muted); line-height: 1.2; }
    .dir-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.85rem; margin-top: 1rem; }
    .dir-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; padding: 1rem; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: inherit; }
    .dir-card:hover { border-color: var(--color-primary); }
  </style>

  <!-- JSON-LD Breadcrumbs -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://policyguideusa.com/" },
      { "@type": "ListItem", "position": 2, "name": "Free AINS Certification Portal", "item": "https://policyguideusa.com/insurance-terms" }
    ]
  }
  </script>

  <!-- JSON-LD DefinedTermSet -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "name": "AINS Insurance Terminology & Certification Study Portal",
    "description": "Free AINS 101, AINS 102, AINS 103, and Ethics 311 study curriculum with P&C definitions, ISO forms, and interactive practice exams.",
    "hasDefinedTerm": [
      { "@type": "DefinedTerm", "name": "Principle of Indemnity", "description": "Restores the insured to pre-loss financial position without allowing profit." },
      { "@type": "DefinedTerm", "name": "Subrogation", "description": "Insurer right to recover claim payments from an at-fault third party." },
      { "@type": "DefinedTerm", "name": "Unearned Premium Reserve (UPR)", "description": "Portion of written premium held as liability for unexpired coverage days." },
      { "@type": "DefinedTerm", "name": "IBNR", "description": "Incurred But Not Reported actuarial loss reserves." },
      { "@type": "DefinedTerm", "name": "Combined Ratio", "description": "Loss Ratio plus Expense Ratio measuring underwriting profitability against 100%." }
    ]
  }
  </script>
</head>
<body>

  <header class="header">
    <div class="header-inner container">
      <a href="/" class="logo">
        <div class="logo-crest">
          <svg class="logo-crest-svg" viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="crestGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#00C48C"/>
                <stop offset="50%" stop-color="#00A86B"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>
              <linearGradient id="crestStroke" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6EE7B7"/>
                <stop offset="100%" stop-color="#38BDF8"/>
              </linearGradient>
            </defs>
            <path d="M24 3 C35 3 43 7 45 16 C45 30 32 41 24 45 C16 41 3 30 3 16 C5 7 13 3 24 3 Z" fill="url(#crestGrad)" stroke="url(#crestStroke)" stroke-width="2"/>
            <path d="M24 7 C32 7 38 10 40 17 C40 27 30 36 24 39 C18 36 8 27 8 17 C10 10 16 7 24 7 Z" fill="#0B132B" fill-opacity="0.45"/>
            <polygon points="24,10 25.5,14.5 30.2,14.5 26.4,17.2 27.9,21.7 24,19 20.1,21.7 21.6,17.2 17.8,14.5 22.5,14.5" fill="#FCD34D"/>
            <path d="M16 25 L21 30 L32 19" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="logo-text-group">
          <div class="logo-title-row">
            <span class="logo-brand-policy">POLICY</span><span class="logo-brand-guide">GUIDE</span>
            <span class="logo-badge-us">US</span>
          </div>
          <div class="logo-tagline">FREE AINS PREP &amp; P&amp;C INTELLIGENCE</div>
        </div>
      </a>

      <nav>
        <ul class="nav-links" id="nav-links">
          <li><a href="/" class="nav-link">Home</a></li>
          <li class="nav-dropdown">
            <a href="/insurance-terms" class="nav-link active nav-dropdown-toggle">AINS Study <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li class="nav-dropdown-header">Certification Tracks</li>
              <li><a href="/insurance-terms">🎓 Free AINS Study Portal</a></li>
              <li><a href="/ains-101">📘 AINS 101: Increasing Insurance IQ</a></li>
              <li><a href="/ains-102">🏡 AINS 102: Personal Insurance</a></li>
              <li><a href="/ains-103">🏭 AINS 103: Commercial Insurance</a></li>
              <li><a href="/ains-ethics-311-guide">🧭 Ethics 311: Ethical Decisions</a></li>
              <li class="nav-dropdown-divider"></li>
              <li class="nav-dropdown-header">Practice Exams (45 Qs)</li>
              <li><a href="/ains-101-practice-quiz">📝 AINS 101 Practice Exam (15 Qs)</a></li>
              <li><a href="/ains-102-practice-quiz">📝 AINS 102 Practice Exam (15 Qs)</a></li>
              <li><a href="/ains-103-practice-quiz">📝 AINS 103 Practice Exam (15 Qs)</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/underwriting-glossary-iso-forms" class="nav-link nav-dropdown-toggle">P&amp;C Reference <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li class="nav-dropdown-header">Underwriting &amp; Data Hubs</li>
              <li><a href="/underwriting-glossary-iso-forms">📑 ISO Forms &amp; COPE Guide</a></li>
              <li><a href="/commercial-insurance-class-codes">🏢 CGL Class Codes Directory</a></li>
              <li><a href="/carrier-solvency-naic-ratings">📊 Carrier Solvency &amp; NAIC Matrix</a></li>
              <li><a href="/insurance-terms#terms-directory">📖 Complete AINS &amp; P&amp;C Glossary</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/calculators" class="nav-link nav-dropdown-toggle">Calculators <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li><a href="/calculator-auto">🚗 Auto Insurance Calculator</a></li>
              <li><a href="/calculator-home">🏡 Home Insurance Calculator</a></li>
              <li><a href="/calculator-business">💼 Business Insurance (BOP/CGL)</a></li>
              <li><a href="/calculator-deductible">📈 Deductible Break-Even Simulator</a></li>
              <li><a href="/calculator-underinsured">⚖️ "Am I Underinsured?" Advisor</a></li>
              <li><a href="/calculators">Explore All 15 Calculators &rarr;</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/state-guide" class="nav-link nav-dropdown-toggle">Rates &amp; Carriers <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li><a href="/state-guide">🗺️ 50-State Minimums &amp; Rates</a></li>
              <li><a href="/city-guide">🏙️ 15 US Metro City Rates</a></li>
              <li><a href="/carrier-comparison">🏛️ Top US Carriers Compared</a></li>
              <li><a href="/calculator-vehicle-rate">🚘 Vehicle Model Rate Index</a></li>
            </ul>
          </li>
          <li><a href="/blog" class="nav-link">Guides</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme"><span id="theme-icon">🌙</span></button>
        <a href="/ains-101" class="btn btn-primary btn-sm" style="white-space: nowrap;">Start AINS 101 &rarr;</a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">☰</button>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="academy-shell">
      ${renderSidebarHtml('insurance-terms')}

      <div class="academy-main">
        <!-- Clean Static Hero -->
        <section class="curriculum-hero" style="margin-bottom: 2rem;">
          <div>
            <div class="terms-badge-pill">
              <span>🎓</span> Free AINS Designation Study Portal
            </div>
            <h1 style="font-size: clamp(1.65rem, 2.7vw, 2.3rem); font-weight: 800; line-height: 1.2; margin-bottom: 0.75rem;">
              Associate in Insurance (AINS) Free Study Guides &amp; P&amp;C Terms
            </h1>
            <p style="font-size: 0.96rem; color: var(--color-text-muted); line-height: 1.65; margin-bottom: 1.15rem;">
              Prepare free of cost for the Associate in Insurance (AINS) certification—structured cleanly across <strong>AINS 101</strong> (Core), <strong>AINS 102</strong> (Personal Lines), <strong>AINS 103</strong> (Commercial Lines), and <strong>Ethics 311</strong> for Underwriters, Claims Staff, PAs/Producers, and Insurance Software Developers.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
              <a href="/ains-101" class="btn btn-primary btn-sm">Start AINS 101 Core &rarr;</a>
              <a href="/ains-101-practice-quiz" class="btn btn-outline btn-sm">Take Practice Quiz</a>
            </div>
            <div class="hero-stats-strip">
              <div class="stat-pill"><div class="stat-pill-num">24</div><div class="stat-pill-label">AINS Modules<br>&amp; Quizzes</div></div>
              <div class="stat-pill"><div class="stat-pill-num">45</div><div class="stat-pill-label">Practice Exam<br>Questions</div></div>
              <div class="stat-pill"><div class="stat-pill-num">50 Qs</div><div class="stat-pill-label">Official Exam<br>65 Min Format</div></div>
              <div class="stat-pill"><div class="stat-pill-num">Free</div><div class="stat-pill-label">Open Access<br>Study Track</div></div>
            </div>
          </div>

          <div class="hero-summary-card">
            <span class="badge badge-primary" style="margin-bottom:0.55rem;">Official Institutes Blueprint</span>
            <h2 style="font-size:1.08rem; font-weight:800; margin:0 0 0.55rem;">How to Earn Your AINS</h2>
            <ul style="padding-left:1.15rem; font-size:0.86rem; color:var(--color-text-muted); line-height:1.65; margin:0;">
              <li><strong>Step 1:</strong> Pass <strong>AINS 101</strong> (Required Core)</li>
              <li><strong>Step 2:</strong> Pass <strong>AINS 102</strong> (Personal) or <strong>AINS 103</strong> (Commercial)</li>
              <li><strong>Step 3:</strong> Complete 1 Elective Course</li>
              <li><strong>Step 4:</strong> Finish the free <strong>Ethics 311</strong> module</li>
            </ul>
          </div>
        </section>

        <!-- 4 Steps to Earn AINS -->
        <section class="academy-path-banner" style="margin-bottom: 2rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <div>
              <span class="badge badge-primary" style="margin-bottom:0.35rem;">AINS Exam Roadmap</span>
              <h2 style="font-size:1.3rem; font-weight:800; margin:0;">4 Steps to Complete the AINS Curriculum</h2>
            </div>
            <span style="font-size:0.83rem; color:var(--color-text-muted);">50 objective MCQs &bull; 65 minutes per course exam</span>
          </div>
          <div class="learning-steps-grid">
            <div class="learning-step-card">
              <div class="step-num-badge">1</div>
              <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">AINS 101 (Required Core)</h3>
              <p style="font-size:0.84rem; color:var(--color-text-muted); margin-bottom:0.55rem;">6 Assignments: Risk pooling, Combined Ratio, Underwriting, Claims FNOL, Distribution &amp; DICE Policy Anatomy.</p>
              <a href="/ains-101" style="font-size:0.82rem; font-weight:700; color:var(--color-primary);">Open AINS 101 &rarr;</a>
            </div>
            <div class="learning-step-card">
              <div class="step-num-badge">2</div>
              <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">AINS 102 (Personal Lines)</h3>
              <p style="font-size:0.84rem; color:var(--color-text-muted); margin-bottom:0.55rem;">Personal Auto (PAP Parts A–D), Homeowners HO-2 to HO-8, Personal Umbrella, Flood, PPC 1–10 &amp; Telematics.</p>
              <a href="/ains-102" style="font-size:0.82rem; font-weight:700; color:var(--color-primary);">Open AINS 102 &rarr;</a>
            </div>
            <div class="learning-step-card">
              <div class="step-num-badge">3</div>
              <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">AINS 103 (Commercial Lines)</h3>
              <p style="font-size:0.84rem; color:var(--color-text-muted); margin-bottom:0.55rem;">Commercial Property/BI, CGL, E&amp;O, Business Auto, Workers' Comp, BOP/CPP &amp; InsurTech Dev schemas.</p>
              <a href="/ains-103" style="font-size:0.82rem; font-weight:700; color:var(--color-primary);">Open AINS 103 &rarr;</a>
            </div>
            <div class="learning-step-card">
              <div class="step-num-badge">4</div>
              <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">Ethics 311 + Practice Quizzes</h3>
              <p style="font-size:0.84rem; color:var(--color-text-muted); margin-bottom:0.55rem;">Complete the free Ethics 311 module and test yourself on 45 scenario questions across all 3 courses.</p>
              <a href="/ains-ethics-311-guide" style="font-size:0.82rem; font-weight:700; color:var(--color-primary);">Open Ethics 311 &rarr;</a>
            </div>
          </div>
        </section>

        <!-- Role-Based Study Value -->
        <section style="margin-bottom: 2rem;">
          <h2 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 0.35rem;">Who Uses This AINS Portal?</h2>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.85rem;">Every AINS lesson translates exam vocabulary directly to real insurance jobs.</p>
          <div class="role-grid" style="margin-top:0;">
            <div class="role-card"><div class="role-title">🔎 Underwriters</div><p style="font-size:0.84rem; color:var(--color-text-muted); margin:0; line-height:1.5;">Master COPE, ISO PPC 1–10, Construction Classes 1–6, EMR modifiers &amp; adverse selection guards.</p></div>
            <div class="role-card role-claims"><div class="role-title">🛠️ Claims Adjusters</div><p style="font-size:0.84rem; color:var(--color-text-muted); margin:0; line-height:1.5;">Practice FNOL verification, ROR letters, Case Reserves vs. IBNR, ACV/RCV &amp; Subrogation.</p></div>
            <div class="role-card role-prod"><div class="role-title">🤝 Producers &amp; PAs</div><p style="font-size:0.84rem; color:var(--color-text-muted); margin:0; line-height:1.5;">Spot coverage gaps cleanly: HNOA, CG 20 10/20 37, Umbrella corridors, Flood &amp; Sublimits.</p></div>
            <div class="role-card role-dev"><div class="role-title">💻 Software Devs &amp; BAs</div><p style="font-size:0.84rem; color:var(--color-text-muted); margin:0; line-height:1.5;">Learn the exact Policy, Billing (UPR/Audits), and Claims data models powering modern core systems.</p></div>
          </div>
        </section>

        <!-- Official Institutes Portal & Live 2026 Pricing Links -->
        <section class="card" style="margin-bottom: 2rem; padding: 1.5rem; border: 1px solid var(--color-border);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
            <div>
              <span class="badge badge-primary" style="margin-bottom:0.35rem;">Official Registration &amp; Pricing Verification</span>
              <h2 style="font-size: 1.3rem; font-weight: 800; margin: 0 0 0.25rem;">Official Institutes AINS Portal &amp; 2026 Pricing</h2>
              <p style="font-size: 0.88rem; color: var(--color-text-muted); margin: 0;">Study everything here for free, then click any official portal link below to verify live 2026 package prices, testing windows, and exam registration fees.</p>
            </div>
            <a href="https://web.theinstitutes.org/designations/associate-insurance" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Official AINS Hub &nearr;</a>
          </div>
          <div class="data-table-wrapper" style="margin: 0 0 0.85rem;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Course / Exam Step</th>
                  <th>Official 2026 Price &amp; Format</th>
                  <th>Direct Official Portal Link</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>AINS 101</strong> (Core)</td>
                  <td>$359 Online Learning Package (Item <code>101OA</code>); exam bought separately</td>
                  <td><a href="https://web.theinstitutes.org/course/associate-insurance/increasing-your-insurance-iq" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">AINS 101 Official Page &nearr;</a></td>
                </tr>
                <tr>
                  <td><strong>AINS 102</strong> (Personal)</td>
                  <td>$359 Online Learning Package (Item <code>102OA</code>); exam bought separately</td>
                  <td><a href="https://web.theinstitutes.org/course/associate-insurance/understanding-personal-insurance" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">AINS 102 Official Page &nearr;</a></td>
                </tr>
                <tr>
                  <td><strong>AINS 103</strong> (Commercial)</td>
                  <td>$359 Online Learning Package (Item <code>103OA</code>); exam bought separately</td>
                  <td><a href="https://web.theinstitutes.org/course/associate-insurance/exploring-commercial-insurance" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">AINS 103 Official Page &nearr;</a></td>
                </tr>
                <tr>
                  <td><strong>Ethics 311</strong> (Mandatory)</td>
                  <td><strong>$0.00 (Free)</strong> — Self-paced online module + built-in exam</td>
                  <td><a href="https://web.theinstitutes.org/ethical-decision-making-risk-and-insurance" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">Ethics 311 Free Enrollment &nearr;</a></td>
                </tr>
                <tr>
                  <td><strong>Exam Registration &amp; Windows</strong></td>
                  <td>4 quarterly windows; <strong>$80 off</strong> early registration before window opens</td>
                  <td>
                    <a href="https://theinstitutes.freshdesk.com/support/solutions/articles/158000437646-understanding-course-exam-pricing" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">Course &amp; Exam Pricing &nearr;</a> &bull;
                    <a href="https://theinstitutes.freshdesk.com/support/solutions/articles/158000437670-understanding-exam-testing-windows" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:700;">Testing Windows &nearr;</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.85rem; justify-content:space-between; font-size:0.82rem; color:var(--color-text-muted);">
            <span>Course materials &amp; exam seats are purchased separately in The Institutes dashboard (<strong>My Courses &amp; Exams &rarr; Buy Exam</strong>).</span>
            <div style="display:flex; gap:0.85rem; font-weight:700;">
              <a href="https://web.theinstitutes.org/sites/default/files/2026-02/2026-pricelist-020326.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);">2026 Official Price List PDF &nearr;</a>
              <a href="https://web.theinstitutes.org/faq" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);">Institutes FAQs &nearr;</a>
            </div>
          </div>
        </section>

        <!-- 4 Course Track Cards (Clean Static Cards, Zero Heavy Images) -->
        <h2 style="font-size: 1.45rem; font-weight: 800; margin-bottom: 0.35rem;">Complete AINS Curriculum Tracks</h2>
        <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">Select any assignment, module, or interactive practice exam below.</p>

        <div class="pillar-grid" style="margin-top:0;">
          <!-- AINS 101 -->
          <div class="pillar-card">
            <div>
              <span class="badge badge-primary" style="margin-bottom:0.45rem;">Required Core &bull; 6 Assignments</span>
              <h3 style="font-size:1.18rem; font-weight:800; margin-bottom:0.4rem;">AINS 101: Increasing Your Insurance IQ</h3>
              <div class="sub-link-pills">
                <a href="/ains-101-why-we-have-insurance" class="sub-link-pill"><span>1. Why We Have Insurance?</span><span>&rarr;</span></a>
                <a href="/ains-101-how-insurers-succeed" class="sub-link-pill"><span>2. Financials, UPR &amp; Combined Ratio</span><span>&rarr;</span></a>
                <a href="/ains-101-how-underwriting-works" class="sub-link-pill"><span>3. How Underwriting Works</span><span>&rarr;</span></a>
                <a href="/ains-101-how-insurers-handle-claims" class="sub-link-pill"><span>4. Claims, FNOL &amp; IBNR</span><span>&rarr;</span></a>
                <a href="/ains-101-how-insurers-reach-customers" class="sub-link-pill"><span>5. Distribution &amp; Agents</span><span>&rarr;</span></a>
                <a href="/ains-101-insurance-policy-anatomy" class="sub-link-pill"><span>6. Policy Anatomy (DICE)</span><span>&rarr;</span></a>
              </div>
            </div>
            <a href="/ains-101-practice-quiz" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Take AINS 101 Practice Quiz &rarr;</a>
          </div>

          <!-- AINS 102 -->
          <div class="pillar-card" style="border-top-color: #0284C7;">
            <div>
              <span class="badge badge-motor" style="margin-bottom:0.45rem;">Personal Lines &bull; 5 Modules</span>
              <h3 style="font-size:1.18rem; font-weight:800; margin-bottom:0.4rem;">AINS 102: Understanding Personal Insurance</h3>
              <div class="sub-link-pills">
                <a href="/ains-102-personal-risk-and-auto-liability" class="sub-link-pill"><span>1. Personal Risk &amp; PAP Part A</span><span>&rarr;</span></a>
                <a href="/ains-102-personal-auto-coverages-and-rating" class="sub-link-pill"><span>2. PAP Parts B–D &amp; ZIP Rating</span><span>&rarr;</span></a>
                <a href="/ains-102-homeowners-iso-forms" class="sub-link-pill"><span>3. Homeowners Forms (HO-2 to HO-8)</span><span>&rarr;</span></a>
                <a href="/ains-102-personal-umbrella-flood-specialty" class="sub-link-pill"><span>4. Umbrella, Flood, Quake &amp; RV</span><span>&rarr;</span></a>
                <a href="/ains-102-personal-underwriting-claims" class="sub-link-pill"><span>5. CLUE, PPC 1–10 &amp; Telematics</span><span>&rarr;</span></a>
              </div>
            </div>
            <a href="/ains-102-practice-quiz" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Take AINS 102 Practice Quiz &rarr;</a>
          </div>

          <!-- AINS 103 -->
          <div class="pillar-card" style="border-top-color: #7C3AED;">
            <div>
              <span class="badge badge-liability" style="margin-bottom:0.45rem;">Commercial Lines &bull; 6 Assignments</span>
              <h3 style="font-size:1.18rem; font-weight:800; margin-bottom:0.4rem;">AINS 103: Exploring Commercial Insurance</h3>
              <div class="sub-link-pills">
                <a href="/ains-103-commercial-risk-landscape" class="sub-link-pill"><span>1. Business Risk Exposures</span><span>&rarr;</span></a>
                <a href="/ains-103-commercial-property" class="sub-link-pill"><span>2. Commercial Property, 80% &amp; BI</span><span>&rarr;</span></a>
                <a href="/ains-103-commercial-liability-cgl" class="sub-link-pill"><span>3. CGL, Product, E&amp;O &amp; Cyber</span><span>&rarr;</span></a>
                <a href="/ains-103-other-commercial-policies" class="sub-link-pill"><span>4. Business Auto, WC &amp; Marine</span><span>&rarr;</span></a>
                <a href="/ains-103-small-business-bop-cpp" class="sub-link-pill"><span>5. Small Business BOP &amp; CPP</span><span>&rarr;</span></a>
                <a href="/ains-103-evolving-commercial-roles" class="sub-link-pill"><span>6. InsurTech &amp; Dev / BA Schema</span><span>&rarr;</span></a>
              </div>
            </div>
            <a href="/ains-103-practice-quiz" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Take AINS 103 Practice Quiz &rarr;</a>
          </div>

          <!-- Ethics & Institutional Companion References -->
          <div class="pillar-card" style="border-top-color: #D97706;">
            <div>
              <span class="badge badge-specialty" style="margin-bottom:0.45rem;">Ethics &amp; Deep References</span>
              <h3 style="font-size:1.18rem; font-weight:800; margin-bottom:0.4rem;">Ethics 311 &amp; Underwriting Matrices</h3>
              <div class="sub-link-pills">
                <a href="/ains-ethics-311-guide" class="sub-link-pill"><span>Ethics 311: Ethical Dilemmas Guide</span><span>&rarr;</span></a>
                <a href="/underwriting-glossary-iso-forms" class="sub-link-pill"><span>ISO Policy Forms &amp; COPE Guide</span><span>&rarr;</span></a>
                <a href="/carrier-solvency-naic-ratings" class="sub-link-pill"><span>NAIC Complaint &amp; Solvency Matrix</span><span>&rarr;</span></a>
                <a href="/commercial-insurance-class-codes" class="sub-link-pill"><span>Commercial GL Class Codes</span><span>&rarr;</span></a>
              </div>
            </div>
            <a href="/ains-ethics-311-guide" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Open Ethics 311 Guide &rarr;</a>
          </div>
        </div>

        <!-- Quick AINS Term Finder -->
        <section style="margin: 2.25rem 0;">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
            <div>
              <h2 style="font-size:1.35rem; font-weight:800; margin:0;">Quick AINS Term &amp; Concept Finder</h2>
              <p style="font-size:0.88rem; color:var(--color-text-muted); margin:0.2rem 0 0;">Search any insurance term to jump straight to its exact AINS study module.</p>
            </div>
            <input type="text" id="hub-term-search" class="sidebar-search-input" style="max-width:300px;" placeholder="Search AINS terms (e.g. IBNR, DICE, HO-5, EMR)..." aria-label="Search AINS term directory">
          </div>
          <div class="dir-grid" id="hub-term-dir">
            ${AINS_TERM_DIRECTORY.map(d => `
            <a href="/${d.slug}" class="dir-card" data-q="${(d.term + ' ' + d.cat + ' ' + d.summary).toLowerCase()}">
              <div>
                <span class="badge badge-primary" style="font-size:0.7rem; margin-bottom:0.4rem;">${d.cat}</span>
                <div style="font-weight:800; font-size:0.94rem; margin-bottom:0.25rem; color:var(--color-text-main);">${d.term}</div>
                <p style="font-size:0.82rem; color:var(--color-text-muted); margin:0 0 0.6rem; line-height:1.45;">${d.summary}</p>
              </div>
              <span style="font-size:0.8rem; font-weight:700; color:var(--color-primary);">Open AINS Module &rarr;</span>
            </a>`).join('')}
          </div>
        </section>

        <nav class="lesson-pagination" aria-label="Start AINS track">
          <div></div>
          <a href="/ains-101" class="lesson-nav-card next">
            <span class="lesson-nav-dir">Begin Certification Path &rarr;</span>
            <span class="lesson-nav-title">AINS 101: Increasing Your Insurance IQ</span>
          </a>
        </nav>
      </div>
    </div>
  </main>

  <div class="modal" id="quote-modal" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal-content">
      <div class="modal-header">
        <h4 style="margin: 0; font-size: 1.25rem;">Compare Independent Insurance Rates</h4>
        <button class="modal-close" id="quote-modal-close" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body">
        <p style="color: var(--color-text-muted); font-size: 0.92rem; margin-bottom: 1.25rem;">
          Select your insurance line to model coverages and benchmark premiums.
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
          <a href="/calculator-auto" class="btn btn-outline btn-block">🚗 Auto Insurance</a>
          <a href="/calculator-home" class="btn btn-outline btn-block">🏡 Home Insurance</a>
          <a href="/calculator-business" class="btn btn-outline btn-block">💼 Business / CGL</a>
          <a href="/calculator-deductible" class="btn btn-outline btn-block">📈 Deductibles</a>
        </div>
      </div>
    </div>
  </div>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h5>Free AINS Study Portal</h5>
          <ul class="footer-links">
            <li><a href="/ains-101">AINS 101: Increasing Insurance IQ</a></li>
            <li><a href="/ains-102">AINS 102: Understanding Personal</a></li>
            <li><a href="/ains-103">AINS 103: Exploring Commercial</a></li>
            <li><a href="/ains-ethics-311-guide">Ethics 311 Study Guide</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Practice &amp; Tools</h5>
          <ul class="footer-links">
            <li><a href="/ains-101-practice-quiz">AINS 101 Practice Quiz</a></li>
            <li><a href="/ains-102-practice-quiz">AINS 102 Practice Quiz</a></li>
            <li><a href="/ains-103-practice-quiz">AINS 103 Practice Quiz</a></li>
            <li><a href="/underwriting-glossary-iso-forms">ISO Forms &amp; COPE</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company &amp; Legal</h5>
          <ul class="footer-links">
            <li><a href="/about">About Us</a></li>
            <li><a href="/editorial-standards">Editorial Standards</a></li>
            <li><a href="/disclaimer">Legal Disclaimer</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div class="disclaimer-box">
        <strong>Independent Educational Resource:</strong> PolicyGuide USA is an independent insurance education publisher and is not affiliated with or endorsed by The Institutes. Free AINS study outlines and quizzes are provided solely for educational reference.
      </div>
      <div class="footer-bottom">
        <div>&copy; 2026 PolicyGuide USA. America's Independent Insurance Authority.</div>
        <div><a href="/about">About</a> | <a href="/editorial-standards">Methodology</a> | <a href="/disclaimer">Disclaimer</a> | <a href="/privacy">Privacy</a></div>
      </div>
    </div>
  </footer>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');
      const html = document.documentElement;
      const savedTheme = localStorage.getItem('policyguide_theme') || 'light';
      html.setAttribute('data-theme', savedTheme);
      if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
      if (themeToggle) {
        themeToggle.addEventListener('click', () => {
          const current = html.getAttribute('data-theme') || 'light';
          const next = current === 'dark' ? 'light' : 'dark';
          html.setAttribute('data-theme', next);
          localStorage.setItem('policyguide_theme', next);
          if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
        });
      }
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const navLinks = document.getElementById('nav-links');
      if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
          navLinks.classList.toggle('nav-open');
          mobileBtn.textContent = navLinks.classList.contains('nav-open') ? '✕' : '☰';
        });
      }
      document.querySelectorAll('.nav-dropdown').forEach(dd => {
        const tg = dd.querySelector('.nav-dropdown-toggle');
        if (tg) tg.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) { e.preventDefault(); dd.classList.toggle('open'); }
        });
      });
      const modal = document.getElementById('quote-modal');
      const modalClose = document.getElementById('quote-modal-close');
      document.querySelectorAll('.open-quote-modal').forEach(btn => {
        btn.addEventListener('click', () => { if (modal) { modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); } });
      });
      if (modalClose) modalClose.addEventListener('click', () => { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); });
      if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); } });

      const termSearch = document.getElementById('hub-term-search');
      if (termSearch) {
        termSearch.addEventListener('input', () => {
          const q = termSearch.value.trim().toLowerCase();
          document.querySelectorAll('#hub-term-dir .dir-card').forEach(card => {
            card.style.display = (!q || (card.dataset.q || '').includes(q)) ? 'flex' : 'none';
          });
        });
      }
      ${SIDEBAR_SCRIPT}
    });
  </script>
</body>
</html>`;

  fs.writeFileSync(path.join(ROOT, 'insurance-terms.html'), html, 'utf8');
  console.log('Rebuilt insurance-terms.html as simple flat Light-Mode AINS Portal.');
}

buildAinsHub();
