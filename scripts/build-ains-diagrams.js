/**
 * Generates additional AINS-specific SVG diagrams in assets/images/ to complement
 * existing pc-diagram-*.svg assets across all 24 AINS pages.
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'assets', 'images');

function escXml(str) {
  return String(str).replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
}

function makeDiagram({ filename, badge, title, subtitle, boxes }) {
  const count = boxes.length;
  const startX = 70;
  const totalW = 1060;
  const gap = 26;
  const boxW = Math.floor((totalW - gap * (count - 1)) / count);
  const boxY = 175;
  const boxH = 235;

  const cardsSvg = boxes.map((b, i) => {
    const x = startX + i * (boxW + gap);
    const accent = b.color || (i % 2 === 0 ? '#059669' : '#0284C7');
    const arrow = (i < count - 1) ? `
      <g transform="translate(${x + boxW + 2}, ${boxY + boxH / 2 - 12})">
        <path d="M2 12 L18 12 M13 6 L19 12 L13 18" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>` : '';
    const lines = b.lines.map((ln, idx) =>
      `<text x="${x + 20}" y="${boxY + 122 + idx * 24}" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="15" font-weight="500" fill="#475569">${escXml(ln)}</text>`
    ).join('');
    return `
      <rect x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <rect x="${x}" y="${boxY}" width="${boxW}" height="6" rx="3" fill="${accent}"/>
      <rect x="${x + 18}" y="${boxY + 26}" width="${Math.min(boxW - 36, 175)}" height="28" rx="14" fill="#F1F5F9"/>
      <text x="${x + 28}" y="${boxY + 45}" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#0F172A">${escXml(b.tag)}</text>
      <text x="${x + 20}" y="${boxY + 88}" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="21" font-weight="800" fill="#0F172A">${escXml(b.heading)}</text>
      ${lines}
      ${arrow}
    `;
  }).join('\n');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 470" width="1200" height="470">
  <rect width="1200" height="470" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="70" y="36" width="240" height="32" rx="16" fill="#ECFDF5" stroke="#A7F3D0"/>
  <text x="86" y="57" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="14" font-weight="800" fill="#047857" letter-spacing="0.8">${escXml(badge)}</text>
  <text x="70" y="106" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="32" font-weight="800" fill="#0F172A">${escXml(title)}</text>
  <text x="70" y="138" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="17" font-weight="500" fill="#475569">${escXml(subtitle)}</text>
  ${cardsSvg}
</svg>`;

  fs.writeFileSync(path.join(OUT_DIR, filename), svg, 'utf8');
}

const specs = [
  {
    filename: 'ains-diagram-101-hub.svg',
    badge: 'AINS 101 • CORE EXAM',
    title: 'AINS 101: Increasing Your Insurance IQ',
    subtitle: '6 Core Assignments preparing underwriters, claims staff, producers & software engineers for the 50-question exam',
    boxes: [
      { tag: 'ASSIGNMENTS 1–2', heading: 'Risk &amp; Financials', color: '#10B981', lines: ['Risk pooling &amp; transfer', 'GWP, UPR &amp; float', 'Combined Ratio &lt;100%'] },
      { tag: 'ASSIGNMENTS 3–4', heading: 'UW &amp; Claims Ops', color: '#38BDF8', lines: ['Selection &amp; pricing', 'Adverse selection guard', 'FNOL to Subrogation'] },
      { tag: 'ASSIGNMENTS 5–6', heading: 'Channels &amp; Policy', color: '#A855F7', lines: ['Independent vs. Direct', 'DICE Policy Anatomy', 'Forms &amp; Endorsements'] }
    ]
  },
  {
    filename: 'ains-diagram-101-underwriting.svg',
    badge: 'AINS 101 • ASSIGNMENT 3',
    title: 'The Underwriting Decision &amp; Pricing Workflow',
    subtitle: 'How field and corporate underwriters gather data, classify hazards, price exposure units, and monitor loss ratios',
    boxes: [
      { tag: 'STEP 1', heading: 'Gather Information', color: '#38BDF8', lines: ['Application, CLUE,', 'MVR, Loss Runs &amp;', 'Inspection reports'] },
      { tag: 'STEP 2', heading: 'Evaluate &amp; Select', color: '#10B981', lines: ['Accept as-is, Modify', 'with deductibles,', 'or Reject hazard'] },
      { tag: 'STEP 3', heading: 'Classify &amp; Price', color: '#F59E0B', lines: ['Base territory rate', '&times; Exposure units', '&plusmn; Modifiers / EMR'] },
      { tag: 'STEP 4', heading: 'Monitor Book', color: '#A855F7', lines: ['Track Loss Ratio', 'Prevent Adverse', 'Selection drift'] }
    ]
  },
  {
    filename: 'ains-diagram-101-channels.svg',
    badge: 'AINS 101 • ASSIGNMENT 5',
    title: 'Insurance Distribution &amp; Marketing Channels',
    subtitle: 'How carriers reach households and businesses through agencies, brokers, direct digital platforms, and MGAs',
    boxes: [
      { tag: 'INDEPENDENT', heading: 'Agents &amp; Brokers', color: '#10B981', lines: ['Represent 10–30+', 'carriers; own renewal', 'book (Expirations)'] },
      { tag: 'CAPTIVE', heading: 'Exclusive Agency', color: '#38BDF8', lines: ['Represent 1 brand', '(e.g. State Farm)', 'Carrier owns book'] },
      { tag: 'DIRECT / DIGITAL', heading: 'Direct &amp; MGAs', color: '#F59E0B', lines: ['Online/phone direct', 'Lower Expense Ratio', 'Wholesale E&amp;S MGAs'] }
    ]
  },
  {
    filename: 'ains-diagram-102-hub.svg',
    badge: 'AINS 102 • PERSONAL LINES',
    title: 'AINS 102: Understanding Personal Insurance',
    subtitle: 'Complete protection architecture wrapping household autos, homes, renters, condos, umbrellas & catastrophe perils',
    boxes: [
      { tag: 'AUTO (PAP)', heading: 'Parts A–D Shield', color: '#10B981', lines: ['BI/PD Split Limits', 'MedPay / PIP &amp; UM', 'Collision &amp; OTC'] },
      { tag: 'PROPERTY (HO)', heading: 'Forms HO-2 to HO-8', color: '#38BDF8', lines: ['Cov A–F Breakdown', 'Open vs. Named Perils', 'RCV vs. ACV Rules'] },
      { tag: 'EXCESS &amp; CAT', heading: 'Umbrella &amp; Flood', color: '#A855F7', lines: ['$1M–$5M Excess + SIR', 'NFIP Flood &amp; Quake', 'PPC 1–10 &amp; Telematics'] }
    ]
  },
  {
    filename: 'ains-diagram-102-umbrella.svg',
    badge: 'AINS 102 • MODULE 4',
    title: 'Personal Umbrella, Flood &amp; Catastrophe Gaps',
    subtitle: 'Stacking excess liability above auto/home limits and patching universal Flood and Earth Movement exclusions',
    boxes: [
      { tag: 'UNDERLYING', heading: 'Auto &amp; Home Base', color: '#38BDF8', lines: ['250/500/100 Auto', '$300k–$500k Home', 'Avoid gap corridors'] },
      { tag: 'UMBRELLA', heading: '$1M–$5M Excess', color: '#10B981', lines: ['High court awards', 'True Umbrella SIR', '($10k drop-down)'] },
      { tag: 'STANDALONE CAT', heading: 'Flood &amp; Quake', color: '#F59E0B', lines: ['NFIP / Private Flood', 'Water Backup rider', 'CEA Earthquake'] }
    ]
  },
  {
    filename: 'ains-diagram-102-uw-claims.svg',
    badge: 'AINS 102 • MODULE 5',
    title: 'Personal Lines Underwriting, Telematics &amp; Claims',
    subtitle: 'How insurers score household properties and drivers using CLUE, ISO PPC 1–10, roof age, and UBI driving telemetry',
    boxes: [
      { tag: 'DATA REPORTS', heading: 'CLUE, MVR &amp; Credit', color: '#38BDF8', lines: ['5–7 yr claim lookup', 'Violation surcharges', 'State credit laws'] },
      { tag: 'GEOGRAPHY', heading: 'PPC 1–10 &amp; CAT', color: '#F59E0B', lines: ['Hydrant &le;1,000 ft', '2%–5% Wind ded', 'Wildfire score'] },
      { tag: 'TECH &amp; CLAIMS', heading: 'Telematics &amp; ACV', color: '#10B981', lines: ['Braking/mile UBI', 'Roof ACV schedule', 'Appraisal clause'] }
    ]
  },
  {
    filename: 'ains-diagram-103-hub.svg',
    badge: 'AINS 103 • COMMERCIAL',
    title: 'AINS 103: Exploring Commercial Insurance',
    subtitle: 'How businesses protect buildings, income, employees, fleets, and professional operations via modular ISO forms',
    boxes: [
      { tag: 'PROPERTY &amp; BI', heading: 'BPP, Causes &amp; Time', color: '#10B981', lines: ['CP 00 10 + 10 30', '80% Coinsurance', 'CP 00 30 Income'] },
      { tag: 'CASUALTY', heading: 'CGL, WC &amp; E&amp;O', color: '#38BDF8', lines: ['CG 00 01 + 20 10', 'Workers Comp &amp; EL', 'Claims-Made E&amp;O'] },
      { tag: 'TAILORING', heading: 'BOP, CPP &amp; Tech', color: '#A855F7', lines: ['SMB BOP BP 00 03', 'BAP Auto &amp; Marine', 'Automated UW &amp; APIs'] }
    ]
  },
  {
    filename: 'ains-diagram-103-risk.svg',
    badge: 'AINS 103 • ASSIGNMENT 1',
    title: 'The 4 Commercial Loss Exposure Quadrants',
    subtitle: 'Every enterprise faces simultaneous exposure across tangible assets, cash-flow interruption, personnel, and tort lawsuits',
    boxes: [
      { tag: 'QUADRANT 1', heading: 'Property Assets', color: '#10B981', lines: ['Buildings, machinery,', 'inventory &amp; transit', 'cargo (Marine)'] },
      { tag: 'QUADRANT 2', heading: 'Net Income (BI)', color: '#38BDF8', lines: ['Lost net profit +', 'continuing rent &amp;', 'Extra Expense'] },
      { tag: 'QUADRANT 3', heading: 'Personnel Injury', color: '#F59E0B', lines: ['Workers Comp Part 1', 'Employer Liab Part 2', 'Key-person loss'] },
      { tag: 'QUADRANT 4', heading: 'Legal Liability', color: '#A855F7', lines: ['CGL slip &amp; fall,', 'Product defects,', 'E&amp;O &amp; Cyber fines'] }
    ]
  },
  {
    filename: 'ains-diagram-103-bop.svg',
    badge: 'AINS 103 • ASSIGNMENT 5',
    title: 'Tailoring SMB Coverage: BOP vs. Custom CPP',
    subtitle: 'Small low-hazard businesses bundle seamlessly in a BOP; mid-size and complex trades customize modules inside a CPP',
    boxes: [
      { tag: 'PACKAGE 1', heading: 'BOP (BP 00 03)', color: '#10B981', lines: ['Pre-bundled Special', 'Property + BI + CGL', 'Offices, retail, SaaS'] },
      { tag: 'PACKAGE 2', heading: 'CPP (Modular)', color: '#38BDF8', lines: ['Pick-and-choose', 'CP, CGL, BAP, Crime', 'Construction &amp; mfg'] },
      { tag: 'AUDIT', heading: 'GL Class &amp; Audit', color: '#F59E0B', lines: ['ISO Class Codes', 'Sales / Payroll basis', 'Annual premium audit'] }
    ]
  },
  {
    filename: 'ains-diagram-103-tech.svg',
    badge: 'AINS 103 • ASSIGNMENT 6',
    title: 'Evolving Commercial Roles &amp; Core InsurTech Stack',
    subtitle: 'Mapping AINS concepts directly to Policy, Billing, Claims software schemas, automated rating rules & IoT loss control',
    boxes: [
      { tag: 'POLICY ADMIN', heading: 'Policy &amp; UW Engine', color: '#10B981', lines: ['Account &rarr; Policy &rarr;', 'Terms &rarr; Coverages', 'Straight-through rules'] },
      { tag: 'BILLING &amp; GWP', heading: 'Billing &amp; UPR', color: '#38BDF8', lines: ['Installments, Audits,', 'Earned vs. UPR,', 'Agency commissions'] },
      { tag: 'CLAIMS &amp; IOT', heading: 'Claims &amp; Telemetry', color: '#A855F7', lines: ['FNOL &rarr; Exposure &rarr;', 'Reserves/IBNR &rarr; Subro', 'Drone &amp; IoT sensors'] }
    ]
  },
  {
    filename: 'ains-diagram-ethics.svg',
    badge: 'THE INSTITUTES • ETHICS 311',
    title: 'Ethical Decision-Making Framework in P&amp;C Insurance',
    subtitle: 'Resolving real conflicts across underwriting disclosures, fair claims settlement, and producer fiduciary duties',
    boxes: [
      { tag: 'UNDERWRITING', heading: 'Fair Selection', color: '#38BDF8', lines: ['No unfair proxy', 'discrimination; honor', 'approved SERFF rules'] },
      { tag: 'CLAIMS', heading: 'Good-Faith Duty', color: '#10B981', lines: ['Investigate promptly', 'Pay undisputed loss;', 'no lowball tactics'] },
      { tag: 'PRODUCER / DEV', heading: 'Transparency', color: '#F59E0B', lines: ['Accurate apps/COIs', 'Protect PII privacy', '&amp; model explainability'] }
    ]
  }
];

specs.forEach(makeDiagram);
console.log(`Generated ${specs.length} AINS SVG concept diagrams in assets/images/.`);
