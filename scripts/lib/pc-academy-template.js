/**
 * Shared HTML template renderer for PolicyGuide USA 3D P&C Learning Academy pages.
 * Keeps chrome, header nav, footer, dark/light theme, and JSON-LD identical to main pages.
 */

function escapeHtml(str) {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderWordingCards(items) {
  if (!items || !items.length) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">Policy Wording vs. Plain-English Translation</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">Insurance contracts use strict legal wording. Compare what the ISO/policy contract says against what it means in a real claim.</p>
    <div class="wording-translate-grid">
      ${items.map(w => `
      <div class="wording-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <h3 style="font-size: 1.05rem; font-weight: 800; margin: 0;">${w.term}</h3>
          <span class="badge badge-primary">${w.tag || 'Policy Clause'}</span>
        </div>
        <div class="wording-quote"><strong>Contract Wording:</strong> "${w.wording}"</div>
        <div class="wording-plain"><strong>Plain English:</strong> ${w.plain}</div>
      </div>`).join('')}
    </div>
  </section>`;
}

function renderTableSection(tableSec) {
  if (!tableSec) return '';
  return `
  <section style="margin-bottom: 2.25rem;"${tableSec.id ? ` id="${tableSec.id}"` : ''}>
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">${tableSec.title}</h2>
    ${tableSec.intro ? `<p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 0.85rem;">${tableSec.intro}</p>` : ''}
    <div class="data-table-wrapper">
      <table class="data-table">
        <thead>
          <tr>${tableSec.headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tableSec.rows.map(row => `<tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>`;
}

function renderFactorGrid(factorSec) {
  if (!factorSec) return '';
  return `
  <section style="margin-bottom: 2.25rem;" id="${factorSec.id || 'rating-factors'}">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">${factorSec.title}</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">${factorSec.intro}</p>
    <div class="factor-grid">
      ${factorSec.factors.map(f => {
        const cls = f.impact === 'High' ? 'impact-high' : (f.impact === 'Low' ? 'impact-low' : 'impact-med');
        return `
      <div class="factor-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="font-size: 1.02rem; font-weight: 800; margin: 0;">${f.name}</h3>
          <span class="badge ${f.impact === 'High' ? 'badge-warning' : 'badge-primary'}">${f.impact} Impact</span>
        </div>
        <div class="impact-meter"><div class="impact-fill ${cls}"></div></div>
        <p style="font-size: 0.87rem; color: var(--color-text-muted); line-height: 1.55; margin-bottom: 0.5rem;">${f.detail}</p>
        ${f.locationNote ? `<div style="font-size: 0.81rem; color: var(--color-accent); font-weight: 600;">Location / State Rule: ${f.locationNote}</div>` : ''}
      </div>`;
      }).join('')}
    </div>
  </section>`;
}

function renderSubCards(subSec) {
  if (!subSec) return '';
  return `
  <section style="margin-bottom: 2.5rem;">
    <h2 style="font-size: 1.45rem; font-weight: 800; margin-bottom: 0.35rem;">${subSec.title}</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1.15rem;">${subSec.intro}</p>
    <div class="pillar-3d-grid" style="margin-top: 0;">
      ${subSec.cards.map(c => `
      <div class="pillar-3d-card">
        <div>
          <div class="pillar-3d-icon">${c.icon}</div>
          <span class="badge badge-primary" style="margin-bottom:0.45rem;">${c.badge}</span>
          <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 0.45rem;">${c.title}</h3>
          <p style="font-size: 0.87rem; color: var(--color-text-muted); line-height: 1.55; margin-bottom: 1rem;">${c.summary}</p>
        </div>
        <a href="/${c.slug}" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Open ${c.cta} &rarr;</a>
      </div>`).join('')}
    </div>
  </section>`;
}

function renderAcademyPage(page) {
  const canonical = `https://policyguideusa.com/${page.slug}`;
  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: page.h1,
        description: page.metaDesc,
        datePublished: '2026-12-16T08:00:00+00:00',
        dateModified: '2026-12-16T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA P&C Education Desk' },
        publisher: {
          '@type': 'Organization',
          name: 'PolicyGuide USA',
          logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' }
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: page.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.label,
          item: b.slug ? `https://policyguideusa.com/${b.slug}` : 'https://policyguideusa.com/'
        }))
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: page.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.metaDesc)}">
  <link rel="canonical" href="${canonical}">
  <link rel="shortcut icon" type="image/x-icon" href="favicon.ico">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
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
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.metaDesc)}">
  <meta property="og:site_name" content="PolicyGuide USA">
  <meta property="og:image" content="https://policyguideusa.com/assets/images/policyguide-logo.svg">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.metaDesc)}">

  <!-- Structured Data JSON-LD -->
  <script type="application/ld+json">
