/**
 * Generates 23 crisp 3D-perspective concept explainer SVG diagrams in assets/images/
 * so every P&C curriculum lesson has a clear visual diagram explaining its mechanism.
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'assets', 'images');

function escXml(str) {
  return String(str).replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
}

function makeDiagram({ filename, badge, title, subtitle, boxes, flowLabels = [] }) {
  // Renders a sleek 1200x480 3D isometric-styled infographic card with depth shadows, step/pillar cards & connectors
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
    filename: 'pc-diagram-what-is-pc.svg',
    badge: 'LEVEL 0 • CONCEPT MAP',
    title: 'How Property & Casualty Splits Every Claim',
    subtitle: 'One accident activates First-Party Property (your assets) and Third-Party Casualty (legal liability)',
    boxes: [
      { tag: 'INCIDENT', heading: 'Trigger Event', color: '#F59E0B', lines: ['Auto crash, fire,', 'slip-and-fall, or', 'storm damage occurs'] },
      { tag: 'FIRST-PARTY', heading: 'Property Side', color: '#10B981', lines: ['Pays YOU or lender', 'Repairs your car,', 'home, roof, or stock'] },
      { tag: 'THIRD-PARTY', heading: 'Casualty Side', color: '#38BDF8', lines: ['Defends lawsuits', 'Pays injured others', '&amp; damaged property'] }
    ]
  },
  {
    filename: 'pc-diagram-risk-peril-hazard.svg',
    badge: 'LEVEL 0 • LOSS CHAIN',
    title: 'Risk, Peril &amp; Hazard: Cause-to-Claim Flow',
    subtitle: 'Underwriters evaluate pre-existing Hazards to price the probability of a Peril hitting an insurable Pure Risk',
    boxes: [
      { tag: 'CONDITION', heading: '1. Hazard', color: '#F59E0B', lines: ['Physical (bad wiring)', 'Moral (fraud intent)', 'Morale (carelessness)'] },
      { tag: 'EVENT', heading: '2. Peril', color: '#EF4444', lines: ['Fire, Hail, Theft,', 'Collision, Wind,', 'Water Discharge'] },
      { tag: 'OUTCOME', heading: '3. Pure Risk Loss', color: '#10B981', lines: ['Loss vs. No Loss', 'Pooled via Law of', 'Large Numbers'] }
    ]
  },
  {
    filename: 'pc-diagram-indemnity-subrogation.svg',
    badge: 'LEVEL 0 • CONTRACT LAW',
    title: 'Indemnity &amp; Subrogation Recovery Loop',
    subtitle: 'Collect fast from your own carrier without profit—then let your carrier recover from the at-fault party',
    boxes: [
      { tag: 'STEP 1', heading: 'Fast Claim Pay', color: '#10B981', lines: ['Your Collision pays', '$27k ACV quickly', '($1k deductible held)'] },
      { tag: 'STEP 2', heading: 'Subrogation Suit', color: '#38BDF8', lines: ['Carrier pursues', 'at-fault driver under', 'transferred rights'] },
      { tag: 'STEP 3', heading: 'Made-Whole Goal', color: '#A855F7', lines: ['Carrier collects $28k', 'and refunds your', '$1,000 deductible'] }
    ]
  },
  {
    filename: 'pc-diagram-motor.svg',
    badge: 'BRANCH 1 • MOTOR',
    title: 'Personal Auto (PAP) vs. Commercial Auto (BAP)',
    subtitle: 'How vehicle ownership, delivery use, and limit structures divide household and business motor insurance',
    boxes: [
      { tag: 'PP 00 01', heading: 'Personal (PAP)', color: '#10B981', lines: ['Private sedans/SUVs', 'Split Limits (100/300)', 'Excludes livery/goods'] },
      { tag: 'CA 00 01', heading: 'Commercial (BAP)', color: '#38BDF8', lines: ['Trucks, vans, fleets', 'Symbols 1–9 + HNOA', '$1M CSL + MCS-90'] },
      { tag: 'STATES', heading: 'Tort vs. No-Fault', color: '#F59E0B', lines: ['PIP mandatory in', '12+ No-Fault states', 'Minimums set by DOI'] }
    ]
  },
  {
    filename: 'pc-diagram-motor-personal.svg',
    badge: 'MOTOR • PERSONAL LINES',
    title: 'Inside Parts A–D of a Personal Auto Policy',
    subtitle: 'Four modular coverage sections wrapping drivers, passengers, and vehicles across all 50 states',
    boxes: [
      { tag: 'PART A', heading: 'BI &amp; PD Liability', color: '#38BDF8', lines: ['Others you injure', 'Property you smash', 'Legal court defense'] },
      { tag: 'PART B', heading: 'MedPay / PIP', color: '#10B981', lines: ['Your medical bills', 'Lost wages (PIP)', 'No-fault fast pay'] },
      { tag: 'PART C', heading: 'UM / UIM', color: '#A855F7', lines: ['Uninsured hits you', 'Hit-and-run shield', 'Underinsured gap'] },
      { tag: 'PART D', heading: 'Collision &amp; OTC', color: '#F59E0B', lines: ['Crash vs. Hail/Theft', 'ACV minus deductible', 'Rental / Gap riders'] }
    ]
  },
  {
    filename: 'pc-diagram-motor-commercial.svg',
    badge: 'MOTOR • COMMERCIAL',
    title: 'Business Auto Symbols &amp; Fleet Underwriting',
    subtitle: 'Numeric symbols define covered vehicles while GVW, operating radius, and cargo dictate commercial pricing',
    boxes: [
      { tag: 'SYMBOL 1', heading: 'Any Auto', color: '#10B981', lines: ['Broadest protection', 'Owned, hired &amp;', 'employee autos'] },
      { tag: 'SYMBOL 7', heading: 'Scheduled Only', color: '#38BDF8', lines: ['VINs listed on Dec', '30-day new-car', 'reporting deadline'] },
      { tag: 'SYMBOLS 8 &amp; 9', heading: 'Hired &amp; HNOA', color: '#A855F7', lines: ['Rental trucks +', 'employee personal', 'errand liability'] },
      { tag: 'DOT / FMCSA', heading: 'MCS-90 &amp; Radius', color: '#F59E0B', lines: ['Interstate cargo', '$750k–$5M filings', 'GVW &amp; state venue'] }
    ]
  },
  {
    filename: 'pc-diagram-property.svg',
    badge: 'BRANCH 2 • PROPERTY',
    title: 'The COPE Property Underwriting Model',
    subtitle: 'Every residential and commercial property rate starts by scoring Construction, Occupancy, Protection, and Exposure',
    boxes: [
      { tag: 'C', heading: 'Construction', color: '#10B981', lines: ['Frame vs. Masonry', 'Fire-Resistive steel', 'Roof age &amp; material'] },
      { tag: 'O', heading: 'Occupancy', color: '#38BDF8', lines: ['Family home vs.', 'Restaurant kitchen', 'or vacant hazard'] },
      { tag: 'P', heading: 'Protection', color: '#A855F7', lines: ['ISO PPC 1–10 score', 'Hydrant &le;1,000 ft', 'NFPA 13 sprinklers'] },
      { tag: 'E', heading: 'Exposure', color: '#F59E0B', lines: ['Coastal windpools', 'Wildfire brush zones', 'FEMA floodplains'] }
    ]
  },
  {
    filename: 'pc-diagram-property-personal.svg',
    badge: 'PROPERTY • PERSONAL',
    title: 'Homeowners Policy Coverages A Through F',
    subtitle: 'How residential HO-3 and HO-5 forms allocate structure, detached buildings, contents, and living expenses',
    boxes: [
      { tag: 'COV A &amp; B', heading: 'Dwelling &amp; Sheds', color: '#10B981', lines: ['A: Rebuild value', 'B: 10% for fences', '&amp; detached garage'] },
      { tag: 'COV C &amp; D', heading: 'Contents &amp; ALE', color: '#38BDF8', lines: ['C: 50–70% belongings', 'D: Hotel &amp; meals', 'while rebuilding'] },
      { tag: 'COV E &amp; F', heading: 'Personal Liability', color: '#A855F7', lines: ['E: Guest lawsuits', 'F: $1k–$5k goodwill', 'medical payments'] }
    ]
  },
  {
    filename: 'pc-diagram-property-commercial.svg',
    badge: 'PROPERTY • COMMERCIAL',
    title: 'Commercial Coinsurance (80% Rule) Math',
    subtitle: 'Underinsuring commercial buildings below the required coinsurance ratio triggers a proportional partial-loss penalty',
    boxes: [
      { tag: 'SHOULD INSURE', heading: '80% Benchmark', color: '#38BDF8', lines: ['$2.0M Building Value', '80% Coinsurance =', '$1.6M Required Limit'] },
      { tag: 'DID INSURE', heading: '75% Ratio Check', color: '#F59E0B', lines: ['Carried only $1.2M', '$1.2M / $1.6M =', '0.75 Payout Factor'] },
      { tag: 'NET PAYOUT', heading: '$290k Settlement', color: '#EF4444', lines: ['0.75 &times; $400k Fire', 'minus $10k ded =', '$110k shortfall'] }
    ]
  },
  {
    filename: 'pc-diagram-liability.svg',
    badge: 'BRANCH 3 • LIABILITY',
    title: 'Occurrence vs. Claims-Made Policy Triggers',
    subtitle: 'Timing determines whether a policy responds to injury date (Occurrence) or claim-report date (Claims-Made)',
    boxes: [
      { tag: 'OCCURRENCE', heading: 'CGL / Auto Trigger', color: '#10B981', lines: ['Injury occurs in term', 'Covers suits filed', 'years later forever'] },
      { tag: 'CLAIMS-MADE', heading: 'E&amp;O / D&amp;O Trigger', color: '#38BDF8', lines: ['Act &ge; Retro Date', 'Claim made + reported', 'inside active term'] },
      { tag: 'RUN-OFF', heading: 'ERP / Tail Shield', color: '#A855F7', lines: ['Buys 1–5 yr window', 'Protects past work', 'after retirement/sale'] }
    ]
  },
  {
    filename: 'pc-diagram-liability-cgl.svg',
    badge: 'LIABILITY • CGL CG 00 01',
    title: 'CGL Coverage Buckets &amp; Contract Endorsements',
    subtitle: 'Separate $1M/$2M aggregate buckets plus Additional Insured wording required by leases and general contractors',
    boxes: [
      { tag: 'COV A', heading: 'BI &amp; Prop Damage', color: '#10B981', lines: ['Premises/Ops +', 'Completed Work', '$1M Per Occurrence'] },
      { tag: 'COV B &amp; C', heading: 'Adv Injury &amp; Med', color: '#38BDF8', lines: ['Libel / Copyright', 'No-fault $5k–$10k', 'visitor medical'] },
      { tag: 'ENDORSEMENTS', heading: 'CG 20 10 &amp; 20 37', color: '#F59E0B', lines: ['Ongoing + Completed', 'Additional Insured', 'Waiver of Subrogation'] }
    ]
  },
  {
    filename: 'pc-diagram-liability-eo.svg',
    badge: 'LIABILITY • E&O',
    title: 'Professional E&amp;O: Claims-Made &amp; Defense Mechanics',
    subtitle: 'Protects pure economic loss from advice, code, or medical errors—watch Retroactive Dates and Burning Limits',
    boxes: [
      { tag: 'PRIOR ACTS', heading: 'Retroactive Date', color: '#38BDF8', lines: ['Never reset date', 'on carrier switch', 'Covers historical work'] },
      { tag: 'DEFENSE', heading: 'Burning Limits', color: '#EF4444', lines: ['Legal fees can erode', 'available $1M pool', 'Watch Hammer Clause'] },
      { tag: 'CLOSING', heading: 'Tail (ERP)', color: '#10B981', lines: ['Extended Reporting', 'shields practice', 'after closure or M&amp;A'] }
    ]
  },
  {
    filename: 'pc-diagram-liability-product.svg',
    badge: 'LIABILITY • PRODUCT',
    title: 'Product Liability Supply Chain &amp; Strict Liability',
    subtitle: 'Every domestic entity in the commercial distribution chain inherits strict liability for three product defect classes',
    boxes: [
      { tag: '3 DEFECTS', heading: 'Defect Theories', color: '#EF4444', lines: ['Manufacturing flaw', 'Design defect', 'Failure to warn'] },
      { tag: 'CHAIN', heading: 'Importer Risk', color: '#38BDF8', lines: ['US brand treated as', 'legal manufacturer', 'for overseas factories'] },
      { tag: 'CONTRACTS', heading: 'CG 20 15 &amp; Recall', color: '#F59E0B', lines: ['Vendor endorsement', 'for retailers; recall', 'requires rider'] }
    ]
  },
  {
    filename: 'pc-diagram-liability-wc.svg',
    badge: 'LIABILITY • WORKERS COMP',
    title: "Workers' Comp Part 1 &amp; Employer's Liability Part 2",
    subtitle: 'Exclusive Remedy protects firms from employee tort suits—except third-party-over claims and monopolistic states',
    boxes: [
      { tag: 'PART ONE', heading: 'Statutory Benefits', color: '#10B981', lines: ['Unlimited medical', '~66.7% wage pay', 'No-fault bargain'] },
      { tag: 'PART TWO', heading: "Employer's Liab", color: '#38BDF8', lines: ['$100k / $500k / $100k', 'Third-party-over', 'machinery suits'] },
      { tag: 'OH WA WY ND', heading: 'Stop-Gap &amp; EMR', color: '#F59E0B', lines: ['4 Monopolistic funds', 'require CGL Stop-Gap', 'NCCI Class &times; EMR'] }
    ]
  },
  {
    filename: 'pc-diagram-specialty.svg',
    badge: 'BRANCH 4 • SPECIALTY',
    title: 'Admitted Standard vs. E&amp;S Surplus Lines Bridge',
    subtitle: 'When high-severity, mobile, or emerging hazards exit state-filed markets, Excess & Surplus underwriters step in',
    boxes: [
      { tag: 'STANDARD', heading: 'Admitted Market', color: '#10B981', lines: ['DOI approved forms', 'State Guaranty backed', 'Home, Auto, BOP'] },
      { tag: 'SURPLUS', heading: 'E&amp;S Non-Admitted', color: '#38BDF8', lines: ['Custom manuscript', 'Freedom of rate/form', 'AM Best A- critical'] },
      { tag: 'DOMAINS', heading: 'Specialty Tracks', color: '#A855F7', lines: ['Ocean/Inland Marine', 'Aviation, BI/CBI', 'Cyber &amp; Excess'] }
    ]
  },
  {
    filename: 'pc-diagram-specialty-marine.svg',
    badge: 'SPECIALTY • MARINE',
    title: 'Ocean Cargo &amp; Inland Marine Logistics Flow',
    subtitle: 'End-to-end transit protection from factory loading dock across ocean vessels (General Average) to jobsite floaters',
    boxes: [
      { tag: 'OCEAN', heading: 'Hull &amp; Cargo (ICC)', color: '#38BDF8', lines: ['Clause A All-Risk', 'General Average', 'bond protection'] },
      { tag: 'P&amp;I + TRADE', heading: 'P&amp;I &amp; Incoterms', color: '#10B981', lines: ['Crew/oil pollution', 'FOB vs. CIF risk', 'transfer checkpoints'] },
      { tag: 'OVERLAND', heading: 'Inland Floaters', color: '#F59E0B', lines: ['Motor Truck Cargo', 'Contractors tools', 'Builders Risk'] }
    ]
  },
  {
    filename: 'pc-diagram-specialty-aviation.svg',
    badge: 'SPECIALTY • AVIATION',
    title: 'Aircraft Hull Phases &amp; Smooth Passenger Limits',
    subtitle: 'Aviation contracts price Ground vs. Flight exposure alongside FAA Part 91/135 pilot warranties and per-seat caps',
    boxes: [
      { tag: 'HULL', heading: 'Agreed Value', color: '#10B981', lines: ['Not-in-Motion vs.', 'All-Risk In-Flight', 'Zero depreciation'] },
      { tag: 'LIABILITY', heading: 'Smooth vs Sublimit', color: '#38BDF8', lines: ['Avoid $100k seat caps', 'Pick $1M+ Smooth', '+ Hangarkeepers'] },
      { tag: 'WARRANTY', heading: 'Pilot &amp; Hangar', color: '#F59E0B', lines: ['PIC hours &amp; IFR', 'Part 91 vs. 135', 'Steel hangar credit'] }
    ]
  },
  {
    filename: 'pc-diagram-specialty-bi.svg',
    badge: 'SPECIALTY • TIME ELEMENT',
    title: 'Business Interruption (CP 00 30) Recovery Timeline',
    subtitle: 'Replaces Net Profit + Continuing Fixed Expenses from physical damage through Period of Restoration & Extended BI',
    boxes: [
      { tag: 'TRIGGER', heading: '72-Hr Waiting', color: '#EF4444', lines: ['Requires direct', 'physical loss at', 'described site'] },
      { tag: 'REBUILD', heading: 'Period of Restor.', color: '#10B981', lines: ['Net Income + Fixed', 'Rent/Payroll +', 'Extra Expense surge'] },
      { tag: 'EXTENSIONS', heading: 'Extended &amp; CBI', color: '#38BDF8', lines: ['60–365d ramp-up', 'Civil Authority', 'Supplier CBI fires'] }
    ]
  },
  {
    filename: 'pc-diagram-specialty-travel-cyber.svg',
    badge: 'SPECIALTY • CYBER & UMBRELLA',
    title: 'Travel, Cyber Security &amp; Umbrella Stacking',
    subtitle: 'Closing modern gaps with evacuation benefits, mandatory MFA/EDR cyber controls, and $1M–$25M umbrella layers',
    boxes: [
      { tag: 'TRAVEL', heading: 'CFAR &amp; MedEvac', color: '#38BDF8', lines: ['Trip cancellation', '75% CFAR upgrade', 'Air ambulance abroad'] },
      { tag: 'CYBER', heading: 'MFA &amp; EDR Controls', color: '#A855F7', lines: ['Ransomware IR +', 'HIPAA/CCPA fines', 'Immutable backups'] },
      { tag: 'UMBRELLA', heading: 'Excess + SIR', color: '#10B981', lines: ['Stacks over Auto/', 'Home/CGL limits', 'Avoid gap corridors'] }
    ]
  },
  {
    filename: 'pc-diagram-policy-anatomy.svg',
    badge: 'LEVEL 4 • CONTRACT BLUEPRINT',
    title: 'The Universal D-I-C-E Policy Architecture',
    subtitle: 'How every US insurance PDF organizes rights—and why attached Endorsements always override base policy text',
    boxes: [
      { tag: 'D', heading: 'Declarations', color: '#38BDF8', lines: ['Named Insured', 'Limits &amp; Address', 'Policy Term Dates'] },
      { tag: 'I &amp; C', heading: 'Insuring &amp; Cond.', color: '#10B981', lines: ['Promise to pay', 'Duties after loss', 'Appraisal &amp; Audit'] },
      { tag: 'E', heading: 'Exclusions', color: '#F59E0B', lines: ['Flood, wear/tear,', 'business use carve-outs'] },
      { tag: 'OVERRIDE', heading: 'Endorsements', color: '#A855F7', lines: ['Modify base text', 'Add CG 20 10 or', 'ACV roof limits'] }
    ]
  },
  {
    filename: 'pc-diagram-accounting-upr.svg',
    badge: 'LEVEL 4 • ACCOUNTING',
    title: 'How Written Premium Earns Over 12 Months (UPR)',
    subtitle: 'Insurers recognize earned revenue daily while locking remaining days inside Unearned Premium Reserve liabilities',
    boxes: [
      { tag: 'DAY 1', heading: '$3,650 Written', color: '#38BDF8', lines: ['Gross Written Prem', '0% Earned on Day 1', '100% locked in UPR'] },
      { tag: 'DAY 91', heading: '$910 Earned', color: '#10B981', lines: ['91/365 days used', '$2,740 remains in', 'UPR Reserve balance'] },
      { tag: 'CANCEL', heading: 'Pro-Rata Refund', color: '#F59E0B', lines: ['100% unused days', 'refunded (or 90%', 'under Short-Rate)'] }
    ]
  },
  {
    filename: 'pc-diagram-claims-fnol-ibnr.svg',
    badge: 'LEVEL 4 • CLAIMS',
    title: 'Claims Lifecycle: FNOL to Case Reserves &amp; IBNR',
    subtitle: 'Tracking a claim from initial loss report through adjuster investigation, reserve booking, and subrogation close',
    boxes: [
      { tag: 'STAGE 1', heading: 'FNOL Notice', color: '#38BDF8', lines: ['First Notice of Loss', 'Policy dates &amp;', 'coverage checked'] },
      { tag: 'STAGE 2', heading: 'Adjuster Audit', color: '#F59E0B', lines: ['Staff / IA / Public', 'ROR if disputed', 'Damage appraised'] },
      { tag: 'STAGE 3', heading: 'Reserves &amp; IBNR', color: '#A855F7', lines: ['Case Reserve booked', '+ Actuarial IBNR', 'for late reports'] },
      { tag: 'STAGE 4', heading: 'Pay &amp; Subrogate', color: '#10B981', lines: ['Claim settled', 'Salvage &amp; subro', 'close claim file'] }
    ]
  },
  {
    filename: 'pc-diagram-combined-ratio.svg',
    badge: 'LEVEL 4 • ACTUARIAL',
    title: 'Combined Ratio = Loss Ratio + Expense Ratio',
    subtitle: 'Why ratios under 100% create underwriting profit while ratios above 100% trigger state SERFF rate increases',
    boxes: [
      { tag: 'CLAIMS SIDE', heading: 'Loss Ratio (68%)', color: '#38BDF8', lines: ['(Losses + LAE) &divide;', 'Earned Premium', 'Claims efficiency'] },
      { tag: 'OPS SIDE', heading: 'Expense Ratio (28%)', color: '#A855F7', lines: ['Commissions + Admin', '&divide; Written Premium', 'Direct vs. Agency'] },
      { tag: 'BENCHMARK', heading: 'Combined (96%)', color: '#10B981', lines: ['&lt;100% = Profit', '&gt;100% = Loss +', 'Investment Float'] }
    ]
  }
];

specs.forEach(makeDiagram);
console.log(`Generated ${specs.length} 3D isometric concept diagrams in assets/images/.`);
