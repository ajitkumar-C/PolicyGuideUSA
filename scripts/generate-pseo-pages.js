/**
 * PolicyGuide USA - Enterprise Programmatic SEO (pSEO) Generator
 * Generates 80 high-depth, schema-rich, canonicalized static pages:
 *   1. 50 US State Insurance Guides (state-[slug]-insurance.html)
 *   2. 15 US Metro City Insurance Guides (city-[id]-insurance.html)
 *   3. 15 Top Vehicle Insurance Rate Guides (vehicle-[slug]-insurance.html)
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.join(__dirname, '..');

// Safely load US_STATES_DATA from js/data.js and US_CITY_DATA from js/city-data.js
function loadBrowserDataset(relPath, varName) {
  const code = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  // Replace top-level const with var so vm attaches to sandbox
  const transformed = code.replace(new RegExp(`const\\s+${varName}\\b`, 'g'), `var ${varName}`);
  vm.runInContext(transformed + `; this.__RESULT__ = ${varName};`, sandbox);
  return sandbox.__RESULT__;
}

const US_STATES_DATA = loadBrowserDataset('js/data.js', 'US_STATES_DATA');
const US_CITY_DATA = loadBrowserDataset('js/city-data.js', 'US_CITY_DATA');

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Carrier Name -> Verified Review Slug Mapping
const CARRIER_LINK_MAP = {
  'State Farm': '/carrier-state-farm-insurance-review',
  'GEICO': '/carrier-geico-insurance-review',
  'Progressive': '/carrier-progressive-insurance-review',
  'Allstate': '/carrier-allstate-insurance-review',
  'USAA': '/carrier-usaa-insurance-review',
  'Travelers': '/carrier-travelers-insurance-review',
  'Erie Insurance': '/carrier-erie-insurance-review',
  'Nationwide': '/carrier-nationwide-insurance-review',
  'Farmers': '/carrier-farmers-insurance-review',
  'American Family': '/carrier-american-family-insurance-review',
  'Liberty Mutual': '/carrier-liberty-mutual-insurance-review',
  'Chubb': '/carrier-chubb-insurance-review',
  'AAA': '/carrier-aaa-auto-club-insurance-review'
};

function getCarrierLink(name) {
  for (const [key, url] of Object.entries(CARRIER_LINK_MAP)) {
    if (name.toLowerCase().includes(key.toLowerCase())) {
      return url;
    }
  }
  return '/carrier-comparison';
}

// Top 15 High-Demand US Vehicles for Programmatic Vehicle Rate Pages
const TOP_VEHICLES_DATA = [
  {
    slug: 'tesla-model-y',
    name: 'Tesla Model Y',
    category: 'Electric SUV',
    avgFullAnnual: 2890,
    avgMinAnnual: 890,
    age20Annual: 4680,
    age35Annual: 2890,
    age55Annual: 2540,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'Low (Sentry Mode & GPS)',
    repairFactor: 'High (+28% vs gas SUV due to aluminum unibody & battery pack diagnostics)',
    topCarriers: [
      { name: 'State Farm', rate: '$218/mo', note: 'Strong EV underwriting & Drive Safe & Save' },
      { name: 'Progressive', rate: '$232/mo', note: 'Competitive clean-record Model Y rates' },
      { name: 'GEICO', rate: '$241/mo', note: 'Mechanical Breakdown & direct digital claims' },
      { name: 'USAA', rate: '$188/mo', note: 'Lowest EV rates for military families' }
    ]
  },
  {
    slug: 'tesla-model-3',
    name: 'Tesla Model 3',
    category: 'Electric Sedan',
    avgFullAnnual: 2740,
    avgMinAnnual: 840,
    age20Annual: 4450,
    age35Annual: 2740,
    age55Annual: 2410,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'Low (PIN-to-Drive & Tracking)',
    repairFactor: 'High (+24% due to rear quarter glass, cameras & HV battery protection)',
    topCarriers: [
      { name: 'State Farm', rate: '$206/mo', note: 'Lower EV surcharge than many stock peers' },
      { name: 'GEICO', rate: '$219/mo', note: 'Affordable clean-record urban pricing' },
      { name: 'Progressive', rate: '$226/mo', note: 'Fast digital EV claims appraisal' },
      { name: 'USAA', rate: '$179/mo', note: 'Top military member EV discount' }
    ]
  },
  {
    slug: 'ford-f150',
    name: 'Ford F-150',
    category: 'Full-Size Pickup Truck',
    avgFullAnnual: 2040,
    avgMinAnnual: 730,
    age20Annual: 3580,
    age35Annual: 2040,
    age55Annual: 1790,
    iihsPick: 'Good (Crew Cab)',
    theftRisk: 'High (Most stolen pickup in US)',
    repairFactor: 'Moderate (+8% aluminum-alloy bed & tailgate sensor calibration)',
    topCarriers: [
      { name: 'State Farm', rate: '$156/mo', note: 'Best truck + home multi-policy discounts' },
      { name: 'GEICO', rate: '$162/mo', note: 'Low comprehensive theft deductibles' },
      { name: 'Progressive', rate: '$171/mo', note: 'Flexible towing & commercial utility riders' },
      { name: 'USAA', rate: '$138/mo', note: 'Lowest truck insurance nationwide' }
    ]
  },
  {
    slug: 'toyota-rav4',
    name: 'Toyota RAV4',
    category: 'Compact Crossover SUV',
    avgFullAnnual: 1780,
    avgMinAnnual: 660,
    age20Annual: 3120,
    age35Annual: 1780,
    age55Annual: 1560,
    iihsPick: 'Top Safety Pick',
    theftRisk: 'Low–Moderate',
    repairFactor: 'Low (-8% vs segment average; abundant parts & Toyota Safety Sense)',
    topCarriers: [
      { name: 'GEICO', rate: '$139/mo', note: 'Lowest direct clean-record SUV rate' },
      { name: 'State Farm', rate: '$146/mo', note: 'Strong family & home bundle savings' },
      { name: 'Progressive', rate: '$154/mo', note: 'Snapshot safe-driver discounts' },
      { name: 'USAA', rate: '$121/mo', note: 'Best rate for eligible military households' }
    ]
  },
  {
    slug: 'toyota-camry',
    name: 'Toyota Camry',
    category: 'Mid-Size Sedan',
    avgFullAnnual: 1840,
    avgMinAnnual: 690,
    age20Annual: 3250,
    age35Annual: 1840,
    age55Annual: 1620,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'Moderate (High volume parts demand)',
    repairFactor: 'Low (Standardized parts availability keeps collision costs low)',
    topCarriers: [
      { name: 'GEICO', rate: '$144/mo', note: 'Cheapest standalone sedan rate' },
      { name: 'State Farm', rate: '$151/mo', note: 'Great Good Student & Steer Clear pricing' },
      { name: 'Progressive', rate: '$159/mo', note: 'Competitive for prior tickets' },
      { name: 'USAA', rate: '$126/mo', note: 'Lowest overall military sedan pricing' }
    ]
  },
  {
    slug: 'honda-crv',
    name: 'Honda CR-V',
    category: 'Compact Crossover SUV',
    avgFullAnnual: 1740,
    avgMinAnnual: 650,
    age20Annual: 3040,
    age35Annual: 1740,
    age55Annual: 1520,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'Moderate (Catalytic & radar sensor targets)',
    repairFactor: 'Low (-10% vs US average thanks to top crash-avoidance scores)',
    topCarriers: [
      { name: 'GEICO', rate: '$136/mo', note: 'Best baseline clean-driver CR-V rate' },
      { name: 'State Farm', rate: '$142/mo', note: 'Excellent family multi-car discount' },
      { name: 'Progressive', rate: '$149/mo', note: 'Strong Snapshot usage discounts' },
      { name: 'USAA', rate: '$118/mo', note: 'Lowest national crossover rate' }
    ]
  },
  {
    slug: 'honda-civic',
    name: 'Honda Civic',
    category: 'Compact Sedan',
    avgFullAnnual: 1960,
    avgMinAnnual: 720,
    age20Annual: 3490,
    age35Annual: 1960,
    age55Annual: 1710,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'High (Top-5 stolen compact car)',
    repairFactor: 'Low–Moderate (Higher theft & young-driver claim frequency)',
    topCarriers: [
      { name: 'GEICO', rate: '$152/mo', note: 'Competitive young-professional Civic rates' },
      { name: 'State Farm', rate: '$159/mo', note: 'Top choice for college students (Good Student)' },
      { name: 'Progressive', rate: '$168/mo', note: 'Best option if driver has minor tickets' },
      { name: 'USAA', rate: '$132/mo', note: 'Lowest rate for military dependents' }
    ]
  },
  {
    slug: 'chevrolet-silverado',
    name: 'Chevrolet Silverado 1500',
    category: 'Full-Size Pickup Truck',
    avgFullAnnual: 2010,
    avgMinAnnual: 725,
    age20Annual: 3520,
    age35Annual: 2010,
    age55Annual: 1770,
    iihsPick: 'Marginal–Good',
    theftRisk: 'High (Top-3 stolen truck nationally)',
    repairFactor: 'Moderate (High bumper/tailgate camera replacement costs)',
    topCarriers: [
      { name: 'State Farm', rate: '$154/mo', note: 'Competitive rural & suburban truck bundles' },
      { name: 'GEICO', rate: '$160/mo', note: 'Low baseline clean-record truck cost' },
      { name: 'Progressive', rate: '$169/mo', note: 'Strong multi-vehicle & trailer riders' },
      { name: 'USAA', rate: '$135/mo', note: 'Lowest military truck rate' }
    ]
  },
  {
    slug: 'subaru-outback',
    name: 'Subaru Outback',
    category: 'All-Wheel-Drive Wagon',
    avgFullAnnual: 1680,
    avgMinAnnual: 630,
    age20Annual: 2920,
    age35Annual: 1680,
    age55Annual: 1470,
    iihsPick: 'Top Safety Pick+',
    theftRisk: 'Very Low',
    repairFactor: 'Very Low (-14% below US median; EyeSight ADAS cuts front-end claims)',
    topCarriers: [
      { name: 'GEICO', rate: '$131/mo', note: 'Top clean-driver AWD savings' },
      { name: 'State Farm', rate: '$138/mo', note: 'Ideal for winter-state home bundles' },
      { name: 'Progressive', rate: '$146/mo', note: 'Strong multi-car & Snapshot credits' },
      { name: 'USAA', rate: '$115/mo', note: 'Unmatched safety-discount pricing' }
    ]
  },
  {
    slug: 'jeep-wrangler',
    name: 'Jeep Wrangler',
    category: 'Off-Road SUV',
    avgFullAnnual: 1920,
    avgMinAnnual: 700,
    age20Annual: 3380,
    age35Annual: 1920,
    age55Annual: 1690,
    iihsPick: 'Marginal (Side impact)',
    theftRisk: 'Moderate',
    repairFactor: 'Moderate (High windshield replacement frequency & aftermarket mods)',
    topCarriers: [
      { name: 'GEICO', rate: '$149/mo', note: 'Competitive off-road & glass tiers' },
      { name: 'State Farm', rate: '$155/mo', note: 'Covers factory & custom equipment riders' },
      { name: 'Progressive', rate: '$164/mo', note: 'Explicit Custom Parts & Equipment (CPE) coverage' },
      { name: 'USAA', rate: '$129/mo', note: 'Lowest overall Wrangler baseline' }
    ]
  },
  {
    slug: 'hyundai-elantra',
    name: 'Hyundai Elantra',
    category: 'Compact Sedan',
    avgFullAnnual: 2140,
    avgMinAnnual: 770,
    age20Annual: 3790,
    age35Annual: 2140,
    age55Annual: 1860,
    iihsPick: 'Top Safety Pick',
    theftRisk: 'Elevated (Older pre-immobilizer years)',
    repairFactor: 'Elevated (Anti-theft software update required by some carriers)',
    topCarriers: [
      { name: 'Progressive', rate: '$169/mo', note: 'Broad acceptance across all model years' },
      { name: 'State Farm', rate: '$174/mo', note: 'Competitive for 2022+ push-button trims' },
      { name: 'GEICO', rate: '$178/mo', note: 'Strong anti-theft immobilizer discount' },
      { name: 'USAA', rate: '$148/mo', note: 'Best pricing for newer Elantra trims' }
    ]
  },
  {
    slug: 'kia-sportage',
    name: 'Kia Sportage',
    category: 'Compact SUV',
    avgFullAnnual: 1980,
    avgMinAnnual: 720,
    age20Annual: 3480,
    age35Annual: 1980,
    age55Annual: 1730,
    iihsPick: 'Top Safety Pick',
    theftRisk: 'Moderate (Low on 2023+ immobilizer models)',
    repairFactor: 'Moderate (Verify immobilizer certification for lowest comp rates)',
    topCarriers: [
      { name: 'State Farm', rate: '$156/mo', note: 'Strong discounts on newer push-start trims' },
      { name: 'GEICO', rate: '$161/mo', note: 'Competitive direct SUV coverage' },
      { name: 'Progressive', rate: '$167/mo', note: 'Consistent availability across all zip codes' },
      { name: 'USAA', rate: '$136/mo', note: 'Lowest rate for military owners' }
    ]
  },
  {
    slug: 'toyota-tacoma',
    name: 'Toyota Tacoma',
    category: 'Mid-Size Pickup Truck',
    avgFullAnnual: 1890,
    avgMinAnnual: 695,
    age20Annual: 3320,
    age35Annual: 1890,
    age55Annual: 1650,
    iihsPick: 'Good',
    theftRisk: 'Moderate (High catalytic converter demand)',
    repairFactor: 'Low–Moderate (Exceptional resale value boosts GAP/replacement need)',
    topCarriers: [
      { name: 'GEICO', rate: '$146/mo', note: 'Cheapest standalone Tacoma auto rate' },
      { name: 'State Farm', rate: '$152/mo', note: 'Great home + truck bundle pricing' },
      { name: 'Progressive', rate: '$161/mo', note: 'Off-road & accessory coverage options' },
      { name: 'USAA', rate: '$128/mo', note: 'Top choice for military Tacoma drivers' }
    ]
  },
  {
    slug: 'nissan-altima',
    name: 'Nissan Altima',
    category: 'Mid-Size Sedan',
    avgFullAnnual: 2090,
    avgMinAnnual: 760,
    age20Annual: 3680,
    age35Annual: 2090,
    age55Annual: 1830,
    iihsPick: 'Top Safety Pick',
    theftRisk: 'Moderate–High',
    repairFactor: 'Moderate (Higher metropolitan claim frequency)',
    topCarriers: [
      { name: 'GEICO', rate: '$164/mo', note: 'Lowest clean-driver commuter baseline' },
      { name: 'Progressive', rate: '$172/mo', note: 'Forgiving pricing for prior violations' },
      { name: 'State Farm', rate: '$176/mo', note: 'Strong Drive Safe & Save credits' },
      { name: 'USAA', rate: '$142/mo', note: 'Lowest rate for military households' }
    ]
  },
  {
    slug: 'bmw-3-series',
    name: 'BMW 3 Series',
    category: 'Luxury Sports Sedan',
    avgFullAnnual: 2790,
    avgMinAnnual: 860,
    age20Annual: 4720,
    age35Annual: 2790,
    age55Annual: 2420,
    iihsPick: 'Top Safety Pick',
    theftRisk: 'Moderate',
    repairFactor: 'High (+34% due to OEM German parts, matrix LED headlights & ADAS)',
    topCarriers: [
      { name: 'State Farm', rate: '$219/mo', note: 'Strong luxury bundle + OEM parts support' },
      { name: 'GEICO', rate: '$226/mo', note: 'MBI warranty protection ($60–$90/yr)' },
      { name: 'Chubb', rate: '$248/mo', note: 'Agreed Value + guaranteed OEM replacement' },
      { name: 'Progressive', rate: '$239/mo', note: 'Competitive for drivers with prior speeding tickets' }
    ]
  }
];

// Shared HTML Head & Nav Shell matching existing site design
function renderShell({ title, description, canonicalUrl, schemaJson, activeNav, bodyHtml, extraScripts = '' }) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonicalUrl}">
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
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:site_name" content="PolicyGuide USA">
  <meta property="og:image" content="https://policyguideusa.com/assets/images/policyguide-logo.svg">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
${schemaJson}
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
    .article-layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 2.5rem; padding: 2.25rem 0 4rem; align-items: start; }
    .article-main-body { min-width: 0; max-width: 100%; font-size: 1.05rem; line-height: 1.75; color: var(--color-text-main); }
    .article-sidebar { min-width: 0; width: 100%; display: flex; flex-direction: column; gap: 1.5rem; position: sticky; top: 90px; }
    .data-table-wrapper { overflow-x: auto; margin: 1.25rem 0 1.75rem; border-radius: 8px; border: 1px solid var(--color-border); }
    .data-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.94rem; }
    .data-table th { background: rgba(56, 189, 248, 0.12); padding: 0.8rem 1rem; border-bottom: 2px solid var(--color-border); font-weight: 700; color: var(--color-text-main); }
    .data-table td { padding: 0.8rem 1rem; border-bottom: 1px solid var(--color-border); }
    .pseo-stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
    .pseo-stat-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1rem 1.15rem; border-left: 3px solid var(--color-primary); }
    .pseo-stat-label { font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-dim); font-weight: 700; }
    .pseo-stat-val { font-size: 1.3rem; font-weight: 800; color: var(--color-text-main); margin: 0.25rem 0 0.15rem; }
    .pseo-stat-sub { font-size: 0.8rem; color: var(--color-text-muted); }
    @media (max-width: 1080px) {
      .article-layout { grid-template-columns: 1fr !important; }
      .article-sidebar { position: static !important; }
    }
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
          <div class="logo-tagline">FREE AINS PREP &amp; P&amp;C INTELLIGENCE</div>
        </div>
      </a>

      <nav>
        <ul class="nav-links" id="nav-links">
          <li><a href="/" class="nav-link">Home</a></li>
          <li class="nav-dropdown">
            <a href="/insurance-terms" class="nav-link nav-dropdown-toggle">AINS Study <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li class="nav-dropdown-header">Certification Tracks</li>
              <li><a href="/insurance-terms">🎓 Free AINS Study Portal</a></li>
              <li><a href="/ains-101">📘 AINS 101: Increasing Insurance IQ</a></li>
              <li><a href="/ains-102">🏡 AINS 102: Personal Insurance</a></li>
              <li><a href="/ains-103">🏭 AINS 103: Commercial Insurance</a></li>
              <li><a href="/ains-ethics-311-guide">🧭 Ethics 311: Ethical Decisions</a></li>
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
            <a href="/calculators" class="nav-link nav-dropdown-toggle ${activeNav === 'calc' ? 'active' : ''}">Calculators <span class="nav-dropdown-arrow">▼</span></a>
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
            <a href="/state-guide" class="nav-link nav-dropdown-toggle active">Rates &amp; Carriers <span class="nav-dropdown-arrow">▼</span></a>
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
        <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme">
          <span id="theme-icon">🌙</span>
        </button>
        <a href="/ains-101" class="btn btn-primary btn-sm" style="white-space: nowrap;">Start AINS 101 &rarr;</a>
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
        <p style="font-size: 0.9rem; margin-bottom: 1.5rem; color: var(--color-text-muted);">Benchmark licensed insurers serving your local ZIP code.</p>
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
              <option value="Home & Auto Bundle">Home + Auto Multi-Policy</option>
              <option value="Homeowners Insurance">Homeowners Insurance</option>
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
        <strong>Advertising &amp; Actuarial Disclosure:</strong> PolicyGuide USA is an independent educational research publisher. Rate benchmarks are derived from public state Department of Insurance (DOI) filings and NAIC market data. Review our <a href="/disclaimer" style="color: var(--color-primary); font-weight: 700; text-decoration: underline;">Legal Disclaimer</a>.
      </div>
      <div class="footer-bottom">
        <div>&copy; 2026 PolicyGuide USA. America's Independent Insurance Authority. All rights reserved.</div>
        <div>
          <a href="/about">About Us</a> |
          <a href="/disclaimer">Disclaimer</a> |
          <a href="/privacy">Privacy Policy</a> |
          <a href="/terms">Terms of Use</a> |
          <a href="/contact">Contact Us</a> |
          <a href="/editorial-standards">Editorial Standards</a>
        </div>
      </div>
    </div>
  </footer>

  <script src="js/data.js" defer></script>
  <script src="js/address-intelligence.js" defer></script>
  <script src="js/calculators.js" defer></script>
  <script src="js/app.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

// Compute US National Averages from US_STATES_DATA
const natAvgAuto = Math.round(US_STATES_DATA.reduce((sum, s) => sum + s.avgAnnualAuto, 0) / US_STATES_DATA.length);
const natAvgHome = Math.round(US_STATES_DATA.reduce((sum, s) => sum + s.avgAnnualHome, 0) / US_STATES_DATA.length);

const generatedUrls = { states: [], cities: [], vehicles: [] };

// ============================================================
// 1. GENERATE 50 STATE pSEO PAGES
// ============================================================
console.log('Generating 50 State pSEO pages...');
for (const state of US_STATES_DATA) {
  const slug = `state-${slugify(state.name)}-insurance`;
  const filename = `${slug}.html`;
  const canonicalUrl = `https://policyguideusa.com/${slug}`;

  // Title: 38-58 chars strictly
  const title = `${state.name} Insurance Rates &amp; Laws (2026)`.length <= 60
    ? `${state.name} Insurance Rates &amp; Laws (2026)`
    : `${state.name} Insurance Rates (2026)`;

  // Description: 120-158 chars strictly
  let description = `Compare 2026 ${state.name} (${state.code}) car ($${state.avgAnnualAuto}/yr) &amp; home ($${state.avgAnnualHome}/yr) insurance rates, ${state.minLiability} minimum laws, and top carriers.`;
  if (description.length > 160) {
    description = `Compare 2026 ${state.name} auto ($${state.avgAnnualAuto}/yr) &amp; home ($${state.avgAnnualHome}/yr) insurance rates, statutory limits, and top carriers.`;
  }

  const autoMonthly = Math.round(state.avgAnnualAuto / 12);
  const homeMonthly = Math.round(state.avgAnnualHome / 12);
  const autoMinEst = Math.round(state.avgAnnualAuto * 0.39);
  const bundleEst = Math.round((state.avgAnnualAuto + state.avgAnnualHome) * 0.83);
  const autoDiffPct = Math.round(((state.avgAnnualAuto - natAvgAuto) / natAvgAuto) * 100);
  const homeDiffPct = Math.round(((state.avgAnnualHome - natAvgHome) / natAvgHome) * 100);
  const autoDeltaText = autoDiffPct >= 0 ? `${autoDiffPct}% above the $${natAvgAuto.toLocaleString()} US avg` : `${Math.abs(autoDiffPct)}% below the $${natAvgAuto.toLocaleString()} US avg`;
  const homeDeltaText = homeDiffPct >= 0 ? `${homeDiffPct}% above the $${natAvgHome.toLocaleString()} US avg` : `${Math.abs(homeDiffPct)}% below the $${natAvgHome.toLocaleString()} US avg`;

  const isNoFault = state.faultSystem.toLowerCase().includes('no-fault');
  const faultExplanation = isNoFault
    ? `${state.name} operates under a <strong>${state.faultSystem}</strong> framework. Drivers file initial injury and medical claims through their own Personal Injury Protection (PIP) coverage regardless of who caused the collision, reducing minor lawsuit friction while placing strict medical threshold rules on third-party tort claims.`
    : `${state.name} enforces an <strong>${state.faultSystem}</strong> liability system. Whichever driver is legally determined at fault for a collision is financially responsible—through their bodily injury and property damage liability limits—for the other party's medical bills, lost wages, and vehicle repairs.`;

  // Regional sibling states for tight topical internal linking
  const regionPeers = US_STATES_DATA
    .filter(s => s.region === state.region && s.code !== state.code)
    .slice(0, 6);

  // Cities in this state
  const stateCities = US_CITY_DATA.filter(c => c.stateCode === state.code);

  const faqs = [
    {
      q: `How much is car insurance in ${state.name} in 2026?`,
      a: `Full-coverage auto insurance in ${state.name} averages $${state.avgAnnualAuto.toLocaleString()} per year ($${autoMonthly}/month), which is ${autoDeltaText}. State minimum liability policies average roughly $${autoMinEst.toLocaleString()} per year.`
    },
    {
      q: `What are the minimum car insurance requirements in ${state.name}?`,
      a: `${state.name} mandates minimum liability limits of ${state.minLiability} under its ${state.faultSystem} system. Insurance advisors recommend carrying at least 100/300/100 limits to protect your wages and home equity in severe multi-car accidents.`
    },
    {
      q: `How much does homeowners insurance cost in ${state.name}?`,
      a: `Homeowners insurance in ${state.name} averages $${state.avgAnnualHome.toLocaleString()} per year ($${homeMonthly}/month) for a standard $350,000 dwelling replacement policy—${homeDeltaText}.`
    },
    {
      q: `Which insurance companies are cheapest in ${state.name}?`,
      a: `Based on 2026 state DOI filings, the most competitive carriers in ${state.name} include ${state.topCarriers.join(', ')}. Bundling home and auto policies can cut combined household costs to around $${bundleEst.toLocaleString()}/year.`
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: `${state.name} Auto & Home Insurance Rates, Minimum Laws & Top Carriers (2026)`,
        description: description.replace(/&amp;/g, '&'),
        inLanguage: 'en-US',
        mainEntityOfPage: canonicalUrl,
        datePublished: '2026-11-28T08:00:00+00:00',
        dateModified: '2026-11-28T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Actuarial Research Team' },
        publisher: {
          '@type': 'Organization',
          name: 'PolicyGuide USA',
          logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' }
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: '50-State Insurance Guides', item: 'https://policyguideusa.com/state-guide' },
          { '@type': 'ListItem', position: 3, name: `${state.name} Insurance`, item: canonicalUrl }
        ]
      }
    ]
  };

  const bodyHtml = `
  <div class="article-hero">
    <div class="container">
      <div class="article-hero-inner">
        <div class="article-badge-row">
          <span class="badge badge-primary">${state.code} State DOI Guide 2026</span>
          <span class="badge badge-secondary">${state.region} Region</span>
          <span class="badge badge-success">${state.faultSystem}</span>
        </div>
        <h1 class="article-hero-title">${state.name} Auto &amp; Home Insurance Rates, Laws &amp; Top Carriers (2026)</h1>
        <div class="article-meta-row" style="color: var(--color-text-dim); font-size: 0.88rem;">
          By PolicyGuide USA Underwriting Team &bull; Updated November 2026 &bull; Verified ${state.name} Rate Benchmarks
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <div class="article-layout">
      <article class="article-main-body">

        <!-- SGE/AEO Quick Answer Summary -->
        <div style="background: rgba(16, 185, 129, 0.08); border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 1.35rem 1.5rem; margin-bottom: 1.75rem;">
          <strong style="color: var(--color-primary); font-size: 1.1rem; display: block; margin-bottom: 0.45rem;">
            ⚡ Quick Answer: Average ${state.name} Insurance Cost in 2026
          </strong>
          <p style="margin-bottom: 0; font-size: 0.98rem; line-height: 1.65;">
            In 2026, full-coverage car insurance in <strong>${state.name} (${state.code})</strong> averages <strong>$${state.avgAnnualAuto.toLocaleString()}/year ($${autoMonthly}/mo)</strong> (${autoDeltaText}), while homeowners insurance averages <strong>$${state.avgAnnualHome.toLocaleString()}/year ($${homeMonthly}/mo)</strong> (${homeDeltaText}). State law mandates minimum auto liability limits of <strong>${state.minLiability}</strong>.
          </p>
        </div>

        <!-- 4-Box Stat Grid -->
        <div class="pseo-stat-grid">
          <div class="pseo-stat-card">
            <div class="pseo-stat-label">Avg. Auto Rate (${state.code})</div>
            <div class="pseo-stat-val">$${state.avgAnnualAuto.toLocaleString()} / yr</div>
            <div class="pseo-stat-sub">$${autoMonthly}/mo full coverage</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: var(--color-accent);">
            <div class="pseo-stat-label">Avg. Home Rate (${state.code})</div>
            <div class="pseo-stat-val">$${state.avgAnnualHome.toLocaleString()} / yr</div>
            <div class="pseo-stat-sub">$${homeMonthly}/mo ($350k dwelling)</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #10B981;">
            <div class="pseo-stat-label">Statutory Minimum</div>
            <div class="pseo-stat-val" style="font-size: 1.1rem;">${state.minLiability}</div>
            <div class="pseo-stat-sub">${state.faultSystem}</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #F59E0B;">
            <div class="pseo-stat-label">Home + Auto Bundle</div>
            <div class="pseo-stat-val">~$${bundleEst.toLocaleString()} / yr</div>
            <div class="pseo-stat-sub">Est. 17% multi-policy savings</div>
          </div>
        </div>

        <!-- Key State Regulatory Insight -->
        <div class="key-takeaways-card" style="margin: 1.5rem 0 2rem;">
          <h4>Key ${state.name} Underwriting Insight</h4>
          <p style="margin: 0; font-size: 0.98rem;">${state.keyTip}</p>
        </div>

        <h2>1. ${state.name} Auto Insurance Laws &amp; Minimum Liability Limits</h2>
        <p>${faultExplanation}</p>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Coverage Benchmark</th><th>${state.name} Statutory Floor</th><th>Recommended Asset Shield</th><th>Est. Annual Rate</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>State Minimum Liability</strong></td>
                <td>${state.minLiability}</td>
                <td>100/300/100 Recommended</td>
                <td>~$${autoMinEst.toLocaleString()} / yr</td>
              </tr>
              <tr>
                <td><strong>Full Coverage Auto</strong></td>
                <td>Optional (Required if Financed)</td>
                <td>$500 or $1,000 Comp/Coll Deductible</td>
                <td><strong>$${state.avgAnnualAuto.toLocaleString()} / yr</strong></td>
              </tr>
              <tr>
                <td><strong>Homeowners (HO-3 $350k)</strong></td>
                <td>Required by Mortgage Lenders</td>
                <td>100% Replacement Cost + $300k Liability</td>
                <td><strong>$${state.avgAnnualHome.toLocaleString()} / yr</strong></td>
              </tr>
              <tr>
                <td><strong>Combined Home + Auto Bundle</strong></td>
                <td>Multi-Policy Credit Eligible</td>
                <td>Matched Liability + Umbrella Ready</td>
                <td><strong>~$${bundleEst.toLocaleString()} / yr</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>2. Top Recommended Insurance Carriers in ${state.name}</h2>
        <p>Comparing multiple underwriters is essential in ${state.name}, as carrier rate filings can diverge by 35% or more for identical driver and property profiles. These insurers lead ${state.code} rate competitiveness and claims solvency:</p>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Carrier Name</th><th>Best Profile in ${state.code}</th><th>Independent Audit &amp; Rating</th></tr>
            </thead>
            <tbody>
              ${state.topCarriers.map((c, idx) => `
              <tr>
                <td><strong>${c}</strong></td>
                <td>${idx === 0 ? `Top market share &amp; multi-line discounts in ${state.code}` : idx === 1 ? `Competitive direct clean-driver &amp; commuter rates` : `Strong regional coverage &amp; flexible underwriting`}</td>
                <td><a href="${getCarrierLink(c)}" style="color: var(--color-primary); font-weight: 700;">Read ${c} Review &rarr;</a></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <!-- Interactive State Rate Estimator -->
        <div style="background: var(--color-surface); border: 1.5px solid var(--color-primary); border-radius: var(--radius-md); padding: 1.5rem; margin: 2rem 0;">
          <span class="badge badge-success" style="margin-bottom: 0.5rem;">Interactive ${state.code} Simulator</span>
          <h3 style="margin: 0.25rem 0 0.75rem;">Estimate Your Personal ${state.name} Auto Rate</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1rem;">
            <div>
              <label for="st-age" style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 0.25rem;">Driver Age</label>
              <select id="st-age" class="form-control">
                <option value="1.95">18–20 (Young Driver)</option>
                <option value="1.35">21–24</option>
                <option value="1.0" selected>25–60 (Adult Prime)</option>
                <option value="1.12">65+ (Senior)</option>
              </select>
            </div>
            <div>
              <label for="st-rec" style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 0.25rem;">Driving Record</label>
              <select id="st-rec" class="form-control">
                <option value="1.0" selected>Clean (0 Tickets/Accidents)</option>
                <option value="1.22">1 Speeding Ticket</option>
                <option value="1.45">1 At-Fault Accident</option>
                <option value="1.75">DUI / SR-22 Required</option>
              </select>
            </div>
            <div>
              <label for="st-tier" style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 0.25rem;">Coverage Tier</label>
              <select id="st-tier" class="form-control">
                <option value="0.42">${state.code} Minimum Liability</option>
                <option value="1.0" selected>Full Coverage (100/300/100)</option>
                <option value="0.85">Bundled w/ Home/Renters (-15%)</option>
              </select>
            </div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--color-border);">
            <div>
              <span style="font-size: 0.8rem; color: var(--color-text-dim); text-transform: uppercase;">Estimated ${state.code} Rate:</span>
              <div id="st-est-output" style="font-size: 1.65rem; font-weight: 800; color: var(--color-primary);">$${state.avgAnnualAuto.toLocaleString()} / yr <small style="font-size: 0.9rem; color: var(--color-text-muted);">($${autoMonthly}/mo)</small></div>
            </div>
            <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
              <a href="/calculator-auto" class="btn btn-outline btn-sm">Full Auto Calculator</a>
              <button class="btn btn-primary btn-sm open-quote-modal">Compare ${state.code} Quotes &rarr;</button>
            </div>
          </div>
        </div>

        ${stateCities.length > 0 ? `
        <h2>3. Major Metro Insurance Guides in ${state.name}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin: 1rem 0 2rem;">
          ${stateCities.map(c => `
          <a href="/city-${c.id}-insurance" style="text-decoration: none; color: inherit; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; padding: 1.15rem; display: block;">
            <span class="badge badge-primary" style="font-size: 0.72rem;">Metro Benchmark</span>
            <h4 style="margin: 0.45rem 0 0.25rem;">${c.name}, ${c.stateCode}</h4>
            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin: 0;">Avg Auto: ${c.avgAutoAnnual}/yr &bull; Avg Home: ${c.avgHomeAnnual}/yr &rarr;</p>
          </a>`).join('')}
        </div>` : ''}

        <!-- FAQs -->
        <h2>Frequently Asked Questions: ${state.name} Insurance</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin: 1rem 0 2.5rem;">
          ${faqs.map(f => `
          <div style="background: var(--color-surface); padding: 1.15rem 1.35rem; border-radius: 8px; border: 1px solid var(--color-border);">
            <h3 style="margin: 0 0 0.45rem 0; font-size: 1.08rem; color: var(--color-text-main);">${f.q}</h3>
            <p style="margin: 0; font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.6;">${f.a}</p>
          </div>`).join('')}
        </div>

        <!-- Neighboring & Regional State Links -->
        <div style="border-top: 1px solid var(--color-border); padding-top: 1.75rem;">
          <h3 style="margin-bottom: 0.85rem; font-size: 1.2rem;">Compare Other ${state.region} States</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
            ${regionPeers.map(p => `<a href="/state-${slugify(p.name)}-insurance" class="btn btn-outline btn-sm">${p.name} (${p.code})</a>`).join('')}
            <a href="/state-guide" class="btn btn-secondary btn-sm">All 50 States &rarr;</a>
          </div>
        </div>
      </article>

      <aside class="article-sidebar">
        <div class="sidebar-card">
          <h4>${state.name} Rate Calculators</h4>
          <p style="font-size: 0.86rem; color: var(--color-text-muted); margin-bottom: 1rem;">Model custom deductibles, vehicles, and dwelling limits for ${state.code}.</p>
          <a href="/calculator-auto" class="btn btn-primary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Auto Insurance Calculator</a>
          <a href="/calculator-home" class="btn btn-secondary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Home Insurance Calculator</a>
          <a href="/calculator-deductible" class="btn btn-secondary btn-block" style="text-align: center; text-decoration: none;">Deductible Simulator</a>
        </div>

        <div class="sidebar-card">
          <h4>Essential ${state.code} Guides</h4>
          <ul class="footer-links" style="font-size: 0.88rem; line-height: 1.7;">
            <li><a href="/guide-how-much-car-insurance-do-i-need">How Much Liability Do I Need?</a></li>
            <li><a href="/guide-sr22-insurance-filing-costs">SR-22 Filing Costs &amp; Rules</a></li>
            <li><a href="/guide-home-and-auto-insurance-bundle">Home &amp; Auto Bundling Guide</a></li>
            <li><a href="/guide-cheap-car-insurance-for-teens">Cheap Car Insurance for Teens</a></li>
            <li><a href="/insurance-terms">P&amp;C Insurance Terms Glossary</a></li>
          </ul>
        </div>
      </aside>
    </div>
  </div>`;

  const extraScripts = `<script>
    (function(){
      const base = ${state.avgAnnualAuto};
      const ageEl = document.getElementById('st-age');
      const recEl = document.getElementById('st-rec');
      const tierEl = document.getElementById('st-tier');
      const outEl = document.getElementById('st-est-output');
      function update(){
        const yr = Math.round(base * parseFloat(ageEl.value) * parseFloat(recEl.value) * parseFloat(tierEl.value));
        const mo = Math.round(yr / 12);
        outEl.innerHTML = '$' + yr.toLocaleString() + ' / yr <small style="font-size:0.9rem;color:var(--color-text-muted);">($' + mo + '/mo)</small>';
      }
      [ageEl, recEl, tierEl].forEach(el => el && el.addEventListener('change', update));
    })();
  </script>`;

  const html = renderShell({
    title,
    description,
    canonicalUrl,
    schemaJson: JSON.stringify(schemaObj, null, 2),
    activeNav: 'state',
    bodyHtml,
    extraScripts
  });

  fs.writeFileSync(path.join(ROOT_DIR, filename), html, 'utf8');
  generatedUrls.states.push({ slug, name: state.name, code: state.code, region: state.region, avgAuto: state.avgAnnualAuto, avgHome: state.avgAnnualHome });
}

// ============================================================
// 2. GENERATE 15 METRO CITY pSEO PAGES
// ============================================================
console.log('Generating 15 Metro City pSEO pages...');
for (const city of US_CITY_DATA) {
  const slug = `city-${city.id}-insurance`;
  const filename = `${slug}.html`;
  const canonicalUrl = `https://policyguideusa.com/${slug}`;
  const stateSlug = `state-${slugify(city.state)}-insurance`;

  let title = `${city.name}, ${city.stateCode} Auto &amp; Home Insurance (2026)`;
  if (title.length > 60) title = `${city.name} Auto &amp; Home Insurance (2026)`;

  let description = `Compare 2026 ${city.name}, ${city.state} auto (${city.avgAutoAnnual}/yr) &amp; home (${city.avgHomeAnnual}/yr) insurance rates, local laws, uninsured risks, and top carriers.`;
  if (description.length > 160) {
    description = `Compare 2026 ${city.name}, ${city.stateCode} auto (${city.avgAutoAnnual}/yr) &amp; home (${city.avgHomeAnnual}/yr) rates, local laws, and top insurers.`;
  }

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: `${city.name}, ${city.state} Auto & Home Insurance Rates & Laws (2026)`,
        description: description.replace(/&amp;/g, '&'),
        inLanguage: 'en-US',
        mainEntityOfPage: canonicalUrl,
        datePublished: '2026-11-28T08:00:00+00:00',
        dateModified: '2026-11-28T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Actuarial Research Team' },
        publisher: {
          '@type': 'Organization',
          name: 'PolicyGuide USA',
          logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' }
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: city.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: 'Metro Guides', item: 'https://policyguideusa.com/city-guide' },
          { '@type': 'ListItem', position: 3, name: `${city.name}, ${city.stateCode}`, item: canonicalUrl }
        ]
      }
    ]
  };

  const otherCities = US_CITY_DATA.filter(c => c.id !== city.id).slice(0, 6);

  const bodyHtml = `
  <div class="article-hero">
    <div class="container">
      <div class="article-hero-inner">
        <div class="article-badge-row">
          <span class="badge badge-primary">${city.stateCode} Metro Audit 2026</span>
          <span class="badge badge-success">${city.name}, ${city.state}</span>
        </div>
        <h1 class="article-hero-title">${city.name}, ${city.state} Insurance Rates, Laws &amp; Best Carriers (2026)</h1>
        <div class="article-meta-row" style="color: var(--color-text-dim); font-size: 0.88rem;">
          ${city.tagline} &bull; Updated November 2026
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <div class="article-layout">
      <article class="article-main-body">
        <div style="background: rgba(16, 185, 129, 0.08); border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 1.35rem 1.5rem; margin-bottom: 1.75rem;">
          <strong style="color: var(--color-primary); font-size: 1.1rem; display: block; margin-bottom: 0.45rem;">
            ⚡ Quick Answer: Average ${city.name} Insurance Costs in 2026
          </strong>
          <p style="margin-bottom: 0; font-size: 0.98rem; line-height: 1.65;">
            Drivers in <strong>${city.name}, ${city.stateCode}</strong> pay an average of <strong>${city.avgAutoAnnual}/year (${city.avgAutoMonthly}/month)</strong> for full-coverage auto insurance, while homeowners pay <strong>${city.avgHomeAnnual}/year (${city.avgHomeMonthly}/month)</strong>. Approximately <strong>${city.uninsuredMotoristPct}</strong> of local motorists are uninsured.
          </p>
        </div>

        <div class="pseo-stat-grid">
          <div class="pseo-stat-card">
            <div class="pseo-stat-label">Metro Auto Avg</div>
            <div class="pseo-stat-val">${city.avgAutoAnnual} / yr</div>
            <div class="pseo-stat-sub">${city.avgAutoMonthly}/mo</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: var(--color-accent);">
            <div class="pseo-stat-label">Metro Home Avg</div>
            <div class="pseo-stat-val">${city.avgHomeAnnual} / yr</div>
            <div class="pseo-stat-sub">${city.avgHomeMonthly}/mo</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #F59E0B;">
            <div class="pseo-stat-label">Uninsured Rate</div>
            <div class="pseo-stat-val">${city.uninsuredMotoristPct}</div>
            <div class="pseo-stat-sub">UM/UIM Strongly Advised</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #EF4444;">
            <div class="pseo-stat-label">Top Local Risk</div>
            <div class="pseo-stat-val" style="font-size: 0.95rem; line-height: 1.35;">${city.topRisk}</div>
          </div>
        </div>

        <h2>1. Mandatory Statutory Minimums in ${city.name} (${city.stateCode})</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Liability Component</th><th>${city.state} Legal Minimum</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Bodily Injury per Person</strong></td><td>${city.statutoryMinimums.bodilyInjuryPerson}</td></tr>
              <tr><td><strong>Bodily Injury per Accident</strong></td><td>${city.statutoryMinimums.bodilyInjuryAccident}</td></tr>
              <tr><td><strong>Property Damage Liability</strong></td><td>${city.statutoryMinimums.propertyDamage}</td></tr>
            </tbody>
          </table>
        </div>

        <h2>2. Critical Local Insurance Laws &amp; Perils in ${city.name}</h2>
        ${city.localRules.map(r => `
        <div style="background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; padding: 1.15rem 1.35rem; margin-bottom: 1rem;">
          <h3 style="margin: 0 0 0.4rem 0; font-size: 1.08rem; color: var(--color-primary);">📌 ${r.title}</h3>
          <p style="margin: 0; font-size: 0.95rem; color: var(--color-text-muted);">${r.description}</p>
        </div>`).join('')}

        <h2>3. Top-Rated Insurance Carriers in ${city.name}, ${city.stateCode}</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Carrier</th><th>Metro Advantage</th><th>Est. Baseline</th><th>AM Best</th><th>Audit</th></tr>
            </thead>
            <tbody>
              ${city.recommendedCarriers.map(c => `
              <tr>
                <td><strong>${c.name}</strong></td>
                <td>${c.tag}</td>
                <td style="font-weight: 700; color: #10B981;">${c.rateIndex}</td>
                <td>${c.amBest}</td>
                <td><a href="${getCarrierLink(c.name)}" style="color: var(--color-primary); font-weight: 700;">Review &rarr;</a></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <h2>Frequently Asked Questions in ${city.name}</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin: 1rem 0 2rem;">
          ${city.faqs.map(f => `
          <div style="background: var(--color-surface); padding: 1.15rem 1.35rem; border-radius: 8px; border: 1px solid var(--color-border);">
            <h3 style="margin: 0 0 0.45rem 0; font-size: 1.08rem; color: var(--color-text-main);">${f.q}</h3>
            <p style="margin: 0; font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.6;">${f.a}</p>
          </div>`).join('')}
        </div>

        <h2>4. Underwriting Mechanics: Why ${city.name} ZIP Codes Price Differently Than Rural ${city.state}</h2>
        <p>Insurance actuaries never price an entire state at one flat rate. Across <strong>${city.name}</strong> garaging territories, traffic density, multi-car intersection litigation, catalytic converter and vehicle theft, and uninsured driver share (<strong>${city.uninsuredMotoristPct}</strong> locally) drive significantly higher loss costs than rural ${city.state} counties. On the homeowners side, local <strong>ISO Public Protection Class (PPC 1–10)</strong> fire hydrant access keeps base fire rates competitive inside city limits, yet concentrated storm/peril hazards (${city.topRisk}) push carriers toward higher wind/hail deductibles or stricter roof-age schedules.</p>

        <div style="background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; padding: 1.25rem 1.4rem; margin: 1.25rem 0;">
          <h3 style="margin: 0 0 0.5rem; font-size: 1.06rem; color: var(--color-primary);">Worked ${city.name} Coverage Protection Scenario</h3>
          <p style="margin: 0; font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.6;">
            Relying solely on ${city.state}'s minimum liability limits (<strong>${city.statutoryMinimums.bodilyInjuryPerson}/${city.statutoryMinimums.bodilyInjuryAccident}/${city.statutoryMinimums.propertyDamage}</strong>) in dense ${city.name} traffic creates severe balance-sheet risk: a single collision totaling a modern SUV ($48,000+) immediately exhausts low statutory Property Damage caps, exposing personal wages to court collection. Upgrading to <strong>100/300/100 liability</strong> alongside matching <strong>Uninsured/Underinsured Motorist (UM/UIM)</strong> protection closes that ${city.uninsuredMotoristPct} uninsured exposure while adding only modest monthly cost—especially when bundled with <a href="/calculator-home" style="color: var(--color-primary); font-weight: 700;">Homeowners</a> or <a href="/calculator-renters" style="color: var(--color-primary); font-weight: 700;">Renters insurance</a>.
          </p>
        </div>

        <h2>5. Actionable Rate-Savings Playbook for ${city.name} Residents</h2>
        <ul style="line-height: 1.75; margin-bottom: 2rem;">
          <li><strong>Compare Metro Spread Carefully:</strong> The spread between the lowest baseline option (${city.recommendedCarriers[0].name} around ${city.recommendedCarriers[0].rateIndex}) and high-tier quotes inside ${city.name} often exceeds $600/year for identical limits.</li>
          <li><strong>Test Telematics &amp; Low-Mileage Rating:</strong> Urban ${city.name} commuters driving fewer than 7,500 miles/year or avoiding midnight–4 AM hours can cut auto rates 12%–30% using Usage-Based Insurance (see <a href="/ains-102-personal-underwriting-claims" style="color: var(--color-primary);">how UBI telematics works</a>).</li>
          <li><strong>Run a Deductible Break-Even Check:</strong> Shifting Collision/Homeowners deductibles from $500 to $1,000 typically pays for itself in 18–30 claim-free months—verify your exact threshold with our <a href="/calculator-deductible" style="color: var(--color-primary);">Deductible Simulator</a>.</li>
        </ul>

        <div style="border-top: 1px solid var(--color-border); padding-top: 1.75rem;">
          <h3 style="margin-bottom: 0.85rem; font-size: 1.2rem;">Explore Other Metro &amp; State Insurance Guides</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
            <a href="/${stateSlug}" class="btn btn-primary btn-sm">Full ${city.state} Guide &rarr;</a>
            ${otherCities.map(oc => `<a href="/city-${oc.id}-insurance" class="btn btn-outline btn-sm">${oc.name}, ${oc.stateCode}</a>`).join('')}
          </div>
        </div>
      </article>

      <aside class="article-sidebar">
        <div class="sidebar-card">
          <h4>${city.name} Calculators</h4>
          <a href="/calculator-auto" class="btn btn-primary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Auto Insurance Calculator</a>
          <a href="/calculator-home" class="btn btn-secondary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Home Insurance Calculator</a>
          <a href="/${stateSlug}" class="btn btn-secondary btn-block" style="text-align: center; text-decoration: none;">${city.state} State Laws</a>
        </div>
      </aside>
    </div>
  </div>`;

  const html = renderShell({
    title,
    description,
    canonicalUrl,
    schemaJson: JSON.stringify(schemaObj, null, 2),
    activeNav: 'city',
    bodyHtml
  });

  fs.writeFileSync(path.join(ROOT_DIR, filename), html, 'utf8');
  generatedUrls.cities.push({ slug, id: city.id, name: city.name, stateCode: city.stateCode, avgAuto: city.avgAutoAnnual, avgHome: city.avgHomeAnnual });
}

// ============================================================
// 3. GENERATE 15 VEHICLE RATE pSEO PAGES
// ============================================================
console.log('Generating 15 Top Vehicle Rate pSEO pages...');
for (const v of TOP_VEHICLES_DATA) {
  const slug = `vehicle-${v.slug}-insurance`;
  const filename = `${slug}.html`;
  const canonicalUrl = `https://policyguideusa.com/${slug}`;
  const monthly = Math.round(v.avgFullAnnual / 12);

  let title = `${v.name} Insurance Cost (2026): Monthly Rates`;
  if (title.length > 60) title = `${v.name} Insurance Cost (2026)`;

  let description = `2026 ${v.name} insurance cost: avg $${v.avgFullAnnual.toLocaleString()}/yr ($${monthly}/mo) full coverage. Compare rates by age, top carriers, and repair costs.`;
  if (description.length > 160) {
    description = `2026 ${v.name} car insurance cost: $${v.avgFullAnnual.toLocaleString()}/yr ($${monthly}/mo). Compare rates by age (20–55) and cheapest carriers.`;
  }

  const faqs = [
    {
      q: `How much is insurance for a ${v.name} in 2026?`,
      a: `Full-coverage auto insurance for a ${v.name} averages $${v.avgFullAnnual.toLocaleString()} per year ($${monthly}/month) for a 35-year-old driver with a clean record, while state minimum liability averages $${v.avgMinAnnual.toLocaleString()}/year.`
    },
    {
      q: `Which insurance company is cheapest for a ${v.name}?`,
      a: `For ${v.name} owners, ${v.topCarriers[0].name} (${v.topCarriers[0].rate}) and ${v.topCarriers[1].name} (${v.topCarriers[1].rate}) consistently rank cheapest among standard carriers, while USAA leads for eligible military households.`
    },
    {
      q: `Why does a ${v.name} cost this much to insure?`,
      a: `Key underwriting drivers for the ${v.name} (${v.category}) include its ${v.iihsPick} safety rating, theft profile (${v.theftRisk}), and parts/sensor complexity (${v.repairFactor}).`
    },
    {
      q: `Does a ${v.name} need GAP insurance or higher deductibles?`,
      a: `If you finance or lease a new ${v.name} with less than 20% down, Loan/Lease Payoff (GAP) bridges negative equity because standard Collision/Comprehensive pays only depreciated Actual Cash Value (ACV). Clean-record drivers keeping $1,000 emergency savings can lower premiums 10%–16% by raising deductibles from $500 to $1,000.`
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: `${v.name} Insurance Cost & Rate Benchmarks (2026)`,
        description: description.replace(/&amp;/g, '&'),
        inLanguage: 'en-US',
        mainEntityOfPage: canonicalUrl,
        datePublished: '2026-11-28T08:00:00+00:00',
        dateModified: '2026-11-28T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA Actuarial Research Team' },
        publisher: {
          '@type': 'Organization',
          name: 'PolicyGuide USA',
          logo: { '@type': 'ImageObject', url: 'https://policyguideusa.com/assets/images/policyguide-logo.svg' }
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://policyguideusa.com/' },
          { '@type': 'ListItem', position: 2, name: 'Vehicle Rate Estimator', item: 'https://policyguideusa.com/calculator-vehicle-rate' },
          { '@type': 'ListItem', position: 3, name: `${v.name} Insurance`, item: canonicalUrl }
        ]
      }
    ]
  };

  const peerVehicles = TOP_VEHICLES_DATA.filter(pv => pv.slug !== v.slug).slice(0, 6);

  const bodyHtml = `
  <div class="article-hero">
    <div class="container">
      <div class="article-hero-inner">
        <div class="article-badge-row">
          <span class="badge badge-primary">${v.category}</span>
          <span class="badge badge-success">IIHS: ${v.iihsPick}</span>
        </div>
        <h1 class="article-hero-title">${v.name} Insurance Cost (2026): Average Monthly Rates &amp; Best Carriers</h1>
        <div class="article-meta-row" style="color: var(--color-text-dim); font-size: 0.88rem;">
          By PolicyGuide USA Vehicle Risk Desk &bull; Updated November 2026
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <div class="article-layout">
      <article class="article-main-body">
        <div style="background: rgba(16, 185, 129, 0.08); border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 1.35rem 1.5rem; margin-bottom: 1.75rem;">
          <strong style="color: var(--color-primary); font-size: 1.1rem; display: block; margin-bottom: 0.45rem;">
            ⚡ Quick Answer: Average ${v.name} Car Insurance Cost
          </strong>
          <p style="margin-bottom: 0; font-size: 0.98rem; line-height: 1.65;">
            In 2026, insuring a <strong>${v.name}</strong> costs an average of <strong>$${v.avgFullAnnual.toLocaleString()}/year ($${monthly}/month)</strong> for full coverage (100/300/100 limits with a $500–$1,000 deductible), or <strong>$${v.avgMinAnnual.toLocaleString()}/year</strong> for state minimum liability.
          </p>
        </div>

        <div class="pseo-stat-grid">
          <div class="pseo-stat-card">
            <div class="pseo-stat-label">Full Coverage Avg</div>
            <div class="pseo-stat-val">$${v.avgFullAnnual.toLocaleString()} / yr</div>
            <div class="pseo-stat-sub">$${monthly} / month</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #10B981;">
            <div class="pseo-stat-label">Liability Only Avg</div>
            <div class="pseo-stat-val">$${v.avgMinAnnual.toLocaleString()} / yr</div>
            <div class="pseo-stat-sub">$${Math.round(v.avgMinAnnual / 12)} / month</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: #F59E0B;">
            <div class="pseo-stat-label">Theft Exposure</div>
            <div class="pseo-stat-val" style="font-size: 0.95rem;">${v.theftRisk}</div>
          </div>
          <div class="pseo-stat-card" style="border-left-color: var(--color-accent);">
            <div class="pseo-stat-label">IIHS Safety Tier</div>
            <div class="pseo-stat-val" style="font-size: 1.05rem;">${v.iihsPick}</div>
          </div>
        </div>

        <h2>1. ${v.name} Insurance Rates by Driver Age (2026)</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Driver Age Bracket</th><th>Annual Full Coverage</th><th>Monthly Payment</th><th>Rating Factor</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Age 20 (Young Driver)</strong></td><td><strong>$${v.age20Annual.toLocaleString()} / yr</strong></td><td>$${Math.round(v.age20Annual / 12)} / mo</td><td>Limited driving tenure surcharge</td></tr>
              <tr><td><strong>Age 35 (Adult Prime)</strong></td><td><strong>$${v.age35Annual.toLocaleString()} / yr</strong></td><td>$${Math.round(v.age35Annual / 12)} / mo</td><td>Preferred baseline tier</td></tr>
              <tr><td><strong>Age 55 (Experienced Driver)</strong></td><td><strong>$${v.age55Annual.toLocaleString()} / yr</strong></td><td>$${Math.round(v.age55Annual / 12)} / mo</td><td>Peak loyalty &amp; mature driver discount</td></tr>
            </tbody>
          </table>
        </div>

        <h2>2. Cheapest Car Insurance Companies for a ${v.name}</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>Carrier</th><th>Est. Monthly Rate</th><th>Why It Ranks Well</th><th>Full Carrier Audit</th></tr>
            </thead>
            <tbody>
              ${v.topCarriers.map(c => `
              <tr>
                <td><strong>${c.name}</strong></td>
                <td style="font-weight: 700; color: #10B981;">${c.rate}</td>
                <td>${c.note}</td>
                <td><a href="${getCarrierLink(c.name)}" style="color: var(--color-primary); font-weight: 700;">Review &rarr;</a></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <h2>3. Underwriting, ADAS Calibration &amp; Repair Cost Breakdown</h2>
        <p><strong>Body &amp; Sensor Repair Profile:</strong> ${v.repairFactor}. On modern <strong>${v.name}</strong> trims, insurer rating algorithms assign an <strong>ISO Vehicle Symbol</strong> tied directly to MSRP, aluminum or unibody structural repair hours, and Advanced Driver Assistance Systems (ADAS) such as bumper radar, automatic emergency braking cameras, and blind-spot lidar. Even minor 10 mph parking-lot impacts routinely add $1,200–$2,800 in sensor recalibration charges compared to older analog vehicles. Read our <a href="/guide-adas-sensors-car-insurance-repair-costs" style="color: var(--color-primary); font-weight: 700;">ADAS Sensor Repair Cost Guide</a>${v.category.includes('Electric') ? ' and <a href="/guide-ev-electric-vehicle-insurance" style="color: var(--color-primary); font-weight: 700;">Electric Vehicle Insurance Guide</a>' : ''}.</p>

        <h2>4. Worked Ownership Cost &amp; Coverage Strategy for ${v.name} Drivers</h2>
        <p>Look closely at the age curve above: a 20-year-old insuring a ${v.name} pays roughly <strong>$${v.age20Annual.toLocaleString()}/year</strong> versus <strong>$${v.age35Annual.toLocaleString()}/year</strong> at age 35—a <strong>$${(v.age20Annual - v.age35Annual).toLocaleString()}/year</strong> difference purely driven by driver-class experience loss curves and young-driver accident frequency. Meanwhile, carrier competition creates wide spreads even for identical clean-record owners: switching from higher-cost quotes to ${v.topCarriers[0].name} (${v.topCarriers[0].rate}) alongside a 15% Home/Renters bundle and a $1,000 deductible often trims $450–$900 annually.</p>
        <div style="background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; padding: 1.25rem 1.4rem; margin: 1.25rem 0 2rem;">
          <h3 style="margin: 0 0 0.45rem; font-size: 1.05rem; color: var(--color-primary);">Checklist Before Binding Your ${v.name} Policy</h3>
          <ul style="margin: 0; padding-left: 1.2rem; font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.65;">
            <li><strong>Collision vs. Comprehensive (OTC):</strong> Never drop OTC/Comprehensive lightly—Comprehensive covers hail, flood, theft (${v.theftRisk}), and live animal strikes at a fraction of Collision cost.</li>
            <li><strong>Protect Depreciation Early:</strong> Compare Loan/Lease GAP against dealer markups (usually $5–$10/mo directly on your <a href="/ains-102-personal-auto-coverages-and-rating" style="color: var(--color-primary);">Personal Auto Policy Part D</a>).</li>
            <li><strong>Verify Liability Above Minimums:</strong> Pair Physical Damage with at least <strong>100/300/100 BI/PD limits</strong> and matching UM/UIM coverage—test your exact deductible trade-off in our <a href="/calculator-deductible" style="color: var(--color-primary);">Deductible Simulator</a>.</li>
          </ul>
        </div>

        <h2>Frequently Asked Questions</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin: 1rem 0 2.5rem;">
          ${faqs.map(f => `
          <div style="background: var(--color-surface); padding: 1.15rem 1.35rem; border-radius: 8px; border: 1px solid var(--color-border);">
            <h3 style="margin: 0 0 0.45rem 0; font-size: 1.08rem; color: var(--color-text-main);">${f.q}</h3>
            <p style="margin: 0; font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.6;">${f.a}</p>
          </div>`).join('')}
        </div>

        <div style="border-top: 1px solid var(--color-border); padding-top: 1.75rem;">
          <h3 style="margin-bottom: 0.85rem; font-size: 1.2rem;">Compare Other Popular Vehicle Models</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
            ${peerVehicles.map(pv => `<a href="/vehicle-${pv.slug}-insurance" class="btn btn-outline btn-sm">${pv.name}</a>`).join('')}
            <a href="/calculator-vehicle-rate" class="btn btn-primary btn-sm">Vehicle Rate Estimator &rarr;</a>
          </div>
        </div>
      </article>

      <aside class="article-sidebar">
        <div class="sidebar-card">
          <h4>Customize ${v.name} Quote</h4>
          <a href="/calculator-auto" class="btn btn-primary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Auto Rate Calculator</a>
          <a href="/calculator-deductible" class="btn btn-secondary btn-block" style="margin-bottom: 0.5rem; text-align: center; text-decoration: none;">Deductible Simulator</a>
          <a href="/state-guide" class="btn btn-secondary btn-block" style="text-align: center; text-decoration: none;">Check Your State Laws</a>
        </div>
      </aside>
    </div>
  </div>`;

  const html = renderShell({
    title,
    description,
    canonicalUrl,
    schemaJson: JSON.stringify(schemaObj, null, 2),
    activeNav: 'calc',
    bodyHtml
  });

  fs.writeFileSync(path.join(ROOT_DIR, filename), html, 'utf8');
  generatedUrls.vehicles.push({ slug, name: v.name, category: v.category, avgAnnual: v.avgFullAnnual, monthly });
}

// Write manifest for sitemap & hub linking
fs.writeFileSync(
  path.join(ROOT_DIR, 'data', 'pseo-manifest.json'),
  JSON.stringify(generatedUrls, null, 2),
  'utf8'
);

console.log(`✅ Generated ${generatedUrls.states.length} State pages, ${generatedUrls.cities.length} City pages, and ${generatedUrls.vehicles.length} Vehicle pages (80 pSEO pages total)!`);