${JSON.stringify(schemaObj, null, 2)}
  </script>

  <link rel="stylesheet" href="css/main.css?v=20260914d">
  <link rel="stylesheet" href="css/pc-academy.css?v=20261216a">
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
  </style>
</head>
<body>

  <!-- Header -->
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
          <div class="logo-tagline">AMERICA'S INDEPENDENT INSURANCE AUTHORITY</div>
        </div>
      </a>

      <nav>
        <ul class="nav-links" id="nav-links">
          <li><a href="/" class="nav-link">Home</a></li>
          <li class="nav-dropdown">
            <a href="/calculators" class="nav-link nav-dropdown-toggle">Calculators <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li><a href="/calculator-auto">🚗 Auto Insurance Calculator</a></li>
              <li><a href="/calculator-home">🏡 Home Insurance Calculator</a></li>
              <li><a href="/calculator-business">💼 Business Insurance (BOP/CGL)</a></li>
              <li><a href="/calculator-deductible">📈 Deductible Break-Even Simulator</a></li>
              <li><a href="/calculator-underinsured">⚖️ "Am I Underinsured?" Advisor</a></li>
              <li><a href="/calculator-compliance-audit">📋 State Compliance Audit</a></li>
              <li><a href="/calculators">Explore All 15 Calculators &rarr;</a></li>
            </ul>
          </li>
          <li><a href="/state-guide" class="nav-link">State Rates</a></li>
          <li><a href="/city-guide" class="nav-link">City Rates</a></li>
          <li><a href="/carrier-comparison" class="nav-link">Carriers</a></li>
          <li><a href="/insurance-terms" class="nav-link active">Insurance Terms</a></li>
          <li><a href="/blog" class="nav-link">Guides</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme"><span id="theme-icon">☀️</span></button>
        <button class="btn btn-primary btn-sm open-quote-modal">Compare Quotes</button>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">☰</button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Breadcrumbs -->
    <nav class="academy-breadcrumb" aria-label="Breadcrumb">
      ${page.breadcrumbs.map((b, i) => i === page.breadcrumbs.length - 1
        ? `<span>${b.label}</span>`
        : `<a href="/${b.slug}">${b.label}</a> <span>&rsaquo;</span>`
      ).join(' ')}
    </nav>

    <!-- 3D Curriculum Hero -->
    <section class="curriculum-hero">
      <div>
        <span class="badge badge-primary" style="margin-bottom:0.65rem;">${page.eyebrow}</span>
        <h1 style="font-size: clamp(1.75rem, 3vw, 2.45rem); font-weight: 800; line-height: 1.2; margin-bottom: 0.75rem;">
          ${page.h1}
        </h1>
        <p style="font-size: 1rem; color: var(--color-text-muted); line-height: 1.65; margin-bottom: 1.25rem;">
          ${page.heroLead}
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
          <a href="/insurance-terms" class="btn btn-outline btn-sm">&larr; Back to P&amp;C 3D Hub</a>
          ${page.primaryToolHref ? `<a href="${page.primaryToolHref}" class="btn btn-primary btn-sm">${page.primaryToolLabel} &rarr;</a>` : ''}
        </div>
      </div>

      <div class="hero-3d-visual">
        <div class="hero-3d-scene">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
            <span style="font-size:2rem;">${page.sceneIcon}</span>
            <span class="badge badge-primary">${page.sceneTag}</span>
          </div>
          <div style="font-weight:800; font-size:1.02rem; margin-bottom:0.5rem;">${page.sceneTitle}</div>
          <ul style="padding-left:1.1rem; font-size:0.84rem; color:var(--color-text-muted); line-height:1.6; margin:0;">
            ${page.scenePoints.map(pt => `<li>${pt}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <!-- Sibling / Track Switcher -->
    ${page.switcherLinks && page.switcherLinks.length ? `
    <div class="lob-switcher" aria-label="Topic Navigator">
      ${page.switcherLinks.map(s => `<a href="/${s.slug}" class="lob-switch-btn${s.slug === page.slug ? ' active' : ''}">${s.label}</a>`).join('')}
    </div>` : ''}

    <!-- Sub-Line Navigation Cards (for Pillar Overview Pages) -->
    ${renderSubCards(page.subSection)}

    <!-- Core Overview / Concept Blocks -->
    ${page.conceptHtml || ''}

    <!-- Tables (Vehicles / Coverages / Symbols / Forms / Filings) -->
    ${(page.tables || []).map(renderTableSection).join('')}

    <!-- Policy Wording vs Plain English -->
    ${renderWordingCards(page.wordings)}

    <!-- Rating Factors & Location Dependencies -->
    ${renderFactorGrid(page.ratingFactors)}

    <!-- Worked Claim / Math Scenario -->
    ${page.scenario ? `
    <section class="card" style="padding: 1.75rem; margin-bottom: 2.25rem; border-left: 4px solid var(--color-primary);">
      <h2 style="font-size: 1.3rem; font-weight: 800; color: var(--color-primary); margin-top: 0; margin-bottom: 0.65rem;">
        ${page.scenario.title}
      </h2>
      <p style="font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.65; margin-bottom: 0.75rem;">${page.scenario.setup}</p>
      <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px; padding: 1rem; font-size: 0.92rem; line-height: 1.6;">
        <strong>Claim Resolution &amp; Underwriting Takeaway:</strong> ${page.scenario.outcome}
      </div>
    </section>` : ''}

    <!-- FAQ Section -->
    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 1rem;">Frequently Asked Questions</h2>
      <div style="display:grid; gap:0.85rem;">
        ${page.faqs.map(f => `
        <div class="card" style="padding: 1.25rem;">
          <h3 style="font-size: 1.05rem; font-weight: 800; margin: 0 0 0.45rem;">${f.q}</h3>
          <p style="font-size: 0.91rem; color: var(--color-text-muted); margin: 0; line-height: 1.6;">${f.a}</p>
        </div>`).join('')}
      </div>
    </section>

    <!-- Cross-Links CTA -->
    <section class="card" style="padding: 2rem; text-align: center; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.35rem; font-weight: 800; margin-top: 0; margin-bottom: 0.5rem;">Continue Your P&amp;C Learning Track</h2>
      <p style="color: var(--color-text-muted); max-width: 660px; margin: 0 auto 1.25rem; font-size: 0.94rem;">
        Apply this curriculum with PolicyGuide USA state statutory tables, underwriting references, and interactive rate calculators.
      </p>
      <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:0.75rem;">
        <a href="/insurance-terms" class="btn btn-outline btn-sm">P&amp;C 3D Hub</a>
        <a href="/underwriting-glossary-iso-forms" class="btn btn-outline btn-sm">ISO Forms &amp; COPE Guide</a>
        <a href="/state-guide" class="btn btn-outline btn-sm">50-State Statutory Rules</a>
        <a href="/calculators" class="btn btn-primary btn-sm">Launch Risk Calculators &rarr;</a>
      </div>
    </section>
  </main>

  <!-- Quote Modal -->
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
          <a href="/calculator-underinsured" class="btn btn-outline btn-block">⚖️ Coverage Audit</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h5>P&amp;C Learning Academy</h5>
          <ul class="footer-links">
            <li><a href="/insurance-terms">P&amp;C 3D Hierarchy Hub</a></li>
            <li><a href="/pc-motor-insurance">Motor Insurance (PAP &amp; BAP)</a></li>
            <li><a href="/pc-property-insurance">Property Insurance (HO &amp; BPP)</a></li>
            <li><a href="/pc-liability-insurance">Liability &amp; Casualty Lines</a></li>
            <li><a href="/pc-specialty-insurance">Specialty Lines (Marine &amp; Time)</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Underwriting &amp; Tools</h5>
          <ul class="footer-links">
            <li><a href="/underwriting-glossary-iso-forms">ISO Policy Forms &amp; COPE</a></li>
            <li><a href="/carrier-solvency-naic-ratings">Carrier Solvency &amp; NAIC Matrix</a></li>
            <li><a href="/commercial-insurance-class-codes">Commercial CGL Class Codes</a></li>
            <li><a href="/state-guide">50-State Statutory Rates</a></li>
            <li><a href="/calculators">All 15 Calculators</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company &amp; Legal</h5>
          <ul class="footer-links">
            <li><a href="/about">About Us</a></li>
            <li><a href="/editorial-standards">Editorial Standards</a></li>
            <li><a href="/disclaimer">Legal Disclaimer</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="disclaimer-box">
        <strong>Educational &amp; Actuarial Disclosure:</strong> PolicyGuide USA provides educational curriculum aligned with standard ISO policy forms and NAIC regulatory concepts. Actual policy endorsements, statutory limits, and rating rules vary by insurer and state.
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
      const savedTheme = localStorage.getItem('pg_theme') || 'dark';
      html.setAttribute('data-theme', savedTheme);
      if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
      if (themeToggle) {
        themeToggle.addEventListener('click', () => {
          const current = html.getAttribute('data-theme') || 'dark';
          const next = current === 'dark' ? 'light' : 'dark';
          html.setAttribute('data-theme', next);
          localStorage.setItem('pg_theme', next);
          if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
        });
      }
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const navLinks = document.getElementById('nav-links');
      if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
          navLinks.classList.toggle('open');
          mobileBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
        });
      }
      const modal = document.getElementById('quote-modal');
      const modalClose = document.getElementById('quote-modal-close');
      document.querySelectorAll('.open-quote-modal').forEach(btn => {
        btn.addEventListener('click', () => { if (modal) { modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); } });
      });
      if (modalClose) modalClose.addEventListener('click', () => { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); });
      if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); } });
    });
  </script>
</body>
</html>`;
}

module.exports = { renderAcademyPage };
