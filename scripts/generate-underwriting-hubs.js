/**
 * Generates 3 high-authority institutional reference hubs designed for
 * insurance underwriters, agency managers, commercial risk officers, and serious buyers:
 *   1. carrier-solvency-naic-ratings.html
 *   2. underwriting-glossary-iso-forms.html
 *   3. commercial-insurance-class-codes.html
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function buildPage({ filename, title, description, canonical, schemaObj, activeNav, bodyHtml, extraScript = '' }) {
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <link rel="shortcut icon" type="image/x-icon" href="favicon.ico">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="google-site-verification" content="8K1eK9v8vRXnL_ZOdPvflRd18u8ICmdG-o7E-CMSFTg" />

  <!-- Google tag (gtag.js) Analytics -->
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
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:site_name" content="PolicyGuide USA">
  <meta property="og:image" content="https://policyguideusa.com/assets/images/policyguide-logo.svg">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">

  <!-- Structured Data JSON-LD -->
  <script type="application/ld+json">
${JSON.stringify(schemaObj, null, 2)}
  </script>

  <link rel="stylesheet" href="css/main.css?v=20260914d">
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
    .data-table-wrapper { overflow-x: auto; margin: 1.25rem 0 2rem; border-radius: 8px; border: 1px solid var(--color-border); }
    .data-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem; }
    .data-table th { background: rgba(56, 189, 248, 0.12); padding: 0.8rem 1rem; border-bottom: 2px solid var(--color-border); font-weight: 700; color: var(--color-text-main); white-space: nowrap; }
    .data-table td { padding: 0.8rem 1rem; border-bottom: 1px solid var(--color-border); vertical-align: top; }
    .inst-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
    .inst-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.25rem; }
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
    <div class="container header-inner">
      <a href="/" class="logo" aria-label="PolicyGuide USA Homepage">
        <div class="logo-crest">
          <svg class="logo-crest-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="crestGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0F172A"/>
                <stop offset="50%" stop-color="#0369A1"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>
              <linearGradient id="crestStroke" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6EE7B7"/>
                <stop offset="100%" stop-color="#38BDF8"/>
              </linearGradient>
            </defs>
            <path d="M24 3 C35 3 43 7 45 16 C45 30 32 41 24 45 C16 41 3 30 3 16 C5 7 13 3 24 3 Z" fill="url(#crestGrad)" stroke="url(#crestStroke)" stroke-width="2"/>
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
          <li><a href="/state-guide" class="nav-link">50-State Guides</a></li>
          <li><a href="/carrier-comparison" class="nav-link ${activeNav === 'carrier' ? 'active' : ''}">Carriers</a></li>
          <li><a href="/underwriting-glossary-iso-forms" class="nav-link ${activeNav === 'iso' ? 'active' : ''}">ISO &amp; Underwriting</a></li>
          <li><a href="/commercial-insurance-class-codes" class="nav-link ${activeNav === 'cgl' ? 'active' : ''}">CGL Codes</a></li>
          <li><a href="/calculators" class="nav-link">Calculators</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme">
          <span id="theme-icon">☀️</span>
        </button>
        <button class="btn btn-primary btn-sm open-quote-modal">Compare Rates</button>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">☰</button>
      </div>
    </div>
  </header>

${bodyHtml}

  <!-- Quote Modal -->
  <div class="modal-overlay hidden" id="quote-modal" role="dialog" aria-modal="true">
    <div class="modal-card">
      <button class="modal-close-btn" id="close-modal-btn">✕</button>
      <div id="modal-dynamic-content">
        <h3 id="modal-title" style="margin-bottom: 0.5rem;">Compare Verified 2026 Rates</h3>
        <p style="font-size: 0.9rem; margin-bottom: 1.5rem; color: var(--color-text-muted);">Benchmark licensed P&amp;C insurers serving your ZIP code.</p>
        <form id="lead-quote-form">
          <input type="hidden" id="modal-carrier-name" value="Top US Carriers">
          <div class="form-group" style="margin-bottom: 1rem;">
            <label for="modal-zip">Your 5-Digit US ZIP Code:</label>
            <input type="text" id="modal-zip" class="form-control" placeholder="e.g. 90210" required maxlength="5">
          </div>
          <div class="form-group" style="margin-bottom: 1rem;">
            <label for="modal-coverage-type">Coverage Needed:</label>
            <select id="modal-coverage-type" class="form-control">
              <option value="Auto Insurance">Auto Insurance</option>
              <option value="Homeowners Insurance">Homeowners Insurance</option>
              <option value="Commercial / BOP">Commercial / BOP</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Find Matching Rates &rarr;</button>
        </form>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="disclaimer-box" style="margin-bottom: 1.5rem; font-size: 0.78rem; line-height: 1.55; color: #94A3B8; background: rgba(15, 23, 42, 0.65); padding: 1.15rem; border-radius: var(--radius-sm); border: 1px solid rgba(255, 255, 255, 0.1);">
        <strong>Actuarial &amp; Underwriting Data Notice:</strong> PolicyGuide USA is an independent insurance research publisher. All solvency grades, NAIC complaint ratios, ISO form definitions, and CGL benchmarks are compiled for educational and comparative analysis from public regulatory filings (NAIC, AM Best, State DOIs, ISO/Verisk). Review our <a href="/editorial-standards" style="color: var(--color-primary); font-weight: 700; text-decoration: underline;">Editorial Standards</a> and <a href="/disclaimer" style="color: var(--color-primary); font-weight: 700; text-decoration: underline;">Legal Disclaimer</a>.
      </div>
      <div class="footer-bottom">
        <div>&copy; 2026 PolicyGuide USA. America's Independent Insurance Authority. All rights reserved.</div>
        <div>
          <a href="/about">About Us</a> |
          <a href="/editorial-standards">Editorial Standards</a> |
          <a href="/carrier-solvency-naic-ratings">Solvency Matrix</a> |
          <a href="/underwriting-glossary-iso-forms">ISO Forms</a> |
          <a href="/commercial-insurance-class-codes">CGL Codes</a> |
          <a href="/disclaimer">Disclaimer</a>
        </div>
      </div>
    </div>
  </footer>

  <script src="js/data.js" defer></script>
  <script src="js/app.js" defer></script>
  ${extraScript}
</body>
</html>`;

  fs.writeFileSync(path.join(ROOT, filename), html, 'utf8');
  console.log(`✅ Generated ${filename}`);
}

// ------------------------------------------------------------------
// PAGE 1: carrier-solvency-naic-ratings.html
// ------------------------------------------------------------------
const carriersMatrix = [
  { name: 'USAA', slug: '/carrier-usaa-insurance-review', amBest: 'A++ (Superior)', sp: 'AA+', naic: '0.42', jdPower: '890 / 1,000', model: 'Direct Affinity', combRatio: '91%–95%', appetite: 'Active Military, Veterans & Families', tier: 'aplusplus low-naic direct' },
  { name: 'Chubb', slug: '/carrier-chubb-insurance-review', amBest: 'A++ (Superior)', sp: 'AA', naic: '0.51', jdPower: '882 / 1,000', model: 'Independent Brokers', combRatio: '86%–91%', appetite: 'High-Net-Worth Homes, Agreed Value & Commercial', tier: 'aplusplus low-naic ind' },
  { name: 'Erie Insurance', slug: '/carrier-erie-insurance-review', amBest: 'A+ (Superior)', sp: 'A+', naic: '0.58', jdPower: '884 / 1,000', model: 'Independent Agents', combRatio: '94%–98%', appetite: 'Preferred Personal Auto & Home (12 States + DC)', tier: 'low-naic ind' },
  { name: 'State Farm', slug: '/carrier-state-farm-insurance-review', amBest: 'A++ (Superior)', sp: 'AA', naic: '0.68', jdPower: '862 / 1,000', model: 'Captive Agents (19,000+)', combRatio: '99%–104%', appetite: 'Multi-Line Family Bundles & Teen Drivers', tier: 'aplusplus low-naic captive' },
  { name: 'GEICO', slug: '/carrier-geico-insurance-review', amBest: 'A++ (Superior)', sp: 'AA+', naic: '0.81', jdPower: '872 / 1,000', model: 'Direct Digital', combRatio: '89%–94%', appetite: 'Clean-Record Solo Auto & Federal/Military Affinity', tier: 'aplusplus direct' },
  { name: 'Travelers', slug: '/carrier-travelers-insurance-review', amBest: 'A++ (Superior)', sp: 'AA', naic: '0.79', jdPower: '865 / 1,000', model: 'Independent Brokers', combRatio: '92%–96%', appetite: 'Commercial BOP/CGL & Premier Auto Replacement', tier: 'aplusplus low-naic ind' },
  { name: 'Nationwide', slug: '/carrier-nationwide-insurance-review', amBest: 'A+ (Superior)', sp: 'A+', naic: '0.86', jdPower: '858 / 1,000', model: 'Independent & Exclusive', combRatio: '96%–101%', appetite: 'SmartMiles Low-Mileage, Farm & Commercial Ag', tier: 'ind' },
  { name: 'Progressive', slug: '/carrier-progressive-insurance-review', amBest: 'A+ (Superior)', sp: 'AA', naic: '0.94', jdPower: '852 / 1,000', model: 'Direct + Independent', combRatio: '89%–93%', appetite: 'Non-Standard Auto, SR-22, Commercial Auto', tier: 'direct ind' },
  { name: 'American Family', slug: '/carrier-american-family-insurance-review', amBest: 'A (Excellent)', sp: 'A', naic: '0.89', jdPower: '854 / 1,000', model: 'Captive + Partners', combRatio: '97%–102%', appetite: 'Midwest & Mountain Hail-Zone Home Bundles', tier: 'captive' },
  { name: 'Allstate', slug: '/carrier-allstate-insurance-review', amBest: 'A+ (Superior)', sp: 'A+', naic: '1.08', jdPower: '849 / 1,000', model: 'Captive Agents (10,000+)', combRatio: '95%–99%', appetite: 'Deductible Rewards & Milewise Per-Mile', tier: 'captive' },
  { name: 'Farmers', slug: '/carrier-farmers-insurance-review', amBest: 'A (Excellent)', sp: 'A', naic: '1.14', jdPower: '842 / 1,000', model: 'Exclusive Agents', combRatio: '98%–103%', appetite: 'Customizable Home Endorsements & Rideshare', tier: 'captive' },
  { name: 'Liberty Mutual', slug: '/carrier-liberty-mutual-insurance-review', amBest: 'A (Excellent)', sp: 'A', naic: '1.22', jdPower: '838 / 1,000', model: 'Direct + Independent', combRatio: '97%–101%', appetite: 'New Car Replacement & Commercial Specialty', tier: 'direct ind' }
];

buildPage({
  filename: 'carrier-solvency-naic-ratings.html',
  title: 'P&amp;C Carrier Solvency &amp; NAIC Complaint Matrix (2026)',
  description: '2026 P&amp;C insurer financial strength matrix: compare AM Best ratings, S&amp;P grades, NAIC complaint indices, combined ratios, and distribution models.',
  canonical: 'https://policyguideusa.com/carrier-solvency-naic-ratings',
  activeNav: 'carrier',
  schemaObj: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://policyguideusa.com/carrier-solvency-naic-ratings#article',
        headline: '2026 US P&C Carrier Financial Strength, NAIC Complaint Index & Underwriting Matrix',
        description: 'Institutional comparison of AM Best ratings, S&P credit tiers, NAIC complaint indices, and underwriting distribution models across 12 major US P&C insurers.',
        datePublished: '2026-12-16T08:00:00+00:00',
        dateModified: '2026-12-16T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Actuarial Research Board' },
        publisher: { '@type': 'Organization', name: 'PolicyGuide USA', logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' } }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://policyguideusa.com/carrier-solvency-naic-ratings#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is a good NAIC Complaint Index score for an insurance company?',
            acceptedAnswer: { '@type': 'Answer', text: 'The NAIC Complaint Index sets 1.00 as the national median proportional to market share. A score below 1.00 (such as USAA at 0.42, Chubb at 0.51, or State Farm at 0.68) indicates fewer consumer complaints than expected for the insurer’s premium volume.' }
          },
          {
            '@type': 'Question',
            name: 'What does an AM Best A++ (Superior) rating mean for claims solvency?',
            acceptedAnswer: { '@type': 'Answer', text: 'AM Best A++ is the highest Financial Strength Rating (FSR) in the insurance industry, signaling exceptional balance-sheet capitalization, reinsurance protection, and Schedule P loss reserve adequacy during multi-billion-dollar catastrophe events.' }
          }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: 'Carrier Comparisons', item: 'https://policyguideusa.com/carrier-comparison' },
          { '@type': 'ListItem', position: 3, name: 'Solvency & NAIC Matrix', item: 'https://policyguideusa.com/carrier-solvency-naic-ratings' }
        ]
      }
    ]
  },
  bodyHtml: `
  <div class="article-hero">
    <div class="container">
      <div class="article-badge-row">
        <span class="badge badge-primary">Actuarial &amp; Underwriting Data</span>
        <span class="badge badge-success">NAIC &amp; AM Best Benchmarked</span>
      </div>
      <h1 class="article-hero-title">2026 P&amp;C Carrier Solvency, NAIC Complaint Index &amp; Underwriting Matrix</h1>
      <p style="color: var(--color-text-muted); max-width: 780px; margin: 0.5rem 0 0;">
        Built for underwriters, agency principals, risk managers, and discerning policyholders evaluating balance-sheet strength, regulatory grievance ratios, and distribution appetite.
      </p>
    </div>
  </div>

  <main class="container" style="padding: 2rem 0 4rem;">
    <!-- Filter Controls -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.25rem;" id="solvency-filters">
      <button class="carrier-filter-btn active" data-filter="all">All 12 P&amp;C Carriers</button>
      <button class="carrier-filter-btn" data-filter="aplusplus">AM Best A++ Only</button>
      <button class="carrier-filter-btn" data-filter="low-naic">Lowest Complaints (NAIC &lt; 0.80)</button>
      <button class="carrier-filter-btn" data-filter="ind">Independent Broker Channel</button>
      <button class="carrier-filter-btn" data-filter="captive">Captive Agency Channel</button>
    </div>

    <div class="data-table-wrapper">
      <table class="data-table" id="solvency-table">
        <thead>
          <tr>
            <th>Carrier</th>
            <th>AM Best FSR</th>
            <th>S&amp;P</th>
            <th>NAIC Index</th>
            <th>J.D. Power</th>
            <th>Distribution Model</th>
            <th>Est. Combined Ratio</th>
            <th>Primary Underwriting Appetite</th>
          </tr>
        </thead>
        <tbody>
          ${carriersMatrix.map(c => `
          <tr data-tags="${c.tier}">
            <td><a href="${c.slug}" style="color: var(--color-primary); font-weight: 800; text-decoration: none;">${c.name} &rarr;</a></td>
            <td><strong>${c.amBest}</strong></td>
            <td>${c.sp}</td>
            <td style="font-weight: 700; color: ${parseFloat(c.naic) < 0.85 ? '#10B981' : parseFloat(c.naic) > 1.0 ? '#F59E0B' : 'var(--color-text-main)'};">${c.naic}</td>
            <td>${c.jdPower}</td>
            <td>${c.model}</td>
            <td>${c.combRatio}</td>
            <td>${c.appetite}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="inst-grid">
      <div class="inst-card">
        <h3 style="font-size: 1.08rem; color: var(--color-primary); margin-top: 0;">How to Read the NAIC Complaint Index</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0;">A <strong>1.00</strong> index equals the national average complaint ratio relative to direct written premium. Carriers below <strong>0.75</strong> (USAA, Chubb, Erie, State Farm) generate 25%–58% fewer confirmed Department of Insurance grievances than peer averages.</p>
      </div>
      <div class="inst-card">
        <h3 style="font-size: 1.08rem; color: var(--color-primary); margin-top: 0;">Combined Ratio &amp; Rate Action Signals</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0;">A <strong>Combined Ratio</strong> below 100% indicates underwriting profitability before investment income. Carriers running near or above 100% in catastrophe-exposed lines typically file stricter roof-age exclusions or state rate increases in subsequent quarters.</p>
      </div>
      <div class="inst-card">
        <h3 style="font-size: 1.08rem; color: var(--color-primary); margin-top: 0;">Related Underwriting References</h3>
        <ul style="padding-left: 1.15rem; margin-bottom: 0; font-size: 0.9rem; line-height: 1.7;">
          <li><a href="/underwriting-glossary-iso-forms" style="color: var(--color-primary);">ISO Policy Forms &amp; COPE Guide &rarr;</a></li>
          <li><a href="/commercial-insurance-class-codes" style="color: var(--color-primary);">CGL Class Codes &amp; Rates &rarr;</a></li>
          <li><a href="/state-guide" style="color: var(--color-primary);">50-State Statutory Minimums &rarr;</a></li>
        </ul>
      </div>
    </div>
  </main>`,
  extraScript: `<script>
    document.querySelectorAll('#solvency-filters button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#solvency-filters button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('#solvency-table tbody tr').forEach(row => {
          row.style.display = (f === 'all' || row.dataset.tags.includes(f)) ? '' : 'none';
        });
      });
    });
  </script>`
});

// ------------------------------------------------------------------
// PAGE 2: underwriting-glossary-iso-forms.html
// ------------------------------------------------------------------
buildPage({
  filename: 'underwriting-glossary-iso-forms.html',
  title: 'ISO Policy Forms &amp; COPE Underwriting Guide (2026)',
  description: 'P&amp;C underwriting reference: ISO forms (HO-3, HO-5, CG 00 01, BOP), COPE property risk matrix, PPC 1-10 &amp; combined ratios.',
  canonical: 'https://policyguideusa.com/underwriting-glossary-iso-forms',
  activeNav: 'iso',
  schemaObj: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://policyguideusa.com/underwriting-glossary-iso-forms#article',
        headline: 'ISO Policy Forms, COPE Property Matrix & P&C Actuarial Underwriting Reference (2026)',
        description: 'Reference guide for insurance underwriters, claims managers, and brokers covering ISO coverage forms, COPE property evaluation, PPC protection classes, and actuarial loss ratios.',
        datePublished: '2026-12-16T08:00:00+00:00',
        dateModified: '2026-12-16T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Actuarial Research Board' },
        publisher: { '@type': 'Organization', name: 'PolicyGuide USA', logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' } }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://policyguideusa.com/underwriting-glossary-iso-forms#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What does COPE stand for in property insurance underwriting?',
            acceptedAnswer: { '@type': 'Answer', text: 'COPE stands for Construction, Occupancy, Protection (public fire department PPC 1–10 and sprinklers), and Exposure (adjacent hazard distance). Underwriters use COPE to price commercial and habitational property risks.' }
          },
          {
            '@type': 'Question',
            name: 'What is the difference between ISO HO-3 and HO-5 forms?',
            acceptedAnswer: { '@type': 'Answer', text: 'An ISO HO-3 Special Form covers the dwelling on an open-perils basis and personal property on a named-perils basis. An ISO HO-5 Comprehensive Form covers both the dwelling and personal property on an open-perils basis, transferring the burden of proof for exclusions to the insurer.' }
          }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: 'ISO & Underwriting Reference', item: 'https://policyguideusa.com/underwriting-glossary-iso-forms' }
        ]
      }
    ]
  },
  bodyHtml: `
  <div class="article-hero">
    <div class="container">
      <div class="article-badge-row">
        <span class="badge badge-primary">Underwriting Desk Reference</span>
        <span class="badge badge-secondary">ISO / Verisk Standard Forms</span>
      </div>
      <h1 class="article-hero-title">ISO Policy Forms, COPE Property Matrix &amp; Actuarial Formulas (2026)</h1>
      <p style="color: var(--color-text-muted); max-width: 800px; margin: 0.5rem 0 0;">
        Technical desk reference for P&amp;C underwriters, agency managers, claims adjusters, and commercial risk buyers.
      </p>
    </div>
  </div>

  <main class="container" style="padding: 2rem 0 4rem;">
    <h2>1. Standard ISO Personal &amp; Commercial Policy Forms</h2>
    <div class="data-table-wrapper">
      <table class="data-table">
        <thead>
          <tr><th>ISO Form Code</th><th>Line of Business</th><th>Dwelling / Structure Perils</th><th>Contents / Liability Trigger</th><th>Primary Use Case</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>HO-3</strong></td><td>Homeowners Special</td><td>Open Perils (All-Risk)</td><td>Named Perils (16 Perils)</td><td>Standard owner-occupied single-family homes</td></tr>
          <tr><td><strong>HO-5</strong></td><td>Homeowners Comprehensive</td><td>Open Perils (All-Risk)</td><td>Open Perils (All-Risk)</td><td>Preferred high-value homes needing broad contents cover</td></tr>
          <tr><td><strong>HO-4 / HO-6</strong></td><td>Renters / Condo</td><td>Walls-In Studs (HO-6)</td><td>Named Perils</td><td>Tenants (HO-4) &amp; Condo/Co-op unit owners (HO-6)</td></tr>
          <tr><td><strong>HO-8</strong></td><td>Modified Coverage</td><td>Named Perils (ACV)</td><td>Named Perils (ACV)</td><td>Historic homes where rebuild cost &gt; market value</td></tr>
          <tr><td><strong>DP-1 / DP-3</strong></td><td>Dwelling Fire / Landlord</td><td>Named (DP-1) / Open (DP-3)</td><td>Optional Rental Loss</td><td>1–4 family tenant-occupied rental properties</td></tr>
          <tr><td><strong>PP 00 01</strong></td><td>Personal Auto (PAP)</td><td>Collision &amp; Other Than Collision</td><td>Split or Combined Single Limit</td><td>Standard personal passenger vehicles</td></tr>
          <tr><td><strong>CG 00 01</strong></td><td>Commercial General Liability</td><td>N/A (Liability Only)</td><td>Occurrence vs. Claims-Made</td><td>Bodily Injury, Property Damage &amp; Products-Completed Ops</td></tr>
          <tr><td><strong>BP 00 03</strong></td><td>Businessowners Policy (BOP)</td><td>Open Perils (Building + BPP)</td><td>Occurrence Liability + Business Income</td><td>Small-to-midsize low/moderate hazard businesses</td></tr>
          <tr><td><strong>CA 00 01</strong></td><td>Business Auto Coverage</td><td>Symbol 1–10 Designated Autos</td><td>CSL Liability + Hired/Non-Owned</td><td>Commercial fleets, delivery &amp; contractor trucks</td></tr>
        </tbody>
      </table>
    </div>

    <h2>2. Commercial &amp; Habitational Property COPE Underwriting Matrix</h2>
    <div class="data-table-wrapper">
      <table class="data-table">
        <thead>
          <tr><th>COPE Factor</th><th>Underwriting Evaluation Criteria</th><th>Preferred Risk Tier</th><th>High-Hazard / Surcharge Trigger</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>C — Construction</strong></td><td>ISO Construction Classes 1–6 (Frame, Joisted Masonry, Non-Combustible, Fire Resistive)</td><td>Class 4–6 (Masonry Non-Combustible / Fire Resistive)</td><td>Class 1 Frame built pre-1970 with un-updated knob-and-tube wiring</td></tr>
          <tr><td><strong>O — Occupancy</strong></td><td>Tenant operations, cooking/grease exposure, foot traffic &amp; vacancy %</td><td>Office, light retail, low-hazard warehousing</td><td>Commercial cooking (UL 300 hood req.), woodworking, vacant &gt; 60 days</td></tr>
          <tr><td><strong>P — Protection</strong></td><td>ISO Public Protection Class (PPC 1–10), hydrant distance (&lt;1,000 ft), NFPA 13 sprinklers</td><td>PPC 1–4 + monitored central station fire/burglar alarm</td><td>PPC 9–10 (rural &gt; 5 miles from fire station) or missing sprinklers</td></tr>
          <tr><td><strong>E — Exposure</strong></td><td>Adjacent building separation, brush/WUI wildfire zones, flood/windstorm proximity</td><td>Detached &gt; 25 ft clearance, FEMA Zone X</td><td>Zero-lot-line party walls, FEMA Zone AE/VE, high WUI wildfire score</td></tr>
        </tbody>
      </table>
    </div>

    <h2>3. Key Actuarial &amp; Underwriting Ratios</h2>
    <div class="inst-grid">
      <div class="inst-card">
        <h3 style="font-size: 1.05rem; color: var(--color-primary); margin-top: 0;">Loss Ratio &amp; Combined Ratio</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted);">
          <strong>Loss Ratio</strong> = (Incurred Losses + LAE) &divide; Earned Premium.<br>
          <strong>Combined Ratio</strong> = Loss Ratio + Expense Ratio. Under 100% signals underwriting profit; over 100% triggers state rate filings.
        </p>
      </div>
      <div class="inst-card">
        <h3 style="font-size: 1.05rem; color: var(--color-primary); margin-top: 0;">80% Coinsurance Penalty Formula</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted);">
          <strong>Payout</strong> = (Limit Carried &divide; (80% &times; Replacement Cost)) &times; Loss &minus; Deductible.<br>
          Test your rebuild limits in our <a href="/calculator-home" style="color: var(--color-primary);">Home Replacement Cost Calculator &rarr;</a>
        </p>
      </div>
      <div class="inst-card">
        <h3 style="font-size: 1.05rem; color: var(--color-primary); margin-top: 0;">NAIC Schedule P Reserve Triangles</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted);">
          Tracks 10-year loss development across occurrence years, distinguishing paid losses, case reserves, and <strong>IBNR</strong> (Incurred But Not Reported) reserves.
        </p>
      </div>
    </div>
  </main>`
});

// ------------------------------------------------------------------
// PAGE 3: commercial-insurance-class-codes.html
// ------------------------------------------------------------------
const cglCodes = [
  { code: '91580', trade: 'General Contractors (Commercial / Remodeling)', cat: 'construction', basis: 'Payroll / Sub Costs', rate: '$1,450 – $3,800', bop: 'No (Standalone CGL)', end: 'CG 20 10 & CG 20 37 + Primary/Non-Contributory' },
  { code: '95647', trade: 'HVAC Installation, Service & Repair', cat: 'construction', basis: 'Payroll', rate: '$1,180 – $2,450', bop: 'Select Carriers Only', end: 'Completed Operations + Tools & Equipment Floater' },
  { code: '92478', trade: 'Electrical Work (Within Buildings)', cat: 'construction', basis: 'Payroll', rate: '$1,120 – $2,300', bop: 'Select Carriers Only', end: 'CG 20 10 Additional Insured + Care/Custody/Control' },
  { code: '98482', trade: 'Plumbing (Commercial & Residential)', cat: 'construction', basis: 'Payroll', rate: '$1,290 – $2,650', bop: 'Select Carriers Only', end: 'Water Damage Endorsement + Waiver of Subrogation' },
  { code: '91340', trade: 'Carpentry — Interior & Framing', cat: 'construction', basis: 'Payroll', rate: '$1,380 – $2,900', bop: 'No (Standalone CGL)', end: 'Height / Action-Over Exclusion Audit' },
  { code: '97047', trade: 'Landscape Gardening & Lawn Care', cat: 'construction', basis: 'Payroll', rate: '$780 – $1,450', bop: 'Yes (BOP Eligible)', end: 'Pesticide/Herbicide Applicator Endorsement' },
  { code: '96816', trade: 'Janitorial & Commercial Cleaning Services', cat: 'services', basis: 'Payroll', rate: '$690 – $1,320', bop: 'Yes (BOP Eligible)', end: 'Employee Dishonesty / Fidelity Bond + Lost Key' },
  { code: '45993', trade: 'IT Consulting, Software & Systems Design', cat: 'tech', basis: 'Gross Sales', rate: '$480 – $920', bop: 'Yes (BOP + Tech E&O)', end: 'Professional Liability (E&O) + Cyber Breach Rider' },
  { code: '41650', trade: 'Business Management & Marketing Consultants', cat: 'tech', basis: 'Gross Sales', rate: '$440 – $850', bop: 'Yes (BOP Eligible)', end: 'Errors & Omissions (E&O) + Hired/Non-Owned Auto' },
  { code: '16900', trade: 'Restaurants (Full-Service / Sit-Down)', cat: 'retail', basis: 'Gross Sales', rate: '$1,850 – $4,200', bop: 'Yes (BOP + Liquor)', end: 'Liquor Liability + Food Spoilage + UL 300 Hood' },
  { code: '18437', trade: 'Retail Stores (General Apparel / Dry Goods)', cat: 'retail', basis: 'Gross Sales', rate: '$580 – $1,250', bop: 'Yes (BOP Eligible)', end: 'Business Personal Property (BPP) + Business Income' },
  { code: '47052', trade: 'Real Estate Property Managers / Offices', cat: 'services', basis: 'Area / Receipts', rate: '$620 – $1,380', bop: 'Yes (BOP Eligible)', end: 'Real Estate E&O + Tenant Discrimination Rider' },
  { code: '63010', trade: 'Apartment Buildings / Habitational Lessors Risk', cat: 'services', basis: 'Square Footage', rate: '$1,250 – $3,100', bop: 'Yes (Habitational BOP)', end: 'Ordinance or Law + Loss of Rents (12 Months)' },
  { code: '99793', trade: 'Trucking & Local Freight Hauling (GL Only)', cat: 'services', basis: 'Gross Receipts', rate: '$1,400 – $2,950', bop: 'No (Commercial Auto + GL)', end: 'Motor Truck Cargo + MCS-90 + Trailer Interchange' }
];

buildPage({
  filename: 'commercial-insurance-class-codes.html',
  title: 'CGL Class Codes &amp; Commercial Rate Benchmarks (2026)',
  description: 'Searchable 2026 ISO Commercial General Liability (CGL) class codes directory: rating basis, $1M/$2M GL pricing, BOP eligibility, and CG 20 10 endorsements.',
  canonical: 'https://policyguideusa.com/commercial-insurance-class-codes',
  activeNav: 'cgl',
  schemaObj: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://policyguideusa.com/commercial-insurance-class-codes#article',
        headline: '2026 Commercial General Liability (CGL) ISO Class Codes & Rate Benchmarks',
        description: 'Reference guide for commercial underwriters, producers, and business owners covering ISO CGL class codes, premium rating bases, BOP eligibility, and standard endorsements.',
        datePublished: '2026-12-16T08:00:00+00:00',
        dateModified: '2026-12-16T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Commercial Lines Desk' },
        publisher: { '@type': 'Organization', name: 'PolicyGuide USA', logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' } }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://policyguideusa.com/commercial-insurance-class-codes#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do ISO CGL class codes determine commercial insurance rates?',
            acceptedAnswer: { '@type': 'Answer', text: 'Each 5-digit ISO General Liability class code maps a specific business operation to an actuarial loss cost per rating unit (such as per $1,000 of payroll, gross sales, or square footage). Using the wrong class code can trigger large premium audit bills or coverage disputes.' }
          },
          {
            '@type': 'Question',
            name: 'What are CG 20 10 and CG 20 37 endorsements in commercial insurance?',
            acceptedAnswer: { '@type': 'Answer', text: 'CG 20 10 grants Additional Insured status to a project owner or general contractor for ongoing operations, while CG 20 37 extends Additional Insured protection to completed operations after work finishes.' }
          }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: 'Business Insurance Calculator', item: 'https://policyguideusa.com/calculator-business' },
          { '@type': 'ListItem', position: 3, name: 'CGL Class Codes', item: 'https://policyguideusa.com/commercial-insurance-class-codes' }
        ]
      }
    ]
  },
  bodyHtml: `
  <div class="article-hero">
    <div class="container">
      <div class="article-badge-row">
        <span class="badge badge-primary">Commercial Lines Underwriting</span>
        <span class="badge badge-success">ISO 5-Digit CGL Codes</span>
      </div>
      <h1 class="article-hero-title">2026 Commercial General Liability (CGL) Class Codes &amp; Rate Benchmarks</h1>
      <p style="color: var(--color-text-muted); max-width: 800px; margin: 0.5rem 0 0;">
        Lookup ISO 5-digit CGL class codes, premium audit rating bases, $1M/$2M annual rate bands, and BOP eligibility across major commercial trades.
      </p>
    </div>
  </div>

  <main class="container" style="padding: 2rem 0 4rem;">
    <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1.25rem; align-items: center;">
      <input type="text" id="cgl-search" class="form-control" placeholder="🔍 Filter by 5-digit ISO code (e.g. 91580) or trade (HVAC, IT, Restaurant)..." style="flex: 2; min-width: 260px;">
      <select id="cgl-cat" class="form-control" style="flex: 1; min-width: 190px;">
        <option value="all">All Industry Sectors</option>
        <option value="construction">Construction &amp; Trades</option>
        <option value="tech">Tech &amp; Consulting</option>
        <option value="retail">Retail &amp; Hospitality</option>
        <option value="services">Property &amp; Services</option>
      </select>
    </div>

    <div class="data-table-wrapper">
      <table class="data-table" id="cgl-table">
        <thead>
          <tr>
            <th>ISO Code</th>
            <th>Trade / Classification</th>
            <th>Audit Basis</th>
            <th>Est. Annual GL ($1M/$2M)</th>
            <th>BOP Eligible?</th>
            <th>Key Endorsements</th>
          </tr>
        </thead>
        <tbody>
          ${cglCodes.map(c => `
          <tr data-cat="${c.cat}" data-text="${(c.code + ' ' + c.trade + ' ' + c.end).toLowerCase()}">
            <td><strong style="color: var(--color-primary);">${c.code}</strong></td>
            <td><strong>${c.trade}</strong></td>
            <td>${c.basis}</td>
            <td style="font-weight: 700; color: #10B981;">${c.rate}</td>
            <td>${c.bop}</td>
            <td style="font-size: 0.86rem; color: var(--color-text-muted);">${c.end}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="inst-grid">
      <div class="inst-card">
        <h3 style="font-size: 1.05rem; margin-top: 0; color: var(--color-primary);">Estimate Your Business Insurance Rate</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted);">Model General Liability, BOP, Commercial Property, and Workers' Comp premiums by annual revenue and payroll.</p>
        <a href="/calculator-business" class="btn btn-primary btn-sm">Launch Business Calculator &rarr;</a>
      </div>
      <div class="inst-card">
        <h3 style="font-size: 1.05rem; margin-top: 0; color: var(--color-primary);">Commercial Guides &amp; Playbooks</h3>
        <ul style="padding-left: 1.15rem; margin-bottom: 0; font-size: 0.9rem; line-height: 1.7;">
          <li><a href="/guide-commercial-general-liability-insurance" style="color: var(--color-primary);">Commercial General Liability Guide &rarr;</a></li>
          <li><a href="/guide-business-owners-policy-bop" style="color: var(--color-primary);">Business Owners Policy (BOP) Explained &rarr;</a></li>
          <li><a href="/guide-small-business-cyber-insurance-ransomware" style="color: var(--color-primary);">Small Business Cyber Insurance &rarr;</a></li>
        </ul>
      </div>
    </div>
  </main>`,
  extraScript: `<script>
    const qEl = document.getElementById('cgl-search');
    const cEl = document.getElementById('cgl-cat');
    function filterCgl(){
      const q = qEl.value.toLowerCase().trim();
      const cat = cEl.value;
      document.querySelectorAll('#cgl-table tbody tr').forEach(r => {
        const matchQ = !q || r.dataset.text.includes(q);
        const matchC = cat === 'all' || r.dataset.cat === cat;
        r.style.display = (matchQ && matchC) ? '' : 'none';
      });
    }
    qEl.addEventListener('input', filterCgl);
    cEl.addEventListener('change', filterCgl);
  </script>`
});
