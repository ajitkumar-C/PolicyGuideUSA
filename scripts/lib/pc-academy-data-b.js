/**
 * Curriculum Data Part B: Liability & Casualty (5 pages) + Specialty Lines (5 pages)
 */

const liabilitySwitcher = [
  { slug: 'pc-liability-insurance', label: 'Liability Overview' },
  { slug: 'pc-liability-cgl', label: 'General Liability (CGL)' },
  { slug: 'pc-liability-professional-eo', label: 'Professional (E&O)' },
  { slug: 'pc-liability-product', label: 'Product Liability' },
  { slug: 'pc-liability-employers-workers-comp', label: "Employer's & Workers' Comp" }
];

const specialtySwitcher = [
  { slug: 'pc-specialty-insurance', label: 'Specialty Overview' },
  { slug: 'pc-specialty-marine', label: 'Marine (Ocean/Inland)' },
  { slug: 'pc-specialty-aviation', label: 'Aviation / Aircraft' },
  { slug: 'pc-specialty-business-interruption', label: 'Business Interruption' },
  { slug: 'pc-specialty-travel-cyber', label: 'Travel, Cyber & Excess' }
];

module.exports = [
  // =========================================================================
  // 7. LIABILITY OVERVIEW
  // =========================================================================
  {
    slug: 'pc-liability-insurance',
    title: 'Liability & Casualty Guide: 4 P&C Sub-Lines',
    metaDesc: 'Learn Casualty & Liability P&C insurance: 4 elements of negligence, Occurrence vs. Claims-Made triggers, CGL, E&O, Product, and Workers Comp.',
    h1: 'Liability &amp; Casualty Insurance: Third-Party Protection',
    eyebrow: 'Branch 3 • Liability & Casualty P&C Track',
    heroLead: 'Casualty insurance protects people and businesses from legal liability to third parties. Whether defending a customer slip-and-fall, a surgical mistake, a defective product, or an injured employee, liability policies pay legal defense and court awards.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Estimate Liability Coverage',
    sceneIcon: '⚖️',
    sceneTag: 'Third-Party Tort',
    sceneTitle: 'Casualty Architecture (4 Branches)',
    scenePoints: [
      '<strong>CGL (CG 00 01):</strong> Premises, operations &amp; completed work',
      '<strong>Professional (E&amp;O):</strong> Advice, malpractice &amp; Claims-Made triggers',
      '<strong>Product Liability:</strong> Design, manufacturing &amp; warning defects',
      '<strong>Workers\' Comp / EL:</strong> Statutory employee injury &amp; Part Two'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Liability & Casualty', slug: 'pc-liability-insurance' }
    ],
    switcherLinks: liabilitySwitcher,
    subSection: {
      title: 'Explore All 4 Liability &amp; Casualty Sub-Lines',
      intro: 'Every liability risk maps to one of four distinct insurance contracts based on who was harmed and how the loss happened.',
      cards: [
        {
          icon: '🏢',
          badge: 'ISO CG 00 01',
          title: 'Commercial General Liability (CGL)',
          summary: 'Premises &amp; operations slip-and-fall, advertising injury, medical payments, Additional Insured CG 20 10 / 20 37 endorsements, and aggregate limits.',
          slug: 'pc-liability-cgl',
          cta: 'CGL Guide'
        },
        {
          icon: '🩺',
          badge: 'Claims-Made • E&amp;O',
          title: 'Professional Liability (E&amp;O &amp; Malpractice)',
          summary: 'Protects consultants, doctors, architects, and tech firms against financial loss from advice errors. Covers Retroactive Dates, Tail ERP, and Hammer Clauses.',
          slug: 'pc-liability-professional-eo',
          cta: 'E&O Guide'
        },
        {
          icon: '📦',
          badge: 'Strict Liability',
          title: 'Product Liability &amp; Supply Chain',
          summary: 'Covers bodily injury or property damage caused by manufactured, distributed, or imported goods across manufacturing, design, and warning defect theories.',
          slug: 'pc-liability-product',
          cta: 'Product Liability'
        },
        {
          icon: '👷',
          badge: 'Statutory + Part Two',
          title: "Employer's Liability &amp; Workers' Comp",
          summary: 'Exclusive Remedy employee wage/medical coverage plus Part Two Employer Liability limits, Stop-Gap monopolistic states, NCCI codes, and EMR.',
          slug: 'pc-liability-employers-workers-comp',
          cta: "Workers' Comp Guide"
        }
      ]
    },
    tables: [
      {
        title: 'Occurrence vs. Claims-Made Policy Triggers (Critical Liability Distinction)',
        intro: 'Casualty policies respond based on either WHEN the injury occurred or WHEN the lawsuit/claim was first reported.',
        headers: ['Trigger Feature', 'Occurrence Form (e.g., CGL)', 'Claims-Made Form (e.g., E&amp;O / D&amp;O / Cyber)'],
        rows: [
          ['What Triggers Coverage?', 'Injury or property damage physically occurs during the policy period—even if the lawsuit is filed 5 years later.', 'Claim must be BOTH first made against you AND reported to the insurer during the active policy (after the Retroactive Date).'],
          ['Retroactive Date', 'Not applicable (focuses solely on date of physical injury/damage).', 'Crucial cutoff date: acts occurring BEFORE the Retroactive Date are never covered.'],
          ['Cancellation Danger ("Gap")', 'Low: past policy years stay open forever for claims tied to injuries from those years.', 'High: if you cancel without buying an Extended Reporting Period (Tail), past errors lose coverage overnight.'],
          ['Defense Inside vs. Outside Limits', 'Usually Defense Outside Limits (legal fees do NOT erode your $1M policy payout limit).', 'Frequently "Burning Limits" (defense attorney fees reduce the available settlement pool dollar-for-dollar).']
        ]
      }
    ],
    wordings: [
      {
        term: '4 Elements of Legal Negligence',
        tag: 'Tort Law Foundation',
        wording: 'Liability attaches when the insured owes a legal duty, breaches that standard of care, and proximately causes quantifiable damages to a claimant.',
        plain: 'Someone getting hurt on your property does not automatically make you liable. Under tort law, plaintiffs prove (1) Duty owed, (2) Breach of duty, (3) Proximate cause, and (4) Actual financial damages.'
      },
      {
        term: 'Duty to Defend (Broader Than Duty to Indemnify)',
        tag: 'Litigation Shield',
        wording: 'We will have the right and duty to defend the insured against any suit seeking those damages, even if allegations are groundless, false, or fraudulent.',
        plain: 'Even if a customer sues you with a completely fake accusation, your liability insurer still pays defense attorneys to get the lawsuit dismissed—provided the claim alleges a potentially covered injury.'
      }
    ],
    scenario: {
      title: 'Why Defense Costs Alone Require High Liability Limits',
      setup: 'A small contractor is named in a complex multi-party jobsite injury lawsuit. Two years later, a jury finds the contractor 0% at fault—but defending the case required $145,000 in expert witnesses and legal defense fees.',
      outcome: 'Under an Occurrence CGL policy where Defense is Outside Limits, the insurer pays the entire $145,000 legal bill without reducing the $1,000,000 policy limit. Without liability insurance, winning the lawsuit could still bankrupt the firm.'
    },
    faqs: [
      {
        q: 'What does "Duty to Defend" mean in casualty insurance?',
        a: 'It requires the insurer to hire attorneys and pay legal defense expenses for any lawsuit alleging covered bodily injury, property damage, or wrongful acts—even if the allegations turn out to be completely meritless.'
      },
      {
        q: 'Why is Venue (State/County) a huge pricing factor in liability insurance?',
        a: 'Tort laws, comparative negligence rules, medical damages caps, and jury award histories ("nuclear verdicts") vary dramatically by jurisdiction—making identical operations far costlier to insure in high-litigation metros.'
      }
    ]
  },

  // =========================================================================
  // 8. COMMERCIAL GENERAL LIABILITY (CGL)
  // =========================================================================
  {
    slug: 'pc-liability-cgl',
    title: 'Commercial General Liability (CGL CG 00 01) Guide (2026)',
    metaDesc: 'Master Commercial General Liability (ISO CG 00 01): Coverages A, B, C, Premises vs. Completed Ops, CG 20 10 Additional Insured, and sales/payroll rating.',
    h1: 'Commercial General Liability (CGL): Coverages &amp; Endorsements',
    eyebrow: 'Liability Branch • CGL (CG 00 01) Deep-Dive',
    heroLead: 'The ISO CG 00 01 Commercial General Liability policy is the universal backbone of business risk transfer—required by commercial leases, vendor onboarding, and general contractors nationwide.',
    primaryToolHref: '/commercial-insurance-class-codes',
    primaryToolLabel: 'Browse CGL Class Codes',
    sceneIcon: '🏢',
    sceneTag: 'ISO CG 00 01',
    sceneTitle: 'CGL Structure & Limits',
    scenePoints: [
      '<strong>Coverage A:</strong> Bodily Injury &amp; Property Damage (Premises + Completed Ops)',
      '<strong>Coverage B:</strong> Personal &amp; Advertising Injury (Libel, Copyright)',
      '<strong>Coverage C:</strong> No-Fault Medical Payments ($5k–$10k)',
      '<strong>Aggregates:</strong> $1M Occ / $2M General Agg / $2M Products-Comp Ops'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Liability', slug: 'pc-liability-insurance' },
      { label: 'Commercial General Liability', slug: 'pc-liability-cgl' }
    ],
    switcherLinks: liabilitySwitcher,
    tables: [
      {
        title: 'Inside CGL Coverages A, B, C &amp; Policy Limits Structure',
        intro: 'How a standard $1,000,000 / $2,000,000 Commercial General Liability policy pays claims across its three coverage sections and separate aggregate buckets.',
        headers: ['CGL Section / Limit', 'What It Covers', 'Standard Market Limit &amp; Real Example'],
        rows: [
          ['Coverage A: Bodily Injury &amp; Property Damage', 'Physical harm or property destruction caused by premises hazards, active operations, or completed work.', '$1,000,000 Per Occurrence (e.g., customer trips over loose lobby tile or plumber floods an office suite).'],
          ['Coverage B: Personal &amp; Advertising Injury', 'Non-physical reputational &amp; IP torts: libel, slander, false arrest, wrongful eviction, and ad copyright infringement.', '$1,000,000 Per Person / Organization (e.g., competitor sues over defamatory social ad).'],
          ['Coverage C: Medical Payments', 'Goodwill no-fault medical expenses for visitors hurt on premises to discourage lawsuits.', '$5,000 to $10,000 Per Person (paid quickly without proving negligence).'],
          ['Damage to Premises Rented to You', 'Fire/explosion damage you negligently cause to a leased office, retail bay, or hotel conference room.', '$100,000 to $300,000 standard (can be endorsed up to $1M).'],
          ['General Aggregate Limit', 'Total annual cap for Premises/Operations, Coverage B, and Coverage C claims combined.', '$2,000,000 annual aggregate (Per-Project Aggregate endorsement adds separate caps per jobsite).'],
          ['Products-Completed Operations Aggregate', 'Separate annual bucket covering finished construction work or products sold after leaving your hands.', '$2,000,000 separate aggregate (protects contractors months after project sign-off).']
        ]
      }
    ],
    wordings: [
      {
        term: 'Additional Insured (CG 20 10 &amp; CG 20 37)',
        tag: 'Contractual Risk Transfer',
        wording: 'Who Is An Insured is amended to include the person or organization shown in the Schedule, but only with respect to liability caused in whole or in part by your acts or omissions.',
        plain: 'Landlords and general contractors demand to be named as Additional Insureds on your COI: CG 20 10 protects them while you are actively working on site; CG 20 37 protects them after your work is finished (Completed Operations).'
      },
      {
        term: 'Primary &amp; Non-Contributory + Waiver of Subrogation',
        tag: 'Vendor / Lease Clauses',
        wording: 'This insurance is primary to and will not seek contribution from any other insurance available to an Additional Insured.',
        plain: 'Forces your policy to pay 100% first before the landlord\'s or GC\'s own insurer pays a cent—and bars your insurer from suing the landlord to recoup losses.'
      }
    ],
    ratingFactors: {
      title: 'CGL Rating Basis &amp; Location Dependencies',
      intro: 'Unlike auto or property, CGL premiums scale off exposure units tied to business activity and state litigation climate.',
      factors: [
        {
          name: 'Exposure Basis (Sales, Payroll, or Sq Ft)',
          impact: 'High',
          detail: 'Contractors are typically rated per $1,000 of employee payroll; retailers/manufacturers per $1,000 of gross revenue; landlords per 1,000 square feet.',
          locationNote: 'Policies undergo an annual Premium Audit—if actual revenue jumps 40%, an audit bill follows.'
        },
        {
          name: 'ISO Classification Code &amp; Subcontractors',
          impact: 'High',
          detail: 'High-severity ISO codes (roofing, excavation, bars) carry 10x–20x higher base rates per $1,000 than office IT consulting. Uninsured subcontractors get charged at full payroll rates.',
          locationNote: 'Verify valid Certificates of Insurance (ACORD 25) for every subcontractor before job start.'
        },
        {
          name: 'State Venue &amp; Action-Over Exposure',
          impact: 'High',
          detail: 'Strict labor laws like New York Labor Law 240/241 ("Scaffold Law") impose near-absolute liability on owners and GCs for gravity/elevation falls.',
          locationNote: 'NY metro construction CGL rates frequently cost 3x–5x identical trades in neighboring states.'
        }
      ]
    },
    scenario: {
      title: 'Action-Over &amp; Completed Operations Exposure',
      setup: 'An electrician installs commercial storefront wiring in June. In November, an improperly torqued breaker sparks an after-hours fire causing $650,000 in smoke and structural damage.',
      outcome: 'Because Completed Operations falls under a separate $2M Products-Completed Ops Aggregate (and assuming the policy stayed active in November on an Occurrence basis), the CGL defends the electrician and indemnifies the landlord.'
    },
    faqs: [
      {
        q: 'Does CGL cover faulty workmanship or my own defective work?',
        a: 'No. CGL covers "consequential" damage caused by faulty work (e.g., water flooding floors from a bad pipe weld), not the cost to tear out and redo your own defective pipe weld itself.'
      },
      {
        q: 'What is excluded from every standard CGL policy?',
        a: 'Auto accidents (requires BAP), employee injuries (requires Workers\' Comp), professional design advice (requires E&O), pollution, and intentional acts.'
      }
    ]
  },

  // =========================================================================
  // 9. PROFESSIONAL LIABILITY (E&O)
  // =========================================================================
  {
    slug: 'pc-liability-professional-eo',
    title: 'Professional Liability (E&O): Claims-Made Guide',
    metaDesc: 'Understand Professional Liability (E&O, Malpractice, Tech E&O, D&O): Claims-Made triggers, Retroactive Dates, Tail ERP, Hammer Clause & limits.',
    h1: 'Professional Liability (E&amp;O): Claims-Made Mechanics',
    eyebrow: 'Liability Branch • Professional E&O Deep-Dive',
    heroLead: 'Standard CGL excludes pure financial loss caused by flawed advice, missed deadlines, software bugs, or diagnostic mistakes. Professional Liability—also called Errors & Omissions (E&O) or Malpractice—fills that gap.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Model Business Risk',
    sceneIcon: '🩺',
    sceneTag: 'Claims-Made Policy',
    sceneTitle: 'E&O Contract Mechanics',
    scenePoints: [
      '<strong>Pure Financial Loss:</strong> Covers economic harm without bodily injury',
      '<strong>Retroactive Date:</strong> Anchors coverage for historical client work',
      '<strong>Tail / ERP:</strong> Extends reporting window after retirement or sale',
      '<strong>Hammer Clause:</strong> Shares settlement risk if you refuse insurer advice'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Liability', slug: 'pc-liability-insurance' },
      { label: 'Professional (E&O)', slug: 'pc-liability-professional-eo' }
    ],
    switcherLinks: liabilitySwitcher,
    tables: [
      {
        title: 'Who Needs Professional Liability (E&amp;O) &amp; Specialty Variants',
        intro: 'Any firm paid for specialized expertise, design, code, or fiduciary judgment faces E&O exposure excluded by CGL.',
        headers: ['Policy Type', 'Target Professions', 'Common Allegations Covered'],
        rows: [
          ['Errors &amp; Omissions (E&amp;O)', 'Consultants, Insurance Agents, Real Estate Brokers, CPAs', 'Missed statutory filing, undisclosed easement, negligent advice causing client financial loss.'],
          ['Technology E&amp;O (Tech E&amp;O)', 'SaaS Platforms, MSPs, Software Developers', 'Code defect crashes client billing system, missed SLA uptime guarantee, failure to prevent third-party breach.'],
          ['Medical Malpractice', 'Physicians, Surgeons, Clinics, Nurses', 'Misdiagnosis, surgical error, medication dosage mistake causing patient injury or wrongful death.'],
          ['Architects &amp; Engineers (A&amp;E)', 'Civil/Structural Engineers, Architects', 'Load calculation error, blueprint defect causing construction delay or structural cracking.'],
          ['Directors &amp; Officers (D&amp;O)', 'Corporate Boards, Startups, Nonprofits', 'Shareholder derivative suits, fiduciary breach, misrepresentation in fundraising or M&amp;A.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Retroactive Date &amp; Extended Reporting Period (Tail)',
        tag: 'Claims-Made Lifelines',
        wording: 'This policy applies only to a Wrongful Act that occurs on or after the Retroactive Date and for which a Claim is first made and reported during the Policy Period or Extended Reporting Period.',
        plain: 'Never let an E&O Retroactive Date reset when switching insurers—keep "Full Prior Acts" or your original start date. And when retiring or closing a business, buy a 1–5 year Tail (ERP) so old clients can\'t sue you uncovered.'
      },
      {
        term: 'Consent-to-Settle / Hammer Clause (80/20 vs. Soft)',
        tag: 'Settlement Control',
        wording: 'If the insured refuses to consent to any settlement recommended by the Insurer, liability for defense and indemnity shall be limited to the settlement amount plus 80% of excess costs.',
        plain: 'To protect your reputation, many E&O policies let you refuse a settlement—but a strict "Hammer Clause" shifts remaining legal costs onto you if the final verdict turns out worse than the insurer\'s proposed settlement.'
      }
    ],
    ratingFactors: {
      title: 'E&amp;O Rating Factors &amp; Jurisdictional Drivers',
      intro: 'Underwriters price E&O around professional discipline, fee size, contract limitations, and regional malpractice caps.',
      factors: [
        {
          name: 'Profession &amp; Specialized Engagement',
          impact: 'High',
          detail: 'Neurosurgery, structural high-rise engineering, and M&A securities law carry vastly higher severity curves than residential staging or bookkeeping.',
          locationNote: 'Medical malpractice rates fluctuate sharply based on state noneconomic damage caps (e.g., CA MICRA vs. uncapped states).'
        },
        {
          name: 'Annual Billable Revenue &amp; Project Cap',
          impact: 'High',
          detail: 'Rates scale with gross fees and the largest single client contract size—often requiring Limitation of Liability clauses in client MSAs.',
          locationNote: 'Enterprise B2B contracts routinely mandate $2M–$5M Tech E&O + Cyber combined limits.'
        },
        {
          name: 'Step-Rate Maturation (Years 1 to 5)',
          impact: 'Med',
          detail: 'Claims-Made policies look cheap in Year 1 ("first-year discount") because the prior-acts window is zero, then "step up" annually until Year 5 ("mature rate").',
          locationNote: 'Budget for Year 3–5 mature pricing when launching a new consulting or medical practice.'
        }
      ]
    },
    scenario: {
      title: 'The Retroactive Date Reset Trap When Switching Carriers',
      setup: 'An accounting firm carried E&O since 2021, then switched insurers in 2026 to save $900/year—accidentally accepting a new 2026 Retroactive Date instead of preserving 2021 Prior Acts. Months later, a client sues over a 2023 tax-filing error.',
      outcome: 'The 2021–2025 insurer denies the claim because the Claims-Made policy expired; the 2026 insurer denies it because the act occurred before the 2026 Retroactive Date. Always audit the Retroactive Date before switching Claims-Made policies.'
    },
    faqs: [
      {
        q: 'What are "Burning Limits" (Defense Within Limits) in E&O?',
        a: 'Unlike CGL where defense costs are paid in addition to policy limits, many E&O policies deduct attorney fees directly from your $1M limit—meaning $400,000 in legal fees leaves only $600,000 to settle the claim.'
      },
      {
        q: 'Do I need both CGL and E&O?',
        a: 'Yes if you visit clients or operate an office AND give advice/deliver professional services. CGL covers bodily injury/slip-and-fall; E&O covers financial damages from professional mistakes.'
      }
    ]
  },

  // =========================================================================
  // 10. PRODUCT LIABILITY
  // =========================================================================
  {
    slug: 'pc-liability-product',
    title: 'Product Liability: Strict Liability & Supply Chain',
    metaDesc: 'Learn Product Liability insurance: strict liability vs. negligence, 3 defect theories, CG 20 15 Vendor endorsements, recall exclusions & rating.',
    h1: 'Product Liability: Defects, Strict Liability &amp; Vendors',
    eyebrow: 'Liability Branch • Product Liability Deep-Dive',
    heroLead: 'Any business that designs, manufactures, imports, wholesales, or even puts its private-label brand on a physical product can be sued under Strict Liability if that item harms a consumer.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Check Commercial Coverage',
    sceneIcon: '📦',
    sceneTag: 'Supply Chain Tort',
    sceneTitle: 'Product Exposure & Defenses',
    scenePoints: [
      '<strong>Strict Liability:</strong> Plaintiff need not prove carelessness—only a defect',
      '<strong>3 Defect Claims:</strong> Manufacturing, Design &amp; Failure to Warn',
      '<strong>Importers = Manufacturers:</strong> US importers inherit foreign factory liability',
      '<strong>Recall Exclusion:</strong> Base CGL excludes recall costs (separate rider needed)'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Liability', slug: 'pc-liability-insurance' },
      { label: 'Product Liability', slug: 'pc-liability-product' }
    ],
    switcherLinks: liabilitySwitcher,
    tables: [
      {
        title: 'The 3 Legal Defect Theories in Product Liability Claims',
        intro: 'Even if a factory follows every quality check, product lawsuits succeed under one of three common-law theories.',
        headers: ['Defect Category', 'What Went Wrong', 'Real Product Claim Example'],
        rows: [
          ['Manufacturing Defect', 'A single batch or unit deviated from its intended safe blueprint during assembly.', 'A lithium battery pack arrives with an internal weld burr that overheats and ignites a living room sofa.'],
          ['Design Defect', 'The entire product blueprint is unreasonably dangerous even when built flawlessly.', 'A ladder hinge collapses under normal rated weight because the aluminum gauge specified in CAD is too thin.'],
          ['Marketing / Failure to Warn', 'Product lacks adequate safety instructions, choking warnings, or hazard labels.', 'A high-powered chemical cleaner omits ventilation warnings, causing permanent lung injury to a user.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Additional Insured — Vendors (ISO CG 20 15)',
        tag: 'Retail Distribution Requirement',
        wording: 'Coverage applies to the vendor shown in the Schedule, but only with respect to bodily injury or property damage arising out of your products distributed in the regular course of the vendor\'s business.',
        plain: 'Big-box retailers and Amazon FBA require suppliers to attach CG 20 15 so the manufacturer\'s policy defends the retailer if a defective product hurts a shopper.'
      },
      {
        term: 'Recall of Products Exclusion (Exclusion n)',
        tag: 'Major Product Gap',
        wording: 'Damages claimed for any loss, cost, or expense incurred for the loss of use, withdrawal, recall, inspection, repair, or disposal of your product are excluded.',
        plain: 'If a faulty sensor forces you to recall 100,000 units from shelves, standard CGL pays ZERO toward shipping, refunding, or destroying the recalled batch—only a standalone Product Recall policy covers first-party recall expense.'
      }
    ],
    ratingFactors: {
      title: 'Product Liability Rating &amp; Jurisdiction Factors',
      intro: 'Underwriters price product policies based on revenue, end-use hazard, quality control, and manufacturing origin.',
      factors: [
        {
          name: 'End-Use Industry &amp; Consumer Vulnerability',
          impact: 'High',
          detail: 'Infant gear, medical implants, automotive brakes, nutritional supplements, and lithium batteries pay drastically higher rates than cardboard boxes or ceramic mugs.',
          locationNote: 'FDA/CPSC-regulated classes frequently move out of standard BOPs into dedicated E&amp;S Products policies.'
        },
        {
          name: 'Foreign Manufacturing &amp; "Importer" Status',
          impact: 'High',
          detail: 'When a US ecommerce seller imports unbranded electronics from overseas, US courts treat the domestic importer as the legal manufacturer because foreign factories are often unreachable.',
          locationNote: 'Carriers verify ISO 9001 factory audits, UL/CE testing certificates, and vendor hold-harmless agreements.'
        },
        {
          name: 'Annual Gross Sales &amp; Territory Jurisdiction',
          impact: 'Med',
          detail: 'Rated per $1,000 of product revenue; US-wide distribution costs several times more than regional or non-US sales due to US jury verdicts and discovery expense.',
          locationNote: 'State strict-liability rules (Restatement Second vs Third of Torts) shift how design-defect defenses operate.'
        }
      ]
    },
    scenario: {
      title: 'Private-Label Ecommerce Importer Strict Liability',
      setup: 'A US kitchen brand private-labels electric pressure cookers manufactured overseas and sells them nationwide. One unit\'s lid seal fails under pressure, causing severe burns ($450,000 claim).',
      outcome: 'Because the US brand is in the domestic chain of commerce and put its name on the box, the plaintiff sues the US brand under Strict Liability. Only Products-Completed Operations coverage under CGL (or standalone Product Liability) defends and pays—excluding recall costs of remaining inventory.'
    },
    faqs: [
      {
        q: 'Is Product Liability separate from CGL or included inside it?',
        a: 'For most standard businesses, Product Liability is included inside the CGL Products-Completed Operations section. High-hazard products (pharmaceuticals, firearms, aircraft parts, supplements, lithium batteries) require standalone Product Liability.'
      },
      {
        q: 'What is a Batch Clause in Product Liability?',
        a: 'A Batch Clause bundles thousands of identical injury claims caused by one shared design or batch defect into a single Occurrence—preventing multiple per-occurrence limits from stacking, though it also applies only one deductible.'
      }
    ]
  },

  // =========================================================================
  // 11. EMPLOYER'S LIABILITY & WORKERS' COMP
  // =========================================================================
  {
    slug: 'pc-liability-employers-workers-comp',
    title: "Employer's Liability &amp; Workers' Comp Guide (2026)",
    metaDesc: "Master Workers' Compensation & Employer's Liability: Exclusive Remedy, Part One vs Part Two ($100k/$500k/$100k), Stop-Gap states, NCCI codes & EMR.",
    h1: "Employer's Liability &amp; Workers' Compensation (Parts 1 &amp; 2)",
    eyebrow: 'Liability Branch • Workplace Injury Deep-Dive',
    heroLead: 'Every employer faces workplace injury risk. Standard Workers\' Compensation policies contain two vital parts: Part One pays statutory no-fault benefits to injured staff, while Part Two (Employer\'s Liability) defends rare workplace lawsuits outside the statutory system.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Estimate Commercial Cost',
    sceneIcon: '👷',
    sceneTag: 'Part 1 + Part 2',
    sceneTitle: 'Workplace Injury Structure',
    scenePoints: [
      '<strong>Exclusive Remedy:</strong> Employees trade lawsuit rights for fast no-fault pay',
      '<strong>Part One (WC):</strong> Unlimited statutory medical + lost wages',
      '<strong>Part Two (EL):</strong> Tort defense ($100k / $500k / $100k defaults)',
      '<strong>Stop-Gap States:</strong> OH, WA, WY &amp; ND use state funds + CGL Stop-Gap'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Liability', slug: 'pc-liability-insurance' },
      { label: "Employer's & Workers' Comp", slug: 'pc-liability-employers-workers-comp' }
    ],
    switcherLinks: liabilitySwitcher,
    tables: [
      {
        title: 'Part One (Workers\' Comp) vs. Part Two (Employer\'s Liability)',
        intro: 'Why a single policy carries two distinct coverages—and why Part Two has dollar caps while Part One is statutory.',
        headers: ['Feature', 'Part One: Workers\' Compensation', 'Part Two: Employer\'s Liability'],
        rows: [
          ['Legal Basis', 'No-fault statutory benefit schedule set by each state legislature ("Grand Bargain" / Exclusive Remedy).', 'Tort/negligence lawsuits brought against the employer outside or alongside statutory WC.'],
          ['Policy Limits', 'Statutory (No dollar cap on required medical care; wage indemnity follows state formulas).', 'Standard defaults: $100,000 Each Accident / $500,000 Disease-Policy Limit / $100,000 Disease-Each Employee (upgradable to $1M).'],
          ['What Triggers It?', 'Any injury or occupational disease arising out of and in the course of employment.', 'Third-party-over suits (machinery maker sues employer for indemnity), loss of consortium by spouse, dual capacity.'],
          ['Monopolistic State Rule', 'In OH, WA, WY, and ND, employers MUST buy Part One directly from the state fund.', 'State funds exclude Part Two—businesses operating in those 4 states must add "Stop-Gap" Employer\'s Liability onto their CGL!']
        ]
      }
    ],
    wordings: [
      {
        term: 'Exclusive Remedy Doctrine',
        tag: 'Workers Comp Bargain',
        wording: 'The benefits prescribed by the Workers Compensation Act shall be the sole and exclusive remedy of the employee against the employer for accidental injury in the course of employment.',
        plain: 'In exchange for employers paying medical bills and ~66.7% lost wages automatically regardless of employee fault, employees generally surrender the right to sue their employer in civil court for pain and suffering.'
      },
      {
        term: 'Other States Insurance (Part Three — 3.A vs. 3.C)',
        tag: 'Multi-State Compliance',
        wording: 'Part Three applies if work begins in any state listed in Item 3.C after the effective date, provided you notify us within 30 days.',
        plain: 'If a Texas crew temporarily travels to work in Florida or California, listing states in Item 3.C prevents catastrophic statutory non-compliance fines—except monopolistic states (OH, WA, WY, ND), which never accept private 3.C coverage.'
      }
    ],
    ratingFactors: {
      title: 'Workers\' Comp Rating Formula &amp; State Dependencies',
      intro: 'Premium = (Payroll / 100) &times; NCCI Class Rate &times; Experience Modification Factor (EMR) &times; State/Schedule Credits.',
      factors: [
        {
          name: 'NCCI / State Bureau Class Codes (4-Digit)',
          impact: 'High',
          detail: 'Assigns rate per $100 of payroll by job hazard: Clerical Office (Code 8810) may cost $0.15–$0.35 per $100, while Roofing (Code 5551) can exceed $15–$35 per $100.',
          locationNote: 'Independent bureaus govern CA (WCIRB), NY (NYCIRB), PA, DE, NJ, MA, MI, WI, MN &amp; TX rules.'
        },
        {
          name: 'Experience Modification Rate (EMR / e-Mod)',
          impact: 'High',
          detail: 'Compares your firm\'s 3-year claim frequency &amp; severity against industry peers (1.00 = average; 0.75 = 25% discount; 1.35 = 35% surcharge and bid disqualification).',
          locationNote: 'Frequency of small medical-only claims often impacts EMR more severely than a single freak severe accident.'
        },
        {
          name: 'State Statutory Mandate &amp; Texas Opt-Out',
          impact: 'High',
          detail: '49 states require coverage starting at 1–5 employees. Texas uniquely allows private employers to be "Non-Subscribers" (forfeiting Exclusive Remedy defense!).',
          locationNote: 'Operating in OH, WA, WY, or ND requires registering with the state monopolistic fund AND buying Stop-Gap.'
        }
      ]
    },
    scenario: {
      title: 'The Third-Party-Over Employer\'s Liability Lawsuit',
      setup: 'A warehouse worker loses two fingers in a conveyor belt whose safety guard had been removed by the supervisor. After collecting Part One Workers\' Comp benefits, the worker sues the conveyor manufacturer for Product Liability.',
      outcome: 'The conveyor manufacturer then files a "third-party-over" indemnity lawsuit against the warehouse employer for removing the safety guard. Part Two Employer\'s Liability steps in to defend the employer and pay up to its $500k–$1M limit (plus Commercial Umbrella excess).'
    },
    faqs: [
      {
        q: 'Which four states are Monopolistic Workers\' Compensation states?',
        a: 'Ohio, Washington, Wyoming, and North Dakota require businesses with employees there to buy Part One Workers\' Compensation from the state-run fund—and obtain Part Two via a CGL Stop-Gap endorsement.'
      },
      {
        q: 'Why does a 0.80 EMR win commercial construction bids?',
        a: 'General contractors often bar subcontractors with EMRs above 1.00 or 1.15 because high EMR signals poor jobsite safety—and a 0.80 EMR lowers direct payroll insurance cost by 20%.'
      }
    ]
  },

  // =========================================================================
  // 12. SPECIALTY & OTHERS OVERVIEW
  // =========================================================================
  {
    slug: 'pc-specialty-insurance',
    title: 'Specialty P&C: Marine, Aviation, BI & Cyber Guide',
    metaDesc: 'Explore Specialty P&C lines: Admitted vs. E&S Surplus markets, Ocean & Inland Marine, Aviation, Business Interruption, Travel, Cyber & Umbrella.',
    h1: 'Specialty P&amp;C Lines: Mobile, Catastrophic &amp; Financial Risks',
    eyebrow: 'Branch 4 • Specialty & Other Lines Track',
    heroLead: 'Standard Homeowners, Auto, and CGL forms break down when assets move across oceans and skies, when a fire halts factory cash flow, or when ransomware freezes servers. Specialty P&C fills every high-severity gap.',
    primaryToolHref: '/carrier-solvency-naic-ratings',
    primaryToolLabel: 'Check E&S & Carrier Ratings',
    sceneIcon: '🌐',
    sceneTag: 'Specialty & E&S',
    sceneTitle: 'Specialty P&C Pillars (4 Sub-Lines)',
    scenePoints: [
      '<strong>Marine (Ocean/Inland):</strong> Ships, freight &amp; mobile jobsite equipment',
      '<strong>Aviation / Aircraft:</strong> Hulls, passenger sublimits &amp; hangarkeepers',
      '<strong>Business Interruption:</strong> Lost net income + extra recovery expense',
      '<strong>Travel, Cyber &amp; Excess:</strong> Ransomware, evacuation &amp; $5M+ umbrellas'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Specialty Lines', slug: 'pc-specialty-insurance' }
    ],
    switcherLinks: specialtySwitcher,
    subSection: {
      title: 'Explore All 4 Specialty &amp; Time-Element Sub-Lines',
      intro: 'Select a specialty discipline to inspect policy forms, exclusions, underwriting controls, and geographic/route rating factors.',
      cards: [
        {
          icon: '🚢',
          badge: 'Ocean &amp; Inland Floaters',
          title: 'Marine Insurance (Ocean &amp; Inland)',
          summary: 'Ocean Hull, Institute Cargo Clauses, P&amp;I, General Average, plus Inland Marine Contractors Equipment, Motor Truck Cargo, and Fine Arts.',
          slug: 'pc-specialty-marine',
          cta: 'Marine Guide'
        },
        {
          icon: '✈️',
          badge: 'FAA Part 91 / 135',
          title: 'Aircraft &amp; Aviation Insurance',
          summary: 'Ground vs. In-Flight Hull coverage, per-seat passenger liability limits, Hangarkeepers legal liability, and pilot-hour/IFR rating factors.',
          slug: 'pc-specialty-aviation',
          cta: 'Aviation Guide'
        },
        {
          icon: '📉',
          badge: 'ISO CP 00 30',
          title: 'Business Interruption (Time Element)',
          summary: 'Covers lost Net Income + Continuing Expenses during Period of Restoration, Extra Expense, Civil Authority, and Contingent Supply Chain (CBI).',
          slug: 'pc-specialty-business-interruption',
          cta: 'Business Interruption'
        },
        {
          icon: '🛡️',
          badge: 'Travel • Cyber • Umbrella',
          title: 'Travel, Cyber &amp; Excess Specialty',
          summary: 'Trip cancellation/evacuation, First/Third-Party Cyber with MFA/EDR rules, and Follow-Form vs. True Umbrella excess liability layers.',
          slug: 'pc-specialty-travel-cyber',
          cta: 'Travel, Cyber & Excess'
        }
      ]
    },
    tables: [
      {
        title: 'Admitted Standard Market vs. Excess &amp; Surplus (E&amp;S) Market',
        intro: 'Specialty P&C relies heavily on Surplus Lines carriers (like Lloyd\'s syndicates, Lexington, or Markel E&S) for unique, coastal, or emerging risks.',
        headers: ['Feature', 'Admitted Carrier (Standard)', 'Non-Admitted / E&amp;S (Surplus Lines)'],
        rows: [
          ['Rate &amp; Form Approval', 'State DOI approves every rate filing and policy wording strictly in advance.', 'Freedom of rate and manuscript wording to insure bespoke, hazardous, or emerging risks rapidly.'],
          ['State Guaranty Fund', 'Backed by State Guaranty Association (up to statutory cap) if the insurer goes insolvent.', 'NOT backed by State Guaranty Fund—making AM Best "A" or higher solvency checks mandatory!'],
          ['Taxes &amp; Stamping', 'Included in standard state premium structures.', 'Requires Surplus Lines Broker license, diligent-search affidavits, and state stamping taxes (2%–5%).'],
          ['Typical Risks Placed', 'Standard homes, clean autos, main-street offices, standard CGL.', 'Coastal CAT wind, startups, cannabis, aviation fleets, marine hull, tough product liability.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Manuscript Policy vs. ISO Standard Form',
        tag: 'Specialty Drafting',
        wording: 'Coverage terms, definitions, and exclusions tailored specifically for the named risk rather than pre-printed ISO bureau filings.',
        plain: 'In specialty Marine, Cyber, and Aviation, no two insurers use identical forms—brokers must read every definition and sublimit line-by-line instead of assuming standard ISO wording.'
      }
    ],
    scenario: {
      title: 'Why Specialty Policies Prevent Billion-Dollar Blind Spots',
      setup: 'A mid-sized manufacturer insures its warehouse for $8M under standard Property and CGL, skipping Inland Marine, Cyber, and Business Interruption to save budget. A ransomware attack locks shipping terminals for 18 days while a hurricane floods a supplier port.',
      outcome: 'Standard Property and CGL exclude both non-physical cyber shutdowns and external port/supply-chain losses. Pairing standalone Cyber + Business Interruption + Contingent BI + Ocean Cargo bridges every single gap.'
    },
    faqs: [
      {
        q: 'Why does "Inland Marine" cover construction bulldozers and art on land?',
        a: 'Historically, marine underwriters expanded inland to insure bridges, tunnels, rail cargo, and portable equipment before standard property forms allowed off-premises coverage—creating the Nation-Wide Marine Definition.'
      },
      {
        q: 'Is an E&S Surplus Lines insurer safe to buy from?',
        a: 'Yes, provided the carrier holds an AM Best Financial Strength Rating of "A-" (Excellent) or better. Many E&S carriers are subsidiaries of massive Fortune 500 insurers—they simply use surplus-lines paper for pricing flexibility.'
      }
    ]
  },

  // =========================================================================
  // 13. MARINE (OCEAN & INLAND)
  // =========================================================================
  {
    slug: 'pc-specialty-marine',
    title: 'Marine Insurance: Ocean Cargo, Hull & Floaters',
    metaDesc: 'Deep-dive into Marine P&C: Ocean Hull, Cargo Clauses A/B/C, General Average, Incoterms FOB/CIF, plus Inland Marine Builders Risk & Equipment.',
    h1: 'Marine Insurance: Ocean Cargo, P&amp;I &amp; Inland Marine',
    eyebrow: 'Specialty Branch • Ocean & Inland Marine',
    heroLead: 'Marine is the oldest branch of P&C insurance. Today it splits into Ocean Marine (international ships, containers, and maritime liability) and Inland Marine (mobile tools, transit freight, fine art, and buildings under construction).',
    primaryToolHref: '/calculator-boat',
    primaryToolLabel: 'Launch Watercraft Estimator',
    sceneIcon: '🚢',
    sceneTag: 'Ocean & Inland',
    sceneTitle: 'Marine Architecture',
    scenePoints: [
      '<strong>Ocean Hull &amp; Machinery:</strong> Vessels &amp; marine propulsion',
      '<strong>Ocean Cargo (ICC A/B/C):</strong> Containerized imports &amp; exports',
      '<strong>Protection &amp; Indemnity (P&amp;I):</strong> Crew injury, oil spill &amp; collision',
      '<strong>Inland Floaters:</strong> Equipment, Motor Truck Cargo, Builders Risk'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Specialty', slug: 'pc-specialty-insurance' },
      { label: 'Marine Insurance', slug: 'pc-specialty-marine' }
    ],
    switcherLinks: specialtySwitcher,
    tables: [
      {
        title: '1. Ocean Marine vs. Inland Marine Coverage Lines',
        intro: 'Both insure property in motion or instrumentalities of transportation—differing by blue-water maritime law vs. domestic overland logistics.',
        headers: ['Marine Segment', 'Policy / Form Name', 'What It Covers &amp; Key Risk'],
        rows: [
          ['Ocean Marine', 'Hull &amp; Machinery (H&amp;M)', 'Physical damage to commercial vessels, tugs, barges, and yachts caused by perils of the sea, stranding, or collision.'],
          ['Ocean Marine', 'Ocean Cargo (ICC A / B / C)', 'Global shipping containers from warehouse-to-warehouse. Clause A is All-Risk; Clause C covers major casualties only.'],
          ['Ocean Marine', 'Protection &amp; Indemnity (P&amp;I)', 'Maritime third-party liability: crew illness/injury (Jones Act), pollution cleanup, wreck removal, and cargo legal liability.'],
          ['Inland Marine', 'Contractors Equipment Floater', 'Bulldozers, excavators, cranes, and portable tools moving between jobsites—plus rented equipment coverage.'],
          ['Inland Marine', 'Motor Truck Cargo (MTC)', 'Legal liability of trucking carriers for customers\' freight damaged, burned, or stolen in transit.'],
          ['Inland Marine', 'Bailee\'s Customers &amp; Fine Arts', 'Protects property of others in your care (dry cleaners, repair shops, jewelers) or high-value scheduled collections worldwide.']
        ]
      }
    ],
    wordings: [
      {
        term: 'General Average (Maritime Law Principle)',
        tag: 'Ancient Maritime Rule',
        wording: 'When any extraordinary sacrifice or expenditure is intentionally made for the common safety of ship and cargo, all surviving interests contribute proportionally.',
        plain: 'If a cargo ship catches fire and firefighters flood the hold—saving the vessel and 80% of containers while destroying 20%—EVERY container owner (including unscathed ones!) must post a cash General Average bond before their cargo is released, unless insured.'
      },
      {
        term: 'Incoterms Risk Transfer (FOB vs. CIF)',
        tag: 'Trade Contract Trap',
        wording: 'Under FOB, risk of loss transfers from seller to buyer once goods pass onboard the vessel at the port of loading; under CIF, seller procures minimum Clause C insurance.',
        plain: 'Exporters and importers frequently discover neither side insured an ocean container when shipping terms change mid-voyage. Buying your own Warehouse-to-Warehouse Clause A Cargo policy closes the gap.'
      }
    ],
    ratingFactors: {
      title: 'Marine Underwriting &amp; Route/Location Factors',
      intro: 'Marine premiums depend on trade lanes, vessel age, security controls, and weather seasons.',
      factors: [
        {
          name: 'Trade Route, Port Security &amp; Piracy Zones',
          impact: 'High',
          detail: 'Transits through conflict zones (Red Sea/Black Sea), high cargo-theft highway corridors (I-10/I-95 hubs), or tropical cyclone lanes incur war-risk and CAT surcharges.',
          locationNote: 'Unattended truck parking at unguarded highway rest stops triggers strict Target-Commodity Theft sublimits.'
        },
        {
          name: 'Commodity Fragility &amp; Packaging',
          impact: 'High',
          detail: 'Pharmaceuticals (cold-chain spoilage), high-value electronics, and machinery carry higher loss ratios than bulk steel coils or lumber.',
          locationNote: 'Temperature-controlled cargo requires reefer breakdown riders and dual digital logging.'
        }
      ]
    },
    scenario: {
      title: 'Why Every Importer Needs Cargo Insurance Even When Their Container Isn\'t Damaged',
      setup: 'A furniture importer has $200,000 of undamaged sofas aboard a 10,000-TEU container ship that runs aground and requires $40M in salvage tugs. The shipowner declares General Average.',
      outcome: 'Without Ocean Cargo coverage, the importer cannot pick up their undamaged sofas at Long Beach until wiring ~$45,000 cash as a General Average security deposit. With ICC Clause A Cargo coverage, the insurer posts the GA bond immediately.'
    },
    faqs: [
      {
        q: 'Does a standard Commercial Auto policy cover the freight inside my box truck?',
        a: 'No. Business Auto (CA 00 01) excludes property in your care, custody, or control. Hauling other people\'s goods requires Motor Truck Cargo; hauling your own tools requires an Inland Marine Equipment/Installation Floater.'
      },
      {
        q: 'What is the difference between Named Perils and All-Risk Ocean Cargo?',
        a: 'Institute Cargo Clauses (ICC) "C" covers only major disasters like sinking, fire, or collision; ICC "A" provides broad All-Risk coverage including theft, rough handling, and partial water damage unless excluded.'
      }
    ]
  },

  // =========================================================================
  // 14. AIRCRAFT & AVIATION
  // =========================================================================
  {
    slug: 'pc-specialty-aviation',
    title: 'Aviation & Aircraft Insurance: Hull & FAA Rules',
    metaDesc: 'Learn Aircraft & Aviation P&C: Ground vs. In-Flight Hull, passenger sublimits, Hangarkeepers, FAA Part 91/135/121, and pilot hour underwriting.',
    h1: 'Aircraft &amp; Aviation Insurance: Hull, Liability &amp; Pilot Rating',
    eyebrow: 'Specialty Branch • Aviation Deep-Dive',
    heroLead: 'Every standard Auto, Home, and CGL policy excludes aircraft. Aviation insurance uses specialized Agreed-Value Hull wording, per-passenger sublimits, and strict Open Pilot Warranty clauses tied directly to FAA ratings.',
    primaryToolHref: '/pc-specialty-insurance',
    primaryToolLabel: 'Compare Specialty Lines',
    sceneIcon: '✈️',
    sceneTag: 'FAA 91 / 135',
    sceneTitle: 'Aviation Policy Components',
    scenePoints: [
      '<strong>Agreed Value Hull:</strong> Ground-only, taxiing, or full In-Flight',
      '<strong>Passenger Sublimits:</strong> e.g. $1M Total / $100k per passenger seat',
      '<strong>Open Pilot Warranty:</strong> Exact minimum PIC hours &amp; ratings required',
      '<strong>Hangarkeepers:</strong> Bailee coverage for FBOs &amp; repair hangars'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Specialty', slug: 'pc-specialty-insurance' },
      { label: 'Aviation Insurance', slug: 'pc-specialty-aviation' }
    ],
    switcherLinks: specialtySwitcher,
    tables: [
      {
        title: 'Core Aviation Coverages &amp; Operational Tiers',
        intro: 'Aviation policies separate physical hull risk across flight phases and scale liability by FAA operational certificate.',
        headers: ['Coverage / Tier', 'What It Protects', 'Underwriting Rule &amp; Key Distinction'],
        rows: [
          ['Hull — All-Risk Ground &amp; Flight', 'Aircraft airframe, avionics, engines on the ground and airborne.', 'Written on an Agreed Value basis (eliminating depreciation disputes) with separate In-Motion vs. Not-in-Motion deductibles.'],
          ['Hull — Not In Motion', 'Hangared, parked, or undergoing maintenance only.', 'Zero flight coverage—used by museum aircraft, restorations, or seasonal grounding.'],
          ['Aviation Liability (With/Without Passengers)', 'Third-party ground property/injury + injured passengers onboard.', 'Often structured as "$1,000,000 Smooth" (no per-seat cap) vs. "$1M / $100k per passenger" (caps each seat at $100k).'],
          ['Hangarkeepers Legal Liability', 'FBOs, flight schools &amp; MRO repair mechanics.', 'Covers customer aircraft damaged while parked inside your hangar or towed on the ramp.'],
          ['Commercial Drone / UAS (Part 107)', 'Commercial photography, roof inspection &amp; ag drones.', 'Covers hull + third-party BI/PD and optional privacy/trespass endorsements during FAA Part 107 flights.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Open Pilot Warranty (Named Pilot Clause)',
        tag: 'Strict Flight Condition',
        wording: 'Coverage applies only while the aircraft is operated in flight by pilots meeting the minimum Total Time, Time-in-Type, and Instrument Rating hours specified.',
        plain: 'If a non-approved low-hour friend flies your Cirrus or Cessna and crashes on landing—even if the crash was due to mechanical failure—breaching the Pilot Warranty can void Hull and Liability recovery!'
      },
      {
        term: 'Smooth Limits vs. Per-Passenger Sublimit',
        tag: 'High-Severity Gap',
        wording: 'Limit of Liability: $1,000,000 each occurrence, subject to $100,000 each passenger.',
        plain: 'In a 4-seat plane, a $100k per-passenger sublimit caps recovery for an injured friend at $100,000 even on a "$1M policy." Experienced brokers insist on "Smooth" limits with zero per-seat sublimit.'
      }
    ],
    ratingFactors: {
      title: 'Aviation Rating Factors &amp; Hangar Location Dependencies',
      intro: 'Pilot proficiency and airport catastrophe exposure dominate aircraft insurance pricing.',
      factors: [
        {
          name: 'Pilot Total Hours, Time-in-Type &amp; IFR',
          impact: 'High',
          detail: 'Instrument-rated pilots (IFR) with 500+ total hours and annual simulator recurrent training earn 25%–50% lower hull rates than student/low-time pilots transitioning to retractable gear or turbines.',
          locationNote: 'Age-70+ pilot transitions require annual third-class medicals and dual checkout sign-offs.'
        },
        {
          name: 'FAA Use: Part 91 vs. Part 135 Charter',
          impact: 'High',
          detail: 'Private/business transport (Part 91) rates far lower than commercial air-taxi charter (Part 135) or flight instruction schools (high student landing gear wear).',
          locationNote: 'Carriers verify FAA maintenance logbooks, airworthiness directives (ADs), and annual inspections.'
        },
        {
          name: 'Hangar Protection &amp; Hail/Wind Geography',
          impact: 'Med',
          detail: 'Fully enclosed steel hangars cut wind/hail ground premiums substantially compared to outdoor tie-downs on exposed ramps.',
          locationNote: 'Midwest hail belts and Gulf Coast hurricane airports trigger higher Not-in-Motion windstorm deductibles.'
        }
      ]
    },
    scenario: {
      title: 'Why Per-Passenger Sublimits Create Hidden Personal Exposure',
      setup: 'A business owner takes two clients in a 4-seat piston aircraft insured for "$1,000,000 / $100,000 per passenger." A rough emergency landing injures one client, resulting in $450,000 in orthopedic surgery and lost wages.',
      outcome: 'Because of the $100,000 per-seat cap, the insurer pays only $100,000 for that passenger—leaving the aircraft owner personally exposed for the remaining $350,000. Upgrading to "$1M or $2M Smooth" removes the per-seat bottleneck.'
    },
    faqs: [
      {
        q: 'Does my Personal Umbrella policy extend over my airplane?',
        a: 'Almost never. Standard Personal and Commercial Umbrella policies carry strict Aviation exclusions—excess aircraft liability must be purchased through a dedicated aviation insurer.'
      },
      {
        q: 'Does Hull insurance use Replacement Cost or Agreed Value?',
        a: 'Aviation Hull policies are almost universally written on an Agreed Value basis, locking in the payout value at policy inception (after deductible) rather than arguing depreciation after a crash.'
      }
    ]
  },

  // =========================================================================
  // 15. BUSINESS INTERRUPTION (TIME ELEMENT)
  // =========================================================================
  {
    slug: 'pc-specialty-business-interruption',
    title: 'Business Interruption (CP 00 30): Formula & CBI',
    metaDesc: 'Master Business Interruption (Time Element): Net Income + Continuing Expenses formula, Period of Restoration, Waiting Period, Extra Expense & CBI.',
    h1: 'Business Interruption (CP 00 30): Income &amp; Supply Chain',
    eyebrow: 'Specialty Branch • Time Element Deep-Dive',
    heroLead: 'Property insurance rebuilds burnt walls—Business Interruption (BI) replaces the profit and payroll cash flow lost during the 6–18 months it takes to rebuild. Learn the exact BI formula, triggers, and supply-chain extensions.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Model Business Interruption',
    sceneIcon: '📉',
    sceneTag: 'ISO CP 00 30',
    sceneTitle: 'Time Element Mechanics',
    scenePoints: [
      '<strong>Indemnity Formula:</strong> Net Income + Continuing Operating Expenses',
      '<strong>Physical Trigger:</strong> Requires direct physical loss from covered peril',
      '<strong>Period of Restoration:</strong> Ends when rebuild finishes + Extended BI',
      '<strong>CBI &amp; Civil Authority:</strong> Covers supplier fires &amp; police blockades'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Specialty', slug: 'pc-specialty-insurance' },
      { label: 'Business Interruption', slug: 'pc-specialty-business-interruption' }
    ],
    switcherLinks: specialtySwitcher,
    tables: [
      {
        title: 'Key Business Interruption &amp; Time-Element Coverages (CP 00 30)',
        intro: 'Time-element endorsements tailor recovery for manufacturing shutdowns, retail foot-traffic drops, and supplier bottlenecks.',
        headers: ['Coverage Component', 'What It Pays', 'Crucial Policy Rule'],
        rows: [
          ['Business Income (Net Profit + Fixed Costs)', 'Net income before tax that would have been earned, PLUS continuing rent, debt service, and key payroll.', 'Excludes variable expenses saved while closed (e.g., electricity or unpurchased raw food stock).'],
          ['Extra Expense', 'Surge costs to keep running temporarily (leasing generator, temporary warehouse, expedited air freight).', 'Paid even if it reduces total loss less than dollar-for-dollar when Extra Expense Without Business Income is selected.'],
          ['Extended Business Income', 'Covers lingering revenue dip AFTER reopening (typically 30–365 days) while customers return.', 'Default CP 00 30 includes 60 days; hospitality/retail often extends this to 180–365 days.'],
          ['Civil Authority', 'Lost income when police/fire prohibit access to your unharmed store due to damage next door.', 'Requires physical damage at a nearby premise (typically within 1 mile) + 72-hour waiting period.'],
          ['Contingent Business Interruption (CBI)', 'Lost income when a key supplier or anchor customer suffers a fire/wind loss shutting down your sales.', 'Must name dependent properties (or blanket dependent coverage) and match covered perils.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Period of Restoration &amp; 72-Hour Waiting Period',
        tag: 'Timeline Boundary',
        wording: 'Period of Restoration begins 72 hours after the time of direct physical loss and ends on the date when the property should be repaired, rebuilt, or replaced with reasonable speed.',
        plain: 'BI coverage starts paying 3 days after a covered fire (a time deductible) and stops as soon as contractors reasonably finish rebuilding—even if your lease or customer ramp-up takes longer (unless Extended BI applies).'
      },
      {
        term: 'Physical Loss Requirement (Pandemic / Outage Trap)',
        tag: 'Coverage Trigger',
        wording: 'Suspension must be caused by direct physical loss of or damage to property at premises described in the Declarations by a Covered Cause of Loss.',
        plain: 'As confirmed in nationwide litigation, a government closure order or grid blackout without tangible physical damage at the insured site does not trigger standard CP 00 30 unless Utility Services Off-Premises Power is endorsed.'
      }
    ],
    ratingFactors: {
      title: 'Business Interruption Rating &amp; Location Dependencies',
      intro: 'Underwriters evaluate rebuild timelines, supply-chain choke points, and local permitting delays.',
      factors: [
        {
          name: 'Estimated Maximum Rebuild Duration (Months)',
          impact: 'High',
          detail: 'Custom CNC factories or historic urban buildings take 12–24 months to permit and rebuild—requiring 100% annual BI limits rather than 50% coinsurance.',
          locationNote: 'Major coastal cities and historic zoning boards routinely double municipal permit wait times.'
        },
        {
          name: 'Single-Source Supplier Concentration (CBI)',
          impact: 'High',
          detail: 'Businesses relying on one sole overseas factory or one port corridor carry severe Contingent BI bottlenecks.',
          locationNote: 'If a Tier-1 supplier sits in a seismic or typhoon zone, standard BI policies exclude CBI unless explicitly underwritten.'
        },
        {
          name: 'Utility Grid &amp; Infrastructure Exposure',
          impact: 'Med',
          detail: 'Spoilage-prone food plants and cold storage require Off-Premises Utility Services (Power/Water/Gas) Transmission Lines extensions.',
          locationNote: 'Overhead grid areas in hurricane/ice zones carry sublimits or longer waiting periods.'
        }
      ]
    },
    scenario: {
      title: 'Business Income Math During an 8-Month Restaurant Rebuild',
      setup: 'A restaurant generating $200,000/month in gross revenue ($60,000/mo net profit + $45,000/mo continuing lease/salaried managers, while saving $95,000/mo in food/hourly wages) suffers a kitchen grease fire requiring 8 months to rebuild.',
      outcome: 'Monthly indemnity = $60,000 Net Profit + $45,000 Continuing Expenses = $105,000/month &times; 8 months = $840,000 payout—plus 60–180 days of Extended Business Income while reservations recover after reopening.'
    },
    faqs: [
      {
        q: 'Does Business Interruption cover ordinary employee payroll?',
        a: 'Ordinary non-salaried hourly payroll is often limited to 90 days or excluded by endorsement unless you complete a Business Income Worksheet (CP 15 15) including full payroll.'
      },
      {
        q: 'What is the difference between Business Income and Extra Expense?',
        a: 'Business Income replaces lost net profit and fixed bills while closed; Extra Expense pays temporary surge costs (renting a pop-up space or rush shipping) specifically to stay open and avoid losing customers.'
      }
    ]
  },

  // =========================================================================
  // 16. TRAVEL, CYBER & EXCESS/UMBRELLA
  // =========================================================================
  {
    slug: 'pc-specialty-travel-cyber',
    title: 'Travel, Cyber & Excess Umbrella Specialty Guide',
    metaDesc: 'Master Travel P&C, Cyber Insurance (1st vs 3rd Party, MFA/EDR controls), and Excess/Umbrella Liability (Follow-Form, Underlying Schedule & SIR).',
    h1: 'Travel, Cyber &amp; Excess Umbrella Specialty Lines',
    eyebrow: 'Specialty Branch • Emerging & Excess Risks',
    heroLead: 'Rounding out Specialty P&C are three fast-growing protections: International Travel &amp; Evacuation, Commercial Cyber &amp; Ransomware, and Personal/Commercial Excess Umbrella policies that stack millions over underlying auto, home, and CGL limits.',
    primaryToolHref: '/calculator-travel',
    primaryToolLabel: 'Estimate Travel Protection',
    sceneIcon: '🛡️',
    sceneTag: 'Cyber • Travel • Excess',
    sceneTitle: 'Modern Specialty Stack',
    scenePoints: [
      '<strong>Travel P&amp;C:</strong> Trip cancellation, CFAR &amp; $250k+ med-evac',
      '<strong>Cyber Liability:</strong> Ransomware IR, extortion + GDPR/HIPAA fines',
      '<strong>Underwriting Controls:</strong> MFA, EDR &amp; immutable backups mandatory',
      '<strong>Excess / Umbrella:</strong> Stacks $1M–$25M over Auto/Home/CGL'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Specialty', slug: 'pc-specialty-insurance' },
      { label: 'Travel, Cyber & Excess', slug: 'pc-specialty-travel-cyber' }
    ],
    switcherLinks: specialtySwitcher,
    tables: [
      {
        title: 'Travel, Cyber &amp; Excess Umbrella Architecture Compared',
        intro: 'How each specialty contract fills exclusions hidden inside standard personal and commercial policies.',
        headers: ['Specialty Line', 'First-Party Benefits', 'Third-Party / Excess Benefits'],
        rows: [
          ['Travel Insurance', 'Pre-paid Trip Cancellation/Interruption, Delay, Lost Baggage, Optional Cancel For Any Reason (CFAR 75%).', 'Emergency Medical &amp; Air Ambulance Evacuation ($100k–$1M) abroad where domestic health plans/Medicare stop.'],
          ['Cyber Insurance', 'Forensic Incident Response, Ransomware Extortion, Data Recovery, System Business Interruption, Brickware.', 'Privacy lawsuits, PCI-DSS card fines, regulatory defense (HIPAA/GDPR/CCPA), and Media/Defamation claims.'],
          ['Excess / Umbrella Liability', 'None (purely third-party liability excess layer).', 'Drops down as excess ($1M–$25M+) over Auto, Home/CGL, and Employer\'s Liability—True Umbrella can even cover select gaps subject to an SIR.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Self-Insured Retention (SIR) vs. Deductible (Umbrella)',
        tag: 'Excess Trigger',
        wording: 'The insurer\'s obligation under Coverage B applies only in excess of the Retained Limit (SIR) shown in the Declarations when underlying coverage does not apply.',
        plain: 'When a True Umbrella "drops down" to cover a claim your base Auto/Home policy excluded (like worldwide libel), you pay the SIR ($10,000 typical) directly before the Umbrella pays dollar one.'
      },
      {
        term: 'Mandatory Cyber Security Warranty / Controls',
        tag: 'Cyber Binding Rule',
        wording: 'Applicant warrants Multi-Factor Authentication (MFA) is enforced on all remote access, cloud email, and privileged admin accounts.',
        plain: 'Modern cyber underwriters deny quotes—or apply 50% ransomware coinsurance penalties—unless you run MFA everywhere, Endpoint Detection &amp; Response (EDR), and offline immutable backups.'
      }
    ],
    ratingFactors: {
      title: 'Rating &amp; Geographic Factors for Travel, Cyber &amp; Excess',
      intro: 'Why destination healthcare costs, security posture, and underlying policy limits govern pricing.',
      factors: [
        {
          name: 'Travel Destination &amp; Traveler Age',
          impact: 'High',
          detail: 'Older travelers visiting remote regions or high-cost medical destinations (cruise ships, Alps, US inbound) pay substantially more for evacuation and medical caps.',
          locationNote: 'Pre-existing condition waivers typically require buying within 14–21 days of initial trip deposit.'
        },
        {
          name: 'Cyber Security Controls (MFA, EDR, Backups)',
          impact: 'High',
          detail: 'Strong MFA + EDR + tested immutable backups reduce cyber quotes by 30%–50% and unlock full ransomware extortion limits.',
          locationNote: 'Healthcare (HIPAA), fintech, and California (CCPA) operations face heavier regulatory notification penalties.'
        },
        {
          name: 'Underlying Policy Schedule Compliance (Umbrella)',
          impact: 'Med',
          detail: 'Umbrellas mandate underlying minimums (e.g., 250/500/100 Auto, $300k Home, $1M CGL)—any gap creates an uninsured "corridor" you pay personally.',
          locationNote: 'Teen drivers, pools, watercraft &gt;25 ft, and rental homes must all be scheduled onto the Umbrella.'
        }
      ]
    },
    scenario: {
      title: 'The Underlying Limit Gap on a Personal Umbrella',
      setup: 'A family buys a $2,000,000 Personal Umbrella requiring $300,000 underlying Auto Liability, then later lowers their Auto policy to 100/300/100 to save money. They cause a $900,000 severe injury crash.',
      outcome: 'The Auto policy pays $100,000; the Umbrella only attaches at $300,000—creating an unexpected $200,000 uninsured "gap corridor" out of the family\'s pocket! Always sync underlying Auto/Home/CGL limits with Umbrella attachment points.'
    },
    faqs: [
      {
        q: 'What is the difference between Follow-Form Excess and a True Umbrella?',
        a: 'Follow-Form Excess strictly mirrors the underlying CGL/Auto terms and only adds extra dollars. A True Umbrella can actually provide broader wording (such as worldwide coverage or personal injury) over an SIR when base policies exclude a risk.'
      },
      {
        q: 'Can Travel Insurance cover cancelling a trip just because I changed my mind?',
        a: 'Standard Trip Cancellation only reimburses covered reasons (illness, jury duty, severe storm, layoff). To cancel for any reason, you must add an optional CFAR ("Cancel For Any Reason") upgrade within 14–21 days of deposit, which usually reimburses 50%–75%.'
      }
    ]
  }
];
