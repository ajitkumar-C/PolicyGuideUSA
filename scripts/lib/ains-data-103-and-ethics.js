/**
 * AINS 103: Exploring Commercial Insurance (8 pages: Hub + 6 Assignments + 15-Q Quiz)
 * + Ethics 311 Study Guide (1 page) = 9 pages total
 */

const switcher103 = [
  { slug: 'ains-103', label: 'AINS 103 Hub' },
  { slug: 'ains-103-commercial-risk-landscape', label: '1. Business Risks' },
  { slug: 'ains-103-commercial-property', label: '2. Commercial Property' },
  { slug: 'ains-103-commercial-liability-cgl', label: '3. Commercial Liability' },
  { slug: 'ains-103-other-commercial-policies', label: '4. BAP, WC & Marine' },
  { slug: 'ains-103-small-business-bop-cpp', label: '5. BOP & CPP' },
  { slug: 'ains-103-evolving-commercial-roles', label: '6. Tech & Dev Map' },
  { slug: 'ains-103-practice-quiz', label: 'Practice Quiz' }
];

module.exports = [
  // 1. AINS 103 HUB
  {
    slug: 'ains-103',
    title: 'AINS 103 Free Study Guide: Commercial Insurance',
    metaDesc: 'Free AINS 103 study guide: Commercial Property (BPP/Coinsurance/BI), CGL CG 00 01, E&O, Business Auto, Workers Comp, BOP, InsurTech & Practice Quiz.',
    h1: 'AINS 103: Exploring Commercial Insurance (Study Guide)',
    eyebrow: 'The Institutes • AINS 103 Commercial Lines Concentration',
    heroLead: 'AINS 103 covers how businesses protect buildings, revenue streams, employee injuries, commercial fleets, products, and cyber assets—plus how automated underwriting and InsurTech platforms transform commercial insurance.',
    primaryToolHref: '/ains-103-commercial-risk-landscape',
    primaryToolLabel: 'Start Assignment 1',
    heroImg: 'pc-3d-liability.jpg',
    diagramImg: 'ains-diagram-103-hub.svg',
    sceneIcon: '🏭',
    sceneTag: 'AINS 103 • Commercial',
    sceneTitle: 'AINS 103 Core Assignments',
    scenePoints: [
      '<strong>Assignments 1–2:</strong> Commercial exposures, BPP, 80% Coinsurance &amp; BI',
      '<strong>Assignment 3:</strong> CGL (CG 00 01), Occurrence vs. Claims-Made, E&amp;O &amp; Cyber',
      '<strong>Assignment 4:</strong> Business Auto (Symbols), Workers\' Comp, Marine &amp; Aviation',
      '<strong>Assignments 5–6:</strong> Small Business BOP/CPP &amp; InsurTech / Dev Schema'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Before You Begin: How Commercial Insurance Differs Completely From Personal Lines',
        paragraphs: [
          'While every household buys nearly identical Auto and Homeowners templates, commercial risks range from a solo wedding photographer to an international lithium-battery manufacturer. No single pre-assembled policy can cover all businesses—so commercial underwriting splits protection into modular building blocks inside a <strong>Commercial Package Policy (CPP)</strong> or pre-bundles low-hazard storefronts inside a discounted <strong>Businessowners Policy (BOP)</strong>.',
          'Across 6 official assignments, <strong>AINS 103</strong> equips you to audit any company\'s four exposure quadrants (Property, Net Income, Personnel, Liability), compute Commercial Property 80% Coinsurance penalties, spot the difference between Occurrence CGL and Claims-Made E&amp;O/Cyber policies, master Business Auto Symbols 1–9 and Workers\' Compensation EMR math, and see how automated APIs, IoT sensors, and Guidewire/Duck Creek core platforms digitize modern commercial underwriting.'
        ],
        bullets: [
          '<strong>Standalone Rules You Must Memorize:</strong> Even the broadest Commercial Package Policy (CPP) or BOP <em>never</em> includes <strong>Workers\' Compensation</strong>—Workers\' Comp is always issued as a dedicated statutory policy.',
          '<strong>Exam Strategy (50 Qs / 65 Min):</strong> Expect calculation problems on Coinsurance &amp; EMR alongside scenario questions testing Occurence vs. Claims-Made triggers, CGL Additional Insured endorsements (CG 20 10 vs. CG 20 37), BAP Symbols, and BOP vs. CPP eligibility.'
        ]
      }
    ],
    subSection: {
      title: 'All 6 Official AINS 103 Assignments + Practice Exam',
      intro: 'Follow the exact 6-assignment sequence matching The Institutes AINS 103 exam outline.',
      cards: [
        { icon: '🧭', badge: 'Assignment 1', title: 'Why Do Businesses Need Insurance?', summary: 'The 4 commercial loss exposure quadrants: Property, Net Income (Time Element), Personnel &amp; Liability.', slug: 'ains-103-commercial-risk-landscape', cta: 'Assignment 1' },
        { icon: '🏢', badge: 'Assignment 2', title: "What's in a Commercial Property Policy?", summary: 'CP 00 10 BPP, Basic/Broad/Special Causes, 80% Coinsurance math, Ordinance/Law &amp; CP 00 30 Business Interruption.', slug: 'ains-103-commercial-property', cta: 'Assignment 2' },
        { icon: '⚖️', badge: 'Assignment 3', title: "What's in a Commercial Liability Policy?", summary: 'CGL CG 00 01 Coverages A/B/C, CG 20 10/20 37, Product Liability, E&amp;O Retroactive/Tail/Hammer &amp; Cyber MFA.', slug: 'ains-103-commercial-liability-cgl', cta: 'Assignment 3' },
        { icon: '🚛', badge: 'Assignment 4', title: 'What Other Policies Do Businesses Need?', summary: 'Business Auto Symbols 1–9, HNOA, MCS-90, Workers\' Comp Part 1 &amp; 2 (Stop-Gap/EMR), Marine &amp; Aviation.', slug: 'ains-103-other-commercial-policies', cta: 'Assignment 4' },
        { icon: '📦', badge: 'Assignment 5', title: 'Tailoring Coverage for Small Businesses (BOP/CPP)', summary: 'Businessowners Policy (BP 00 03) vs. Commercial Package Policy (CPP), Class Codes &amp; Premium Audits.', slug: 'ains-103-small-business-bop-cpp', cta: 'Assignment 5' },
        { icon: '💻', badge: 'Assignment 6', title: 'Evolving Commercial Roles &amp; Tech Map', summary: 'Automated UW, IoT/drones, predictive analytics &amp; PolicyCenter/ClaimCenter entity map for developers.', slug: 'ains-103-evolving-commercial-roles', cta: 'Assignment 6' }
      ]
    },
    tables: [
      {
        title: 'Commercial Package Architecture (How AINS 103 Ties Modules Together)',
        intro: 'Unlike a single personal policy, businesses assemble modular coverage parts.',
        headers: ['Exposure Domain', 'Core ISO Form / Policy', 'Primary Rating Basis'],
        rows: [
          ['Buildings &amp; Inventory', 'Commercial Property (CP 00 10) + Causes (CP 10 30)', '$100 Insured Value + COPE + Construction Class 1–6'],
          ['Lost Income / Shutdown', 'Business Income &amp; Extra Expense (CP 00 30)', 'Projected Annual Net Income + Fixed Expenses'],
          ['Premises &amp; Operations', 'Commercial General Liability (CG 00 01)', 'Gross Sales, Payroll, or Area + ISO GL Class Code'],
          ['Company &amp; Employee Autos', 'Business Auto Policy (CA 00 01)', 'Symbols 1–9 + GVW + Operating Radius'],
          ['Workplace Injury', 'Workers\' Comp Part 1 &amp; Employer\'s Liab Part 2', '$100 Payroll &times; NCCI Class Rate &times; EMR']
        ]
      }
    ],
    roles: {
      uw: 'Evaluates complex multi-location COPE schedules, contractual indemnity obligations, 5-year loss runs, ISO class codes, and EMR safety trajectories before quoting modular CPP packages.',
      claims: 'Coordinates CGL Additional Insured tender letters, forensic CPA Business Interruption audits, and Workers\' Comp third-party-over Employer\'s Liability litigation.',
      prod: 'Audits ACORD 25 COIs, vendor CG 20 15 clauses, Completed Operations CG 20 37 endorsements, and HNOA so business clients never breach commercial leases or GC master contracts.',
      dev: 'Translates modular CPP schedules, location-level sublimits, retrospective exposure audits, Claims-Made retroactive dates, and BAP numeric symbol logic into scalable core systems.'
    },
    examTraps: [
      '<strong>BOP vs. Workers\' Comp Trap:</strong> Even though a BOP bundles Property, Business Income, and CGL cleanly, it NEVER covers Workers\' Comp or Owned Commercial Autos.',
      '<strong>Form Code Recognition:</strong> Know the signature ISO prefixes by heart: <strong>CP</strong> = Commercial Property, <strong>CG</strong> = Commercial General Liability, <strong>CA</strong> = Business Auto, <strong>BP</strong> = Businessowners.'
    ],
    faqs: [
      { q: 'Is AINS 103 harder than AINS 102?', a: 'AINS 103 covers a wider variety of forms (CP, CGL, BAP, WC, Marine, BOP) and math concepts like 80% Coinsurance and EMR—making worked examples essential.' },
      { q: 'Does AINS 103 help IT developers and Business Analysts working on Guidewire or Duck Creek?', a: 'Yes! Assignment 1–6 terminology (Account, Policy Period, Coverage Parts, Symbols, Modifiers, Premium Audit, Reserves) maps directly to commercial software objects.' }
    ]
  },

  // 2. AINS 103 ASSIGNMENT 1
  {
    slug: 'ains-103-commercial-risk-landscape',
    title: 'AINS 103 Assignment 1: Why Businesses Need Insurance',
    metaDesc: 'Study AINS 103 Assignment 1: the 4 commercial loss exposure quadrants (Property, Net Income, Personnel & Liability) plus legal & contractual risk.',
    h1: 'AINS 103 Assignment 1: Why Do Businesses Need Insurance?',
    eyebrow: 'AINS 103 • Assignment 1 of 6 • Commercial Risk Landscape',
    heroLead: 'Businesses cannot buy a single "HO-3" to cover everything. Every enterprise faces four simultaneous commercial loss exposures—Property, Net Income, Personnel, and Legal Liability—requiring tailored risk transfer.',
    primaryToolHref: '/ains-103-commercial-property',
    primaryToolLabel: 'Next: Assignment 2 (Property)',
    heroImg: 'pc-3d-liability.jpg',
    diagramImg: 'ains-diagram-103-risk.svg',
    sceneIcon: '🧭',
    sceneTag: 'Assignment 1',
    sceneTitle: '4 Commercial Exposures',
    scenePoints: [
      '<strong>1. Property:</strong> Real estate, machinery, inventory &amp; goods in transit',
      '<strong>2. Net Income:</strong> Lost revenue + Extra Expense after shutdowns',
      '<strong>3. Personnel:</strong> Employee work injuries &amp; key-person disruptions',
      '<strong>4. Liability:</strong> Tort negligence, Strict Product Liability &amp; leases'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 1', slug: 'ains-103-commercial-risk-landscape' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: The Four Commercial Loss Exposure Quadrants',
        paragraphs: [
          'Every time an underwriter, producer, or risk manager walks into a business—from a bakery to a cloud software company—they organize every potential financial disaster into the <strong>Four Commercial Loss Exposure Quadrants</strong>. First, <strong>Property Loss Exposures</strong> encompass tangible real property (buildings, solar arrays, built-out tenant improvements), business personal property (CNC machines, servers, store fixtures, inventory), and intangible or mobile property (accounts receivable records, goods riding on freight trucks). Second, <strong>Net Income (Time Element) Loss Exposures</strong> capture the hidden cascade after a physical disaster: months of lost revenue PLUS continuing expenses (bank loan payments, key executive salaries, lease rent) PLUS emergency Extra Expenses spent renting temporary kitchens or backup generators just to avoid permanently losing customers.',
          'Third, <strong>Personnel Loss Exposures</strong> arise from death, severe disability, or workplace injury to employees and indispensable founders ("Key Person" risk)—requiring Workers\' Compensation plus group disability/key-person coverage. Fourth, <strong>Liability Loss Exposures</strong> expose every dollar of corporate equity and future earnings to lawsuits from customers, pedestrians, suppliers, regulators, and injured third parties.'
        ]
      },
      {
        heading: 'Chapter 2: Three Legal Sources of Business Liability (Tort, Contract &amp; Statute)',
        paragraphs: [
          'Where do business lawsuits legally originate? AINS 103 emphasizes three distinct sources of legal liability:',
          '(1) <strong>Tort Liability</strong> covers civil wrongs outside contracts—either <em>Negligence</em> (failing to mop a spilled grocery aisle), <em>Intentional Torts</em> (security guard false arrest or copyright defamation), or <em>Strict / Absolute Liability</em> (selling a defective lithium battery or performing dynamite blasting—where the injured buyer doesn\'t even need to prove carelessness, only that the product was unreasonably dangerous!). (2) <strong>Contractual Liability</strong> occurs when you sign a commercial building lease or General Contractor agreement promising to <em>Hold Harmless and Indemnify</em> the landlord even for partial faults on your leased space. (3) <strong>Statutory Liability</strong> arises automatically from federal/state statutes—most famously State <strong>Workers\' Compensation</strong> acts and EPA environmental cleanup laws.'
        ],
        bullets: [
          '<strong>Four Elements Required to Prove Tort Negligence:</strong> A plaintiff wins a negligence suit ONLY by establishing: (a) <em>Duty Owed</em>, (b) <em>Breach of Duty</em>, (c) <em>Proximate Cause</em> linking breach directly to harm, and (d) <em>Actual Measurable Damages</em>.',
          '<strong>Vicarious Liability Trap:</strong> Under <em>Respondeat Superior</em>, an employer is legally liable when an employee negligently causes a crash while running a work errand—even using the employee\'s own personal car!'
        ]
      }
    ],
    tables: [
      {
        title: 'Mapping Business Assets to Commercial Loss Exposures',
        intro: 'On AINS 103, start every case study by identifying which of the four loss quadrants is impacted.',
        headers: ['Exposure Quadrant', 'What Is at Risk?', 'Primary Commercial Insurance Match'],
        rows: [
          ['Property Exposure', 'Buildings, tenant improvements, stock, computers, mobile equipment.', 'Commercial Property (CP 00 10) + Inland Marine Floaters.'],
          ['Net Income Exposure', 'Lost profit + fixed rent/loan bills + surge costs after a fire or supplier loss.', 'Business Income &amp; Extra Expense (CP 00 30) + CBI.'],
          ['Personnel Exposure', 'Workplace injuries, occupational illness, disability, or loss of a founder.', 'Workers\' Compensation Part 1 + Employer\'s Liability Part 2.'],
          ['Liability Exposure', 'Customer falls, product defects, faulty advice, data breaches, delivery crashes.', 'CGL (CG 00 01), E&amp;O, Product Liability, Cyber, Commercial Auto.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Four-Quadrant Fire Audit',
        title: 'Mapping One Kitchen Grease Fire Across All Four Exposure Quadrants',
        facts: 'A fire sweeps through a busy neighborhood Italian bistro: destroying $220,000 in ovens/booths, forcing a 5-month closure ($180,000 lost profit + fixed rent), injuring a line cook with severe burns, and sending smoke next door ruining $75,000 of designer wedding gowns at a boutique.',
        resolution: 'Ovens &amp; interior improvements = **Property (CP 00 10)**. Five-month lost profit + continuing lease/loan bills = **Net Income (CP 00 30 Business Income)**. Burned line cook = **Personnel (Workers\' Comp Part 1)**. Ruined neighbor wedding gowns = **Liability (CGL Coverage A)**.'
      },
      {
        tag: 'Vicarious Tort Liability',
        title: 'Analyst Delivering Signed Contract in Own Honda Civic',
        facts: 'An architectural firm asks a junior analyst to drop blueprints across town in her personal car (insured at minimal state limits). She runs a red light and causes a $600,000 spinal injury.',
        resolution: 'Under **Vicarious Liability (*Respondeat Superior*)**, the injured driver sues BOTH the analyst AND the architectural firm! Without **Hired &amp; Non-Owned Auto (HNOA)** liability on the firm\'s Business Auto/CGL/BOP, the firm pays out of corporate reserves.'
      }
    ],
    wordings: [
      {
        term: 'Tort Liability vs. Contractual Liability vs. Statutory Liability',
        tag: '3 Sources of Business Lawsuits',
        wording: 'Liability arises from civil wrongs (negligence/strict liability), hold-harmless contracts, or state statutes (Workers\' Compensation).',
        plain: 'Even if your firm is super careful, a lease\'s Hold-Harmless clause or Strict Product Liability law can force your company to pay damages.'
      }
    ],
    roles: {
      uw: 'Maps a prospect\'s complete operational footprint (owned buildings vs. leased space, manufacturing vs. imported goods, fleet vs. employee errand driving, subcontractor reliance) across all four exposure quadrants before pricing.',
      claims: 'Triages catastrophic single events into distinct coverage files (Property vs. Time Element vs. CGL Third-Party vs. Workers\' Comp) so statutory timelines and subrogation teams stay aligned.',
      prod: 'Conducts an executive 4-quadrant gap review—catching dangerous blind spots like missing Business Income, missing HNOA when businesses own zero trucks, or unreviewed Hold-Harmless lease obligations.',
      dev: 'Structures commercial software data hierarchies cleanly by dividing `PolicyAccount` lines into distinct Property, TimeElement, Liability, Auto, and WorkersComp modules.'
    },
    examTraps: [
      '<strong>Strict Liability Trap:</strong> Unlike ordinary negligence, <strong>Strict Product Liability</strong> requires NO proof of manufacturer carelessness—only that the product was sold in a defective, unreasonably dangerous condition causing injury!',
      '<strong>Negligence Checklist Trap:</strong> Memorize the exact 4 legal negligence elements: <em>Duty, Breach, Proximate Cause, and Damages</em>—missing any single element defeats a negligence suit.',
      '<strong>Net Income Dual Impact Trap:</strong> Business shutdowns hurt Net Income in TWO ways simultaneously: <em>decreasing revenues</em> AND <em>increasing emergency expenses</em> (like overtime or temporary rent).'
    ],
    checkpoints: [
      {
        q: 'Which commercial loss exposure encompasses BOTH a drop in gross revenues AND an unexpected spike in emergency expenses while repairing a fire-damaged factory?',
        options: ['Direct Property Exposure', 'Net Income (Time Element) Exposure', 'Personnel Key-Person Exposure', 'Contractual Statutory Exposure'],
        ans: 1,
        exp: 'Net Income exposures capture lost profits, continuing fixed expenses, and emergency Extra Expenses incurred to stay open after property damage.'
      },
      {
        q: 'A plaintiff must prove four legal elements to win a standard Tort Negligence claim against a retail store. Which of the following is NOT one of those four required elements?',
        options: ['Legal Duty owed to the customer', 'Breach of that duty', 'Criminal intent to harm the customer', 'Proximate cause linking the breach to actual damages'],
        ans: 2,
        exp: 'Tort Negligence rests on carelessness (Duty, Breach, Proximate Cause, Damages)—NOT criminal or malicious intent.'
      },
      {
        q: 'A furniture warehouse hires a local teenager as an employee; while driving his own pickup truck on a store parts run, he injures a cyclist. Why can the cyclist legally sue the furniture warehouse directly?',
        options: ['Strict Product Liability', 'Vicarious Liability (Respondeat Superior)', 'Workers\' Compensation Exclusive Remedy', 'Contractual Subrogation'],
        ans: 1,
        exp: 'Employers bear Vicarious Liability for negligent acts committed by employees acting within the scope of employment—even in employee-owned cars.'
      }
    ],
    faqs: [
      { q: 'Why is Net Income exposure often more fatal to a small business than Property damage?', a: 'Nearly 40% of small businesses fail to reopen after a major fire because ongoing rent, debt service, and lost customers drain cash during a 9-month rebuild without Business Interruption coverage.' },
      { q: 'Can a single Commercial Package Policy cover Workers\' Compensation?', a: 'No! Workers\' Compensation is always written as a separate standalone statutory policy—never inside a CPP or BOP.' }
    ]
  },

  // 3. AINS 103 ASSIGNMENT 2
  {
    slug: 'ains-103-commercial-property',
    title: 'AINS 103 Assignment 2: Commercial Property & BI Guide',
    metaDesc: 'Master AINS 103 Assignment 2: CP 00 10 BPP, Causes 10 10/20/30, 80% Coinsurance math, Ordinance or Law, Equipment Breakdown & CP 00 30 BI/CBI.',
    h1: 'AINS 103 Assignment 2: Commercial Property &amp; Business Income',
    eyebrow: 'AINS 103 • Assignment 2 of 6 • Commercial Property & BI',
    heroLead: 'Commercial Property uses modular ISO forms (CP 00 10 paired with Basic, Broad, or Special Causes of Loss), strict 80% Coinsurance rules, and Time-Element Business Interruption (CP 00 30) to protect physical sites and cash flow.',
    primaryToolHref: '/ains-103-commercial-liability-cgl',
    primaryToolLabel: 'Next: Assignment 3 (Liability)',
    heroImg: 'pc-3d-property.jpg',
    diagramImg: 'pc-diagram-property-commercial.svg',
    sceneIcon: '🏭',
    sceneTag: 'Assignment 2 • CP & BI',
    sceneTitle: 'BPP, Coinsurance & Time Element',
    scenePoints: [
      '<strong>BPP (CP 00 10):</strong> Building + Business Personal Property + Others\' Prop',
      '<strong>Causes of Loss:</strong> Basic (10 10), Broad (10 20), Special (10 30 Open)',
      '<strong>Coinsurance:</strong> (Did / Should) &times; Loss - Deductible penalty',
      '<strong>CP 00 30 BI:</strong> Net Income + Fixed Expenses + Extra Expense + CBI'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 2', slug: 'ains-103-commercial-property' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: Assembling CP 00 10 (Building &amp; Personal Property) With Causes of Loss',
        paragraphs: [
          'Unlike Homeowners policies that package property and perils together, ISO Commercial Property separates <strong>WHAT is insured</strong> from <strong>WHAT PERILS trigger payment</strong>. The primary form, <strong>Building and Personal Property Coverage Form (CP 00 10)</strong>, divides assets into three cleanly separated limit buckets: (1) <strong>Building</strong> (structures, permanently installed HVAC/elevators, maintenance gear), (2) <strong>Your Business Personal Property [BPP]</strong> (machinery, furniture, store inventory, plus Tenant\'s Improvements &amp; Betterments inside a leased unit!), and (3) <strong>Personal Property of Others</strong> in your care, custody, or control.',
          'Next, the underwriter attaches one of three <strong>Causes of Loss</strong> forms: <strong>Basic (CP 10 10)</strong> covers 11 Named Perils (Fire, Lightning, Explosion, Windstorm, Smoke, Riot, Vandalism); <strong>Broad (CP 10 20)</strong> expands to 14 Named Perils (adding Weight of Ice/Snow, Falling Objects, Water Damage from burst appliances); and <strong>Special (CP 10 30)</strong> provides broad <strong>Open Perils (All-Risk)</strong> protection—including commercial <strong>Theft</strong> (subject to jewelry/fur/money sublimits) and shifting the burden of proof onto the carrier unless an Exclusion applies.'
        ],
        bullets: [
          '<strong>Two Critical CP Endorsements Beginners Miss:</strong> (1) <strong>Ordinance or Law (CP 04 05)</strong>—Standard CP 00 10 pays ONLY to rebuild identically to old specs; if a city mandates tearing down the undamaged half of a 55%-burned building (Cov A) and paying extra ADA/sprinkler code upgrades (Cov B &amp; C), CP 04 05 is essential! (2) <strong>Equipment Breakdown (Boiler &amp; Machinery)</strong> restores coverage for electrical arcing, steam boiler explosion, and commercial AC compressor burnout excluded by CP 10 30.'
        ]
      },
      {
        heading: 'Chapter 2: Commercial Coinsurance Math (The #1 Tested Calculation on AINS 103)',
        paragraphs: [
          'Because total losses are rarer in commercial sprinkled buildings than $50,000 partial fires, a clever business might try buying only $300,000 of insurance on a $1,000,000 warehouse—hoping partial fires fit inside $300,000. To prevent chronic underinsurance that starves the premium pool, Commercial Property imposes an <strong>80%, 90%, or 100% Coinsurance Clause</strong>.',
          'Think of Coinsurance with three words: <strong>"(Did &divide; Should) &times; Loss &minus; Deductible."</strong> First calculate what limit the insured <em>Should</em> have carried (`Property Replacement Value at loss &times; Coinsurance %`). Next divide what limit they <em>Did</em> carry by what they <em>Should</em> have carried. If `Did &ge; Should`, zero penalty applies and full loss (minus deductible, up to policy limit) pays! If `Did &lt; Should`, the carrier applies that underinsurance fraction to reduce even small partial claim checks—unless the insured previously attached an <strong>Agreed Value Endorsement</strong> with a signed Statement of Values.'
        ]
      },
      {
        heading: 'Chapter 3: Business Income &amp; Extra Expense (CP 00 30) + Contingent Business Interruption (CBI)',
        paragraphs: [
          'Physical property payouts rebuild walls, yet cash-flow collapse closes businesses. Under <strong>Business Income and Extra Expense (CP 00 30)</strong>, the insurer pays actual loss of Business Income—defined mathematically as <strong>Net Income (Net Profit or Loss before income taxes) + Continuing Normal Operating Expenses (including payroll)</strong>—sustained during the <strong>Period of Restoration</strong>. Note two AINS exam details: the Period of Restoration for Business Income starts after a mandatory <strong>72-hour waiting period</strong> following direct physical damage at the covered location and ends when the building <em>should</em> be rebuilt with reasonable speed (even if lease termination takes longer—unless Extended Business Income is endorsed for 60–365 extra days while rebuilding clientele).',
          '<strong>Extra Expense</strong> starts immediately with NO 72-hour wait and reimburses extraordinary emergency spend (renting mobile generators, paying air-freight surcharges, leasing pop-up warehouses) to keep operations alive. And if a fire strikes NOT your plant, but your single sole-source microchip factory or anchor mall tenant across town, only <strong>Contingent Business Interruption (CBI — Dependent Properties)</strong> replaces your lost revenue.'
        ]
      }
    ],
    tables: [
      {
        title: '1. Commercial Property Forms, Causes of Loss &amp; Key Endorsements',
        intro: 'Every commercial property policy combines what is covered (CP 00 10) with which perils apply (CP 10 10/20/30).',
        headers: ['Form / Endorsement', 'ISO Code', 'What It Covers &amp; Exam Key'],
        rows: [
          ['Building &amp; Personal Property', 'CP 00 10', 'Building, permanently installed fixtures/machinery, tenant improvements, stock/inventory.'],
          ['Causes of Loss — Special', 'CP 10 30', 'Open Perils (All-Risk) including theft—vastly preferred over Basic (11 perils) or Broad (14 perils).'],
          ['Coinsurance Clause', '80% / 90% / 100%', 'Penalizes partial losses proportionally if carried limit falls below required percentage of true value.'],
          ['Agreed Value Endorsement', 'CP 12 19 / Option', 'Waives coinsurance penalty when insured submits a verified Statement of Values.'],
          ['Ordinance or Law (Cov A/B/C)', 'CP 04 05', 'Pays to demolish undamaged half if &gt;50% destroyed by fire and rebuild to modern ADA/sprinkler codes.'],
          ['Equipment Breakdown', 'BM / Endorsement', 'Restores coverage for electrical arcing, steam boiler explosion &amp; HVAC compressor burnout excluded in CP 10 30.'],
          ['Business Income &amp; Extra Exp', 'CP 00 30', 'Replaces Net Income + Continuing Expenses during Period of Restoration (after 72-hr wait) + CBI supplier fires.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Coinsurance Step-by-Step Math',
        title: '80% Coinsurance Penalty When Insured Limit Trails Inflation',
        facts: 'A manufacturing warehouse has an actual Replacement Value today of **$1,200,000**. Due to outdated appraisals, the owner carries only **$720,000** limit with an **80% Coinsurance Clause** and a **$10,000 Deductible**. A loading-dock fire causes **$300,000** of damage.',
        resolution: 'Step 1 (Should): $1,200,000 &times; 80% = **$960,000 required**. Step 2 (Ratio): Did ($720,000) &divide; Should ($960,000) = **0.75 (75%)**. Step 3 (Apply to Loss): 0.75 &times; $300,000 = **$225,000**. Step 4 (Subtract Deductible): $225,000 &minus; $10,000 = **$215,000 net payout**. Because the owner underinsured by 25%, they absorb **$85,000** ($75k penalty + $10k deductible) out of pocket!'
      },
      {
        tag: 'Business Income & Extra Expense',
        title: 'Calculating BI Payout During a 4-Month Rebuild',
        facts: 'A commercial printing plant suffers an electrical fire (covered peril under CP 10 30) shutting presses down for 4 months. Normal monthly profit is $20,000, continuing fixed expenses (loan, exec salaries, lease) total $35,000/mo, and temporary outsourcing to keep key clients costs $12,000 one-time Extra Expense (exceeding normal expense).',
        resolution: 'Business Income = ($20,000 + $35,000) &times; 4 months (less 72-hr waiting window impact) &approx; **$215,000**, PLUS **$12,000 Extra Expense** (immediate, no 72-hr wait) to preserve market share!'
      }
    ],
    wordings: [
      {
        term: '80% Coinsurance Penalty Formula',
        tag: 'Must-Know Exam Formula',
        wording: 'Payout = [ (Limit Carried) &divide; (Property Value &times; Coinsurance %) ] &times; Loss &minus; Deductible.',
        plain: 'Carry $400k on a $1M warehouse with 80% coinsurance ($800k required)? You insured 50% of required value—so a $200k fire with $10k deductible pays only (0.50 &times; $200k) - $10k = **$90,000**!'
      },
      {
        term: 'Period of Restoration &amp; Contingent BI (CBI)',
        tag: 'Time Element Rule',
        wording: 'Period of Restoration begins 72 hours after direct physical loss and ends when property should be repaired with reasonable speed.',
        plain: 'Standard BI requires physical damage at YOUR insured site; **Contingent Business Interruption (CBI)** extends lost profit when a fire/windstorm shuts down a critical upstream supplier or anchor customer.'
      }
    ],
    ratingFactors: {
      title: 'COPE &amp; ISO Construction Classes (1–6) in Commercial Property',
      intro: 'Commercial property rates vary up to 10x depending on building fire resistivity, occupancy, sprinklers, and CAT zones.',
      factors: [
        { name: 'ISO Construction Class (1–6)', impact: 'High', detail: 'Class 1 Frame wood pays highest fire rates; Class 2 Joisted Masonry, Class 3–4 Non-Combustible, and Class 6 Fire Resistive steel/concrete earn deep credits.', locationNote: 'Urban Class 6 sprinklered towers rate a fraction of Class 1 wood warehouses.' },
        { name: 'Occupancy, Sprinklers &amp; CAT Zones', impact: 'High', detail: 'UL-300 kitchen hoods, NFPA 13 wet sprinklers, and central alarms lower rates 20%–45%; Tier-1 coastal wind &amp; seismic zones trigger E&amp;S layering.', locationNote: 'Multi-tenant strip centers inherit the risk rating of their highest-hazard neighbor (e.g., restaurant/auto shop).' }
      ]
    },
    roles: {
      uw: 'Audits Statements of Values per location ($/sq ft inflation checks!), ISO Construction Classes 1–6, NFPA 13 sprinkler test tags, Protective Safeguards compliance, and maximum probable rebuild months for BI.',
      claims: 'Checks Coinsurance compliance at Date of Loss BEFORE issuing partial checks, distinguishes Ordinance/Law code upgrades from like-kind repair, and retains forensic CPAs to calculate BI Net Income + Continuing Expenses.',
      prod: 'Replaces dangerous Coinsurance penalties with Agreed Value (verified SOVs), pairs CP 10 30 with Equipment Breakdown and Ordinance or Law CP 04 05, and adds Contingent BI whenever single suppliers dominate operations.',
      dev: 'Implements `CoinsurancePct`, `AgreedValueFlag`, `StatementOfValues`, `WaitingPeriodHours (72h)`, `IndemnityPeriodMonths`, and ISO `COPEConstructionClass (1..6)` valuation rules.'
    },
    examTraps: [
      '<strong>Deductible Order Trap:</strong> In Coinsurance math, ALWAYS multiply the `(Did / Should)` ratio by the Gross Loss FIRST, and subtract the Deductible LAST!',
      '<strong>Theft Exclusion Trap:</strong> Standard <em>Basic (CP 10 10)</em> and <em>Broad (CP 10 20)</em> forms do NOT cover commercial Theft—only <strong>Special (CP 10 30)</strong> covers theft (and still caps cash/jewelry)!',
      '<strong>Agreed Value vs. Coinsurance Trap:</strong> Attaching the <strong>Agreed Value</strong> option suspends the Coinsurance penalty only as long as the insured keeps the annual Statement of Values updated.'
    ],
    checkpoints: [
      {
        q: 'A retail store building valued at $1,000,000 Replacement Cost is insured for $600,000 with an 80% Coinsurance Clause and a $5,000 deductible. Windstorm causes $80,000 of roof damage. What does the insurer pay?',
        options: ['$80,000', '$75,000', '$55,000', '$43,000'],
        ans: 2,
        exp: 'Required = $1,000,000 x 80% = $800,000. Did/Should = $600k / $800k = 0.75. 0.75 x $80,000 = $60,000 minus $5,000 deductible = $55,000.'
      },
      {
        q: 'Which ISO Causes of Loss form is required on Commercial Property (CP 00 10) to obtain Open Perils coverage including commercial Theft?',
        options: ['Basic Form (CP 10 10)', 'Broad Form (CP 10 20)', 'Special Form (CP 10 30)', 'Business Income (CP 00 30)'],
        ans: 2,
        exp: 'Only Causes of Loss — Special Form (CP 10 30) insures on an Open Perils basis and covers commercial theft.'
      },
      {
        q: 'Following a 60% fire loss to an older commercial warehouse, the city building inspector orders the undamaged 40% demolished and the new build upgraded with costly ADA elevators and fire sprinklers. Which endorsement pays these mandatory upgrade costs?',
        options: ['Agreed Value (CP 12 19)', 'Ordinance or Law Coverage (CP 04 05)', 'Equipment Breakdown', 'Contingent Business Interruption (CBI)'],
        ans: 1,
        exp: 'Ordinance or Law Coverage (CP 04 05) covers demolition of undamaged portions and increased cost of construction required by modern building codes.'
      }
    ],
    faqs: [
      { q: 'Does Business Income cover hourly non-salaried payroll during a shutdown?', a: 'Ordinary payroll is normally limited (e.g., 90 days) or excluded unless specifically scheduled on the Business Income Worksheet (CP 15 15).' },
      { q: 'What is Extra Expense coverage?', a: 'Extra Expense pays urgent surge costs (renting temporary generators, pop-up warehouses, expedited freight) specifically to keep operating and preserve customer retention.' }
    ]
  },

  // 4. AINS 103 ASSIGNMENT 3
  {
    slug: 'ains-103-commercial-liability-cgl',
    title: 'AINS 103 Assignment 3: CGL, E&O, Product & Cyber',
    metaDesc: 'Master AINS 103 Assignment 3: CGL CG 00 01 (Coverages A/B/C), Occurrence vs Claims-Made, CG 20 10/20 37, Product Liability, E&O Tail & Cyber MFA.',
    h1: 'AINS 103 Assignment 3: Commercial Liability (CGL, E&amp;O &amp; Cyber)',
    eyebrow: 'AINS 103 • Assignment 3 of 6 • Commercial Casualty',
    heroLead: 'Businesses face third-party claims from premises injuries, finished work, defective products, flawed advice, and data breaches. Master ISO CG 00 01 (CGL), Occurrence vs. Claims-Made triggers, Product Liability, E&O, and Cyber.',
    primaryToolHref: '/ains-103-other-commercial-policies',
    primaryToolLabel: 'Next: Assignment 4 (BAP/WC/Marine)',
    heroImg: 'pc-3d-liability.jpg',
    diagramImg: 'pc-diagram-liability-cgl.svg',
    sceneIcon: '⚖️',
    sceneTag: 'Assignment 3 • Liability',
    sceneTitle: 'CGL, E&O, Product & Cyber',
    scenePoints: [
      '<strong>CGL (CG 00 01):</strong> Cov A (BI/PD), Cov B (Adv Injury), Cov C (MedPay)',
      '<strong>2 Triggers:</strong> Occurrence (CGL) vs. Claims-Made (E&amp;O/D&amp;O/Cyber)',
      '<strong>Product Defects:</strong> Manufacturing, Design &amp; Warning + CG 20 15',
      '<strong>Key Clauses:</strong> CG 20 10 / 20 37, Retro Date, Tail ERP &amp; MFA'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 3', slug: 'ains-103-commercial-liability-cgl' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: Commercial General Liability (ISO CG 00 01) &mdash; Coverages A, B &amp; C + Aggregates',
        paragraphs: [
          'The <strong>Commercial General Liability (CG 00 01)</strong> policy is every company\'s third-party defensive fortress—structured around three insuring agreements: <strong>Coverage A (Bodily Injury &amp; Property Damage)</strong> responds to physical injuries and property damage caused by premises accidents, ongoing contractor operations, or finished products/completed work; <strong>Coverage B (Personal &amp; Advertising Injury)</strong> covers non-physical torts such as libel, slander, false detention, wrongful eviction, and copyright infringement inside advertisements; and <strong>Coverage C (Medical Payments)</strong> offers quick $5k–$10k no-fault goodwill hospital relief to injured customers before a lawsuit is filed.',
          'Crucially, CGL splits annual limits across <strong>TWO separate $2,000,000 Aggregate buckets</strong> atop a $1M Per Occurrence limit: (1) the <strong>General Aggregate</strong> caps premises &amp; ongoing operations + Coverage B + Coverage C claims, while (2) the <strong>Products-Completed Operations Aggregate</strong> protects sold products and finished construction months or years after handing over keys! Because landlords and General Contractors demand protection under your CGL, producers attach <strong>CG 20 10 (Additional Insured — Ongoing Operations)</strong> AND <strong>CG 20 37 (Additional Insured — Completed Operations)</strong> alongside <strong>CG 20 15</strong> for retail vendors.'
        ],
        bullets: [
          '<strong>Duty to Defend Is Broader Than Duty to Indemnify:</strong> If ANY single allegation in a customer\'s complaint could potentially fall under CGL, the insurer must hire defense lawyers for the whole suit—paying defense costs <em>in addition to</em> CGL limits!',
          '<strong>The "Your Work" Contractor Trap:</strong> CGL excludes the cost to repair your own defective work itself, YET covers <em>resulting consequential damage</em> to other parts of the building!'
        ]
      },
      {
        heading: 'Chapter 2: Occurrence vs. Claims-Made Policy Triggers (Critical Exam Comparison)',
        paragraphs: [
          'Most CGL policies use an <strong>Occurrence Trigger</strong>: whichever policy was active on the exact date the brick fell or pipe burst pays forever—even if the latent mold lawsuit arrives 4 years after that policy expired. Long-tail advice professions (lawyers, architects, software engineers, doctors, corporate boards under D&amp;O) cannot price occurrence exposure neatly across decades, so <strong>Professional Liability (E&amp;O)</strong>, <strong>D&amp;O</strong>, and <strong>Cyber</strong> policies overwhelmingly use a <strong>Claims-Made Trigger</strong>.',
          'Under a Claims-Made policy, coverage activates ONLY if TWO dates align: (1) the negligent mistake occurred on or after the policy\'s <strong>Retroactive Date</strong>, AND (2) the client\'s written claim is first made AND reported during the active policy term (or an purchased <strong>Extended Reporting Period / "Tail"</strong>!). If you switch carriers and let the new carrier reset your Retroactive Date forward to today, 5 years of past project liabilities vanish overnight unless covered by "Nose" (Prior Acts) coverage.'
        ]
      },
      {
        heading: 'Chapter 3: Product Liability &amp; Modern Cyber Insurance Requirements',
        paragraphs: [
          '<strong>Product Liability</strong> exposes manufacturers, distributors, and US importers (note: legally, US firms importing cheap parts from overseas stand in the manufacturer\'s shoes!) under three Strict Liability defects: Manufacturing defects, Design defects, and Failure-to-Warn defects. Notice that while CGL pays third-party injury/property damage caused by a defective toaster, <strong>CGL explicitly EXCLUDES Product Recall expenses</strong> (shipping, advertising, inspecting units pulled off shelves—requiring separate Recall coverage).',
          'Meanwhile, standalone <strong>Cyber Insurance</strong> splits into <strong>First-Party Insuring Agreements</strong> (forensic incident response, ransomware extortion, business interruption from cloud outage, breach credit monitoring) and <strong>Third-Party Agreements</strong> (privacy class actions, regulatory PCI/HIPAA/GDPR fines). Today\'s Cyber underwriters reject applicants lacking Multi-Factor Authentication (MFA), Endpoint Detection &amp; Response (EDR), and offline immutable backups.'
        ]
      }
    ],
    tables: [
      {
        title: '1. Commercial General Liability (CG 00 01) Coverages &amp; Limits',
        intro: 'Standard $1M / $2M CGL policies organize protection into 3 coverage sections and 2 separate aggregate pools.',
        headers: ['CGL Section / Endorsement', 'What It Covers', 'Key Limit &amp; Practical Example'],
        rows: [
          ['Coverage A: Bodily Injury &amp; Property Damage', 'Premises slip-and-falls, active jobsite accidents &amp; completed work.', '$1M Per Occurrence (e.g., plumber pipe bursts causing $400k floor damage).'],
          ['Coverage B: Personal &amp; Advertising Injury', 'Libel, slander, false arrest, wrongful eviction, ad copyright infringement.', '$1M Per Person/Org; Defense paid Outside Limits.'],
          ['Coverage C: Medical Payments', 'No-fault goodwill visitor medical bills to avoid lawsuits.', '$5,000–$10,000 Per Person regardless of fault.'],
          ['General Aggregate vs. Products-Completed Ops Agg', 'Two separate $2M annual buckets: ongoing ops vs. finished products/work.', 'Completed Ops protects contractors months after leaving a jobsite.'],
          ['Additional Insured (CG 20 10 &amp; CG 20 37)', 'Extends your CGL defense to landlords or GCs.', 'CG 20 10 covers ongoing ops; CG 20 37 covers completed operations!'],
          ['Vendors Endorsement (CG 20 15)', 'Protects retail chains/distributors selling your physical products.', 'Required by big-box retailers and ecommerce platforms under Strict Product Liability.']
        ]
      },
      {
        title: '2. Specialty Liability Lines Excluded by Base CGL',
        intro: 'Base CGL excludes advice errors, cyber breaches, and product recalls—requiring dedicated forms.',
        headers: ['Liability Line', 'Trigger Type', 'Critical Contract Terms'],
        rows: [
          ['Professional Liability (E&amp;O / Malpractice / D&amp;O)', 'Claims-Made', 'Retroactive Date (never reset!), Tail / ERP, Burning Limits, Hammer Clause.'],
          ['Product Liability &amp; Recall', 'Occurrence (CGL) or Standalone', 'Manufacturing/Design/Warning Strict Liability; US importers treated as manufacturers.'],
          ['Cyber Insurance (1st + 3rd Party)', 'Claims-Made', '1st-party ransomware/IR + 3rd-party privacy/HIPAA fines; requires MFA, EDR &amp; immutable backups.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Claims-Made Trigger Test',
        title: 'Why Retroactive Date Continuity Makes or Breaks E&amp;O Coverage',
        facts: 'An engineering consultancy continuously carried Claims-Made E&amp;O from Carrier A since **Jan 1, 2021** (Retroactive Date = Jan 1, 2021). On **Jan 1, 2025**, they move to cheaper Carrier B, which sets a new Retroactive Date = **Jan 1, 2025** ("Inception Date Retro"). In June 2025, a client sues over a bridge blueprint error drawn in **May 2023**.',
        resolution: 'BOTH policies pay **$0**! Carrier A had already expired by June 2025 (and no Tail ERP was bought); Carrier B covers acts only on or after **Jan 1, 2025** (and the May 2023 act occurred earlier). Lesson: **Never forfeit historical Retroactive Dates when switching Claims-Made insurers!**'
      },
      {
        tag: 'CGL "Your Work" vs Consequential Damage',
        title: 'Defective Copper Plumbing Leak Inside a New Hotel',
        facts: 'Two months after a plumbing contractor finishes a new hotel, a poorly soldered joint bursts—costing $3,000 to re-pipe that bathroom valve AND $185,000 to replace soaked hotel drywall, ceiling lights, and lobby carpet.',
        resolution: 'CGL Coverage A (**Completed Operations**) pays **$0** for the $3,000 defective valve/solder itself (*Damage to Your Work* exclusion), yet pays the full **$185,000** consequential water damage to the hotel\'s drywall, ceilings, and carpets!'
      }
    ],
    wordings: [
      {
        term: 'Occurrence vs. Claims-Made Policy Trigger',
        tag: 'Top AINS Exam Comparison',
        wording: 'Occurrence responds to injury during policy period regardless of when reported; Claims-Made requires act &ge; Retroactive Date AND claim made/reported while active.',
        plain: 'If you retire and cancel an Occurrence CGL, past years remain covered forever. If you cancel a Claims-Made E&O without buying an **Extended Reporting Period (Tail)**, past client errors lose coverage overnight!'
      },
      {
        term: 'Faulty Workmanship ("Your Work" Exclusion) vs. Consequential Damage',
        tag: 'Contractor Claim Rule',
        wording: 'CGL excludes property damage to that particular part of your work out of which damage arises.',
        plain: 'CGL does NOT pay to re-solder a leaky pipe you installed wrong—it DOES pay to replace the client\'s ruined hardwood floors flooded by your leaky pipe.'
      }
    ],
    roles: {
      uw: 'Scrutinizes ISO GL class codes, verifies uninsured subcontractor exposure rules, enforces full Prior Acts ("Nose") alignment on Claims-Made E&amp;O quotes, and requires verified Cyber MFA/EDR security questionnaires.',
      claims: 'Separates broad Duty to Defend obligations from final indemnity outcomes (via ROR letters), monitors General vs. Products-Completed Operations aggregate depletion, and administers E&amp;O Hammer Clause settlement consents.',
      prod: 'Prevents dangerous contractor contract breaches by bundling CG 20 10 + CG 20 37 (Completed Ops) + Primary &amp; Non-Contributory + Waiver of Subrogation, and warns retiring doctors/architects to purchase Tail (ERP) E&amp;O coverage.',
      dev: 'Models `TriggerType (Occurrence | ClaimsMade)`, `RetroactiveDate`, `ExtendedReportingEndDate`, separate `GeneralAggregate` vs. `ProductsCompletedAggregate` depletion counters, and `DefenseWithinLimits (BurningLimits)` payout erosion.'
    },
    examTraps: [
      '<strong>CG 20 10 Alone Trap:</strong> Giving a General Contractor ONLY <strong>CG 20 10</strong> covers ongoing construction only—the moment the job wraps up, only <strong>CG 20 37</strong> keeps Additional Insured Completed Operations active!',
      '<strong>Burning Limits Trap:</strong> Standard CGL pays attorney defense <em>in addition to</em> limits; E&amp;O/D&amp;O/Cyber policies frequently impose <em>Burning Limits</em> (defense inside limits), shrinking money left for settlements!',
      '<strong>Importer Strict Liability Trap:</strong> Under US Product Liability law, a domestic boutique importing white-labeled electronics from abroad is treated legally as the manufacturer for injury lawsuits.'
    ],
    checkpoints: [
      {
        q: 'An architect retires and cancels her Claims-Made E&O policy on December 31 without buying any extra endorsement. Eight months later, a client sues over a blueprint mistake made two years earlier. How does the expired policy respond?',
        options: ['It pays because the act happened while the policy was active', 'It pays under Coverage B Advertising Injury', 'It denies coverage because Claims-Made requires the claim to be made and reported during the active policy term or an Extended Reporting Period (Tail)', 'State Guaranty funds step in automatically'],
        ans: 2,
        exp: 'A Claims-Made policy requires BOTH the wrongful act (>= Retroactive Date) AND the claim made/reported while coverage (or a Tail/ERP) is active.'
      },
      {
        q: 'Which two ISO CGL Additional Insured endorsements must a subcontractor carry together to protect a General Contractor during BOTH active construction AND after the project finishes?',
        options: ['CP 00 10 and CP 10 30', 'CG 20 10 and CG 20 37', 'CA 00 01 and MCS-90', 'CG 20 15 and BP 00 03'],
        ans: 1,
        exp: 'CG 20 10 covers Ongoing Operations while construction is underway; CG 20 37 covers Completed Operations once work is handed over.'
      },
      {
        q: 'What does a "Hammer Clause" inside a Professional Liability (E&O) policy control?',
        options: ['Mandatory MFA verification for cloud access', 'Insurer-insured cost sharing if the insured refuses a carrier-recommended settlement and later loses more at trial', 'Automatic deductible waivers for zero-claim renewals', 'Roof hail depreciation rates'],
        ans: 1,
        exp: 'Under a Hammer Clause (Consent-to-Settle penalty), if an insured refuses an insurer\'s settlement recommendation and loses a larger judgment at trial, the insured owes part or all of the excess verdict and extra defense.'
      }
    ],
    faqs: [
      { q: 'What is a "Burning Limits" (Defense Within Limits) clause in E&O or Cyber?', a: 'Attorney defense costs deduct directly from your $1M policy limit instead of being paid separately—leaving less money to settle the actual judgment.' },
      { q: 'What is the Hammer Clause in Professional Liability?', a: 'A Consent-to-Settle sharing rule: if you reject an insurer-recommended settlement and lose more at trial, you pay a percentage (e.g., 20%–50% or 100%) of the excess award and defense.' }
    ]
  },

  // 5. AINS 103 ASSIGNMENT 4
  {
    slug: 'ains-103-other-commercial-policies',
    title: 'AINS 103 Assignment 4: Commercial Auto, WC, Marine',
    metaDesc: 'Study AINS 103 Assignment 4: Business Auto (CA 00 01 Symbols 1-9, HNOA, MCS-90), Workers Comp & Employers Liability (Stop-Gap, EMR), Marine & Aviation.',
    h1: 'AINS 103 Assignment 4: Business Auto, Workers\' Comp &amp; Marine',
    eyebrow: 'AINS 103 • Assignment 4 of 6 • Specialty Commercial Lines',
    heroLead: 'Beyond Commercial Property and CGL, businesses rely on four specialized P&C pillars: Business Auto (CA 00 01), Workers\' Compensation & Employer\'s Liability, Commercial Umbrella, and Ocean/Inland Marine & Aviation.',
    primaryToolHref: '/ains-103-small-business-bop-cpp',
    primaryToolLabel: 'Next: Assignment 5 (BOP/CPP)',
    heroImg: 'pc-3d-specialty.jpg',
    diagramImg: 'pc-diagram-liability-wc.svg',
    sceneIcon: '🚛',
    sceneTag: 'Assignment 4 • BAP/WC',
    sceneTitle: 'Fleets, Staff & Transit',
    scenePoints: [
      '<strong>BAP (CA 00 01):</strong> Covered Auto Symbols 1–9, HNOA &amp; MCS-90 DOT',
      '<strong>Workers\' Comp (Part 1 &amp; 2):</strong> Exclusive Remedy, Stop-Gap &amp; EMR',
      '<strong>Marine (Ocean/Inland):</strong> General Average, ICC A–C &amp; Equipment',
      '<strong>Aviation &amp; Umbrella:</strong> Smooth limits, Pilot Warranty &amp; $5M+ Excess'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 4', slug: 'ains-103-other-commercial-policies' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: Business Auto Policy (CA 00 01) &mdash; Covered Auto Symbols 1–9, HNOA &amp; MCS-90',
        paragraphs: [
          'CGL explicitly excludes Liability arising out of owning or operating autos—making the <strong>Business Auto Policy (CA 00 01)</strong> mandatory for any company with trucks, vans, rented cars, or staff running errands. Instead of writing pages explaining which vehicles qualify, CA 00 01 prints simple numeric <strong>Covered Auto Symbols (1 through 9, plus 19)</strong> beside Liability and Physical Damage on Page 1. <strong>Symbol 1 ("Any Auto")</strong> is the gold standard for Liability: covering owned vehicles, newly acquired trucks mid-year, rented cars, AND employee-owned cars used on company business! Most firms lacking company vehicles buy <strong>Symbols 8 (Hired) + 9 (Non-Owned / HNOA)</strong> to protect the balance sheet when staff rent cars at airports or drive personal cars to client sites.',
          'Interstate trucking carriers regulated by the US DOT / FMCSA must also attach the federal <strong>MCS-90 Endorsement</strong> ($750k–$5M public liability surety guarantee). Think of MCS-90 as a safety net for highway victims—not the trucking firm: even if the truck involved wasn\'t listed on the schedule, MCS-90 forces the insurer to pay injured motorists first and then demand <em>reimbursement directly back from the trucking company</em>!'
        ]
      },
      {
        heading: 'Chapter 2: Workers\' Compensation Part 1 &amp; Employer\'s Liability Part 2 (Stop-Gap &amp; EMR)',
        paragraphs: [
          'Born out of the historic <strong>"Grand Bargain" (Exclusive Remedy Doctrine)</strong>, Workers\' Compensation guarantees employees prompt, no-fault payment for work-related injuries (unlimited medical care + ~66.7% disability wage replacement) under <strong>Part One</strong>—in return for barring injured workers from suing their employer for tort pain-and-suffering damages. Yet employers still face rare non-statutory suits (most commonly <strong>Third-Party-Over Suits</strong>, where an injured worker sues an outside ladder manufacturer, and the ladder maker turns around and sues the employer for faulty ladder training!). <strong>Part Two — Employer\'s Liability</strong> defends those lawsuits (defaulting to $100k / $500k / $100k limits).',
          'Watch two AINS 103 essentials: (1) Four states—<strong>Ohio, Washington, Wyoming, and North Dakota</strong>—are <strong>Monopolistic States</strong> requiring Part One purchase solely from a State Fund that omits Part Two Employer\'s Liability, so employers operating there MUST add a <strong>Stop-Gap Endorsement</strong> onto their CGL! (2) Workers\' Comp pricing rewards safety mathematically via the <strong>Experience Modification Rate (EMR)</strong>: 1.00 = industry average; 0.78 = 22% credit; 1.35 = 35% surcharge.'
        ]
      },
      {
        heading: 'Chapter 3: Ocean Marine, Inland Marine Floaters &amp; Aviation Insurance',
        paragraphs: [
          'Because standard CP 00 10 property insurance stops 1,000 feet outside the building, goods moving by sea, rail, highway, or air require Marine insurance. <strong>Ocean Marine</strong> separates protection into Hull (ship), Cargo (Institute Cargo Clauses A/B/C), Freight, and Protection &amp; Indemnity (P&amp;I crew/oil-spill liability)—famous for the ancient maritime doctrine of <strong>General Average</strong> (when a captain jettisons part of the cargo or hires emergency tugs to save the ship during a storm, EVERY surviving cargo owner must post a proportional salvage bond!).',
          'On land, <strong>Inland Marine Floaters</strong> cover mobile tools and transit—Builders Risk for buildings under construction, Contractors Equipment for excavators/generators, Motor Truck Cargo, and Fine Arts. Meanwhile, <strong>Aviation Insurance</strong> insures Aircraft Hull, Passenger Liability (buyers insist on <strong>"Smooth" limits</strong> eliminating tight $100k per-seat sublimits), and requires pilots to meet exact hours/ratings in the <strong>Open Pilot Warranty</strong>.'
        ]
      }
    ],
    tables: [
      {
        title: '1. Business Auto (CA 00 01) Covered Auto Symbols &amp; HNOA',
        intro: 'Instead of naming every rule in prose, commercial auto Declarations print numeric Symbols beside each coverage.',
        headers: ['Symbol', 'Meaning', 'When Businesses Need It'],
        rows: [
          ['Symbol 1', 'Any Auto (Liability Only)', 'Broadest liability protection: owned, hired, leased, newly bought &amp; employee autos.'],
          ['Symbol 7', 'Specifically Described Autos', 'Covers only listed VINs (+ 30-day notice window on replacements).'],
          ['Symbols 8 &amp; 9 (HNOA)', 'Hired &amp; Non-Owned Autos', 'Protects firms with zero company trucks when rented vehicles or employee cars run business errands.'],
          ['MCS-90 Endorsement', 'Federal FMCSA Trucking Surety', 'Required on interstate motor carriers ($750k–$5M limits) guaranteeing public injury payment.']
        ]
      },
      {
        title: '2. Workers\' Comp Part 1 &amp; Part 2 + Marine/Aviation Overview',
        intro: 'Key commercial specialty protections excluded by CGL.',
        headers: ['Line / Policy', 'Core Mechanism', 'Key Exam Concept'],
        rows: [
          ['Workers\' Comp Part One', 'Statutory unlimited medical + ~66.7% wage indemnity.', 'Exclusive Remedy ("Grand Bargain"): staff trade tort suit rights for no-fault pay.'],
          ['Employer\'s Liability Part Two', '$100k / $500k / $100k tort defense (third-party-over suits).', 'Monopolistic OH, WA, WY &amp; ND omit Part 2—attach "Stop-Gap" onto CGL!'],
          ['Ocean Marine', 'Hull, Cargo (ICC A/B/C), P&amp;I crew/oil liability.', 'General Average forces all saved container owners to share salvage bonds proportionally.'],
          ['Inland Marine Floaters', 'Overland transit &amp; mobile equipment.', 'Contractors Equipment, Builders Risk, Motor Truck Cargo, Fine Arts.'],
          ['Aircraft / Aviation', 'Agreed Value Hull + Passenger Liability + Hangarkeepers.', 'Insist on "Smooth" limits (no $100k seat sublimits) and obey Open Pilot Warranty.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Ocean General Average Math',
        title: 'Cargo Vessel Engine Fire &amp; Salvage Sharing',
        facts: 'A cargo vessel valued at **$8,000,000** carries **$2,000,000** of freight ($10,000,000 total saved venture value). During an engine fire, the crew jettisons **$500,000** of one shipper\'s lumber cargo and pays **$500,000** for emergency salvage tugs ($1,000,000 total sacrifice) to save the rest of the ship. Electronics Importer B owns **$1,000,000** of safe, undamaged laptops aboard.',
        resolution: 'Under **General Average**, total sacrifice = $1,000,000 / $10,000,000 total venture = **10% assessment**. Even though Importer B\'s laptops arrived 100% dry and untouched, customs holds the containers until Importer B (or its Ocean Cargo insurer) posts a **10% &times; $1,000,000 = $100,000 General Average contribution**!'
      },
      {
        tag: 'Stop-Gap Workers\' Comp Check',
        title: 'Contractors Bidding Work Across Indiana and Ohio',
        facts: 'An Indiana roofing firm expands to bid jobs in Ohio (a Monopolistic WC state) and opens an Ohio fund policy for statutory injuries. While using an outside crane in Toledo, a roofer falls and sues the crane rental company—which files a Third-Party-Over indemnity suit back against the roofing firm.',
        resolution: 'The Ohio state fund covers ONLY statutory medical/wage bills under Part 1. Only a **Stop-Gap (Employer\'s Liability) Endorsement** attached onto the roofing firm\'s CGL defends and pays the Third-Party-Over lawsuit!'
      }
    ],
    wordings: [
      {
        term: 'Experience Modification Rate (EMR) in Workers\' Comp',
        tag: 'Safety Pricing Multiplier',
        wording: 'Premium = (Payroll &divide; 100) &times; NCCI Class Rate &times; Experience Modification Factor.',
        plain: 'EMR = 1.00 is industry average; 0.80 earns a 20% discount; 1.30 adds a 30% surcharge and can disqualify contractors from winning commercial bids.'
      }
    ],
    roles: {
      uw: 'Evaluates fleet GVW tiers, operating radius (local &le;50 mi vs. long-haul), ELD/telematics dashcams, NCCI 4-digit payroll classifications, EMR safety scores, and aviation pilot hours.',
      claims: 'Coordinates Workers\' Comp Third-Party-Over indemnity suits (Part Two EL), Ocean Marine General Average bonds before cargo clears customs, and FMCSA MCS-90 insurer-reimbursement recoveries.',
      prod: 'Never forgets Symbols 8 &amp; 9 (HNOA) on white-collar accounts, inspects Item 3.A/3.C state lists in Workers\' Comp, adds Stop-Gap in OH/WA/WY/ND, and replaces loose-tool gaps with Contractors Equipment floaters.',
      dev: 'Models BAP `CoveredAutoSymbol` enumerations (1..9, 19), NCCI payroll rating tables with dynamic EMR multipliers, state monopolistic validation flags blocking private Part 1 WC quotes in OH/WA/WY/ND, and Marine transit schedules.'
    },
    examTraps: [
      '<strong>Monopolistic 4 States Trap:</strong> Memorize <strong>OH, WA, WY, and ND</strong>—never quote private Workers\' Comp Part One there, and ALWAYS check for CGL Stop-Gap!',
      '<strong>Symbol 7 vs. Symbol 1 Trap:</strong> Under <strong>Symbol 7</strong> (Specifically Described), a forgotten newly purchased delivery van loses coverage after 30 days—<strong>Symbol 1</strong> covers ANY auto automatically for Liability.',
      '<strong>Smooth Aviation Limit Trap:</strong> "$5,000,000 with $100,000 per-passenger sublimit" caps each seat at $100k; only a <strong>Smooth Limit</strong> provides full $5M per injured passenger.'
    ],
    checkpoints: [
      {
        q: 'Which Business Auto (CA 00 01) Covered Auto Symbol combination protects a software consultancy that owns ZERO company vehicles whenever staff rent cars or drive their own sedans to client meetings?',
        options: ['Symbol 7 Only', 'Symbols 8 & 9 (Hired and Non-Owned Autos)', 'Symbol 2 (Owned Autos Only)', 'MCS-90 Surety'],
        ans: 1,
        exp: 'Symbol 8 covers Hired/rented vehicles and Symbol 9 covers Non-Owned employee vehicles used on company errands.'
      },
      {
        q: 'When an Ohio state-fund Workers\' Compensation policy omits Part Two Employer\'s Liability coverage, how does an employer protect against Third-Party-Over lawsuits?',
        options: ['Attach a Stop-Gap Endorsement to the CGL policy', 'Add Business Income (CP 00 30)', 'Increase CGL Coverage C Medical Payments', 'Purchase an NFIP Flood policy'],
        ans: 0,
        exp: 'In monopolistic WC states (OH, WA, WY, ND), adding a Stop-Gap Employer\'s Liability endorsement onto the CGL fills the Part Two gap.'
      },
      {
        q: 'Why can an Ocean Cargo importer whose goods survived a ship fire completely undamaged STILL be forced to post cash security before picking up containers at port?',
        options: ['MCS-90 surcharge', 'General Average contribution sharing salvage losses across all saved ship/cargo interests', 'Coinsurance penalty', 'Open Pilot Warranty breach'],
        ans: 1,
        exp: 'Under maritime General Average, all surviving vessel and cargo owners share extraordinary voluntary sacrifices and salvage expenses proportionally.'
      }
    ],
    faqs: [
      { q: 'Does Commercial Auto cover loose contractor tools inside a cargo van?', a: 'No—Commercial Auto covers permanently attached vehicle equipment; portable tools and materials require an Inland Marine Contractors Equipment / Installation floater.' },
      { q: 'Which four states are Monopolistic Workers\' Compensation states?', a: 'Ohio, Washington, Wyoming, and North Dakota require buying Part One WC from the state fund and buying Part Two Employer\'s Liability via CGL Stop-Gap.' }
    ]
  },

  // 6. AINS 103 ASSIGNMENT 5
  {
    slug: 'ains-103-small-business-bop-cpp',
    title: 'AINS 103 Assignment 5: Small Business BOP vs CPP',
    metaDesc: 'Study AINS 103 Assignment 5: Businessowners Policy (BOP BP 00 03) vs Commercial Package Policy (CPP), eligibility thresholds, class codes & audits.',
    h1: 'AINS 103 Assignment 5: Tailoring Small Business Coverage (BOP &amp; CPP)',
    eyebrow: 'AINS 103 • Assignment 5 of 6 • Packaging & SMB',
    heroLead: 'How do underwriters tailor commercial protection efficiently for Main Street shops, clinics, and startups versus large manufacturers? Master the Businessowners Policy (BOP) vs. modular Commercial Package Policy (CPP).',
    primaryToolHref: '/ains-103-evolving-commercial-roles',
    primaryToolLabel: 'Next: Assignment 6 (Tech & Roles)',
    heroImg: 'pc-3d-property.jpg',
    diagramImg: 'ains-diagram-103-bop.svg',
    sceneIcon: '📦',
    sceneTag: 'Assignment 5 • BOP/CPP',
    sceneTitle: 'SMB Package Architecture',
    scenePoints: [
      '<strong>BOP (BP 00 03):</strong> Pre-bundled Property + BI + CGL at discounted rates',
      '<strong>CPP (Modular):</strong> Pick-and-choose lines for complex/large firms',
      '<strong>Eligibility Caps:</strong> Low/moderate hazard, revenue &amp; sq-ft limits',
      '<strong>Audits &amp; Class Codes:</strong> ISO GL classification + final revenue audit'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 5', slug: 'ains-103-small-business-bop-cpp' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: Businessowners Policy (BOP — BP 00 03) vs. Commercial Package Policy (CPP)',
        paragraphs: [
          'If a corner dental clinic, boutique bakery, or 10-person SaaS office needed separate property, business income, and general liability negotiations from scratch, underwriting expenses would overwhelm small premiums. Enter the ISO <strong>Businessowners Policy (BOP, form BP 00 03)</strong>—a streamlined, discounted self-contained package engineered specifically for small, low-to-moderate hazard enterprises meeting strict size caps (typically annual sales under $6M–$10M and building square footage under 35,000 sq ft).',
          'Surprisingly for beginners, a BOP is often <em>broader</em> out-of-the-box than a basic monoline policy: it automatically combines <strong>Open Perils (Special Form) Property</strong>, built-in <strong>Business Income on an Actual Loss Sustained basis for up to 12 months with NO Coinsurance penalty</strong>, Equipment Breakdown / Outdoor Signs sublimits, and full <strong>CGL Liability</strong>! Conversely, complex risks—bars, auto repair garages, heavy manufacturing, large multi-state contractors, or firms needing specialized manuscripts—fail BOP eligibility gates and graduate onto a modular <strong>Commercial Package Policy (CPP)</strong>.'
        ]
      },
      {
        heading: 'Chapter 2: ISO Commercial Class Codes &amp; Annual Premium Audits',
        paragraphs: [
          'Why can two neighboring contractors pay 4x different rates per $1,000 of sales? Commercial underwriters assign 5-digit <strong>ISO General Liability Class Codes</strong> accurately describing actual hazard ("Carpentry — Interior" vs. "Roofing — Commercial"). Misclassifying heavy structural steel fabrication under a harmless "Hardware Store" class code creates acute underpricing and coverage misrepresentation.',
          'Furthermore, because small businesses grow or shrink unpredictably across 12 months, commercial policies rated on <strong>Annual Gross Sales</strong> or <strong>Payroll</strong> charge a provisional Advance/Deposit Premium at inception—followed by a post-expiration <strong>Premium Audit</strong> reviewing tax returns and payroll filings (941 forms) to issue a precise final refund or additional audit bill.'
        ]
      }
    ],
    tables: [
      {
        title: 'Businessowners Policy (BOP) vs. Commercial Package Policy (CPP)',
        intro: 'Knowing when a risk fits a streamlined BOP vs. requiring a custom CPP is tested heavily on AINS 103.',
        headers: ['Feature', 'Businessowners Policy (BOP)', 'Commercial Package Policy (CPP)'],
        rows: [
          ['Target Market', 'Small, low-to-moderate hazard offices, retail stores, salons, small restaurants.', 'Mid-size/large enterprises, manufacturers, bars, general contractors, heavy risks.'],
          ['Coverage Structure', 'Pre-packaged Special-Form Property + Business Income (12 mos Actual Loss) + CGL.', 'Modular: combine Common Conditions with any custom CP, CGL, Crime, Inland Marine, Farm parts.'],
          ['Pricing &amp; Eligibility', 'Discounted package rate subject to strict revenue (e.g., &le;$6M–$10M) &amp; sq-ft ceilings.', 'Individually underwritten per line; higher flexibility &amp; manuscript endorsements.'],
          ['What Both Exclude', 'Workers\' Comp, Commercial Auto (BAP), Health, Professional E&amp;O (unless added via rider).', 'Workers\' Comp is still always a separate standalone policy!']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'BOP vs. CPP Routing',
        title: 'Comparing Two Main Street Submissions',
        facts: 'Prospect 1: A 2,400 sq ft physical therapy clinic with $1.1M annual revenue, no autos, and $150k office/treatment gear. Prospect 2: A 65,000 sq ft chemical adhesives plant with $24M sales, 12 delivery trucks, and specialized environmental hazards.',
        resolution: 'Prospect 1 routes cleanly via straight-through **BOP (BP 00 03)** (gaining Special Property + 12-mo Actual Loss Sustained BI + CGL—plus attaching Professional Malpractice/Cyber). Prospect 2 violates BOP square footage, revenue, and chemical hazard limits—requiring a custom **CPP** (CP + CGL + Pollution + separate BAP + separate WC).'
      },
      {
        tag: 'Commercial Premium Audit',
        title: 'Year-End Payroll &amp; Sales True-Up',
        facts: 'A commercial electrical contractor estimates $400,000 payroll at inception (deposit CGL rate $15 per $1,000 = $6,000 advance). Boom demand lifts actual audited payroll to $650,000.',
        resolution: 'Final Earned Exposure = 650 units &times; $15 = **$9,750**. Because the contractor paid $6,000 upfront, the carrier issues an **Audit Endorsement billing $3,750** additional earned premium.'
      }
    ],
    wordings: [
      {
        term: 'Premium Audit Condition (Sales &amp; Payroll Adjustment)',
        tag: 'Commercial Billing Cycle',
        wording: 'Advance premium is a deposit based on estimated exposure; following policy expiration we determine actual earned premium via audit.',
        plain: 'If a contractor estimates $500k payroll at bind and lands giant contracts pushing actual payroll to $800k, the insurer issues an Audit Endorsement billing the extra 60% exposure.'
      }
    ],
    roles: {
      uw: 'Routes low-hazard Main Street firms through fast BOP tracks while catching disqualified risks (bars, auto body shops, manufacturing >$10M) for manual CPP pricing and careful ISO GL class coding.',
      claims: 'Applies BOP\'s built-in 12-month Actual Loss Sustained Business Income rules cleanly (no Coinsurance penalty!) while verifying operations match the bound class codes.',
      prod: 'Warns growing startups early about year-end Premium Audits so sudden $5k audit bills don\'t blindside cash flow, and supplements BOPs with missing Cyber, E&amp;O, HNOA, and Workers\' Comp.',
      dev: 'Builds automated `BOP_ELIGIBLE` vs. `CPP_REFERRAL` rules engines gating NAICS/ISO class eligibility, square-footage limits, and post-expiration `AuditTransaction` billing workflows.'
    },
    examTraps: [
      '<strong>BOP Built-In BI Trap:</strong> Unlike standalone CP 00 30 which often requires choosing a dollar limit and coinsurance %, a standard BOP gives <strong>12 months Actual Loss Sustained BI</strong> with zero coinsurance penalty!',
      '<strong>Class Code Eligibility Trap:</strong> Even tiny 800-sq-ft bars, nightclubs, banks, and auto repair garages are normally <strong>ineligible</strong> for a standard BOP due to hazard type, regardless of low sales.',
      '<strong>BOP Exclusions Trap:</strong> A BOP covers Property + BI + CGL—it still excludes Workers\' Comp, Commercial Auto, and Professional E&amp;O unless added.'
    ],
    checkpoints: [
      {
        q: 'How does Business Income protection inside a standard ISO Businessowners Policy (BOP BP 00 03) typically differ from standalone CP 00 30 Commercial Property?',
        options: ['BOP excludes Business Income entirely', 'BOP typically covers Actual Loss Sustained for up to 12 months with NO Coinsurance penalty', 'BOP applies a strict 90% Coinsurance penalty to BI', 'BOP only covers Flood shutdowns'],
        ans: 1,
        exp: 'A signature advantage of the ISO BOP is built-in Actual Loss Sustained Business Income for up to 12 months without a Coinsurance clause.'
      },
      {
        q: 'Which small business is LEAST likely to qualify for a standard Businessowners Policy (BOP)?',
        options: ['A 1,500 sq ft neighborhood accounting firm', 'A 3,000 sq ft women\'s clothing boutique', 'An auto repair garage / late-night tavern', 'A 4,000 sq ft dental office'],
        ans: 2,
        exp: 'High-hazard occupancies like auto repair shops, bars/taverns, banks, and heavy manufacturing are ineligible for standard BOP programs and require a CPP.'
      },
      {
        q: 'Why does a CGL insurer audit a contractor\'s payroll and gross sales records 60 days after policy expiration?',
        options: ['To retroactively raise the CGL base rate', 'To reconcile initial estimated deposit exposure against true actual payroll/sales earned during the term', 'To calculate IBNR loss reserves', 'To enforce Workers\' Compensation Stop-Gap rules'],
        ans: 1,
        exp: 'Because payroll and revenue fluctuate mid-year, commercial insurers collect an initial deposit and run a Premium Audit after expiration to bill or refund the true earned difference.'
      }
    ],
    faqs: [
      { q: 'Does a BOP include Cyber or Professional Liability by default?', a: 'Base BOP forms include limited/zero Cyber or E&O unless you attach a Cyber or Limited Professional Liability endorsement—tech firms and consultants still need standalone Tech E&O + Cyber.' },
      { q: 'Can an auto repair garage or nightclub buy a standard BOP?', a: 'No—bars, auto repair shops, large manufacturers, and banks exceed standard BOP hazard guidelines and require a customized CPP.' }
    ]
  },

  // 7. AINS 103 ASSIGNMENT 6
  {
    slug: 'ains-103-evolving-commercial-roles',
    title: 'AINS 103 Assignment 6: InsurTech, AI & Dev/BA Map',
    metaDesc: 'Master AINS 103 Assignment 6: automated underwriting, predictive analytics, IoT/drone loss control, plus Policy/Billing/Claims schema guide for IT devs.',
    h1: 'AINS 103 Assignment 6: Evolving Commercial Tech &amp; Role Map',
    eyebrow: 'AINS 103 • Assignment 6 of 6 • InsurTech & Career Guide',
    heroLead: 'Modern commercial insurance runs on APIs, predictive analytics, aerial LiDAR roof scans, IoT water/telematics sensors, and straight-through underwriting. See how AINS 103 applies directly to Underwriters, Claims, PAs, and Software Developers / BAs.',
    primaryToolHref: '/ains-103-practice-quiz',
    primaryToolLabel: 'Take AINS 103 Quiz',
    heroImg: 'pc-3d-claims-accounting.jpg',
    diagramImg: 'ains-diagram-103-tech.svg',
    sceneIcon: '💻',
    sceneTag: 'Assignment 6 • Tech & AI',
    sceneTitle: 'InsurTech & Core Architecture',
    scenePoints: [
      '<strong>Automated UW:</strong> Rules engines prefill &amp; bind clean SMB BOPs in seconds',
      '<strong>Loss Control Tech:</strong> IoT pipe sensors, dashcams &amp; drone inspections',
      '<strong>Predictive Models:</strong> GLMs &amp; ML flag hidden severity clusters',
      '<strong>Dev / BA Bridge:</strong> Maps AINS terms to Policy, Billing &amp; Claims DBs'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Assignment 6', slug: 'ains-103-evolving-commercial-roles' }
    ],
    switcherLinks: switcher103,
    deepSections: [
      {
        heading: 'Chapter 1: How AI, IoT Sensors &amp; Automated Rules Are Reshaping Commercial P&amp;C',
        paragraphs: [
          'Two decades ago, quoting a Main Street bakery or warehouse required 12-page faxed ACORD applications, manual 3-week property inspections, and tedious rate-book lookups. Modern commercial carriers embed third-party data prefill APIs (Dun &amp; Bradstreet financials, Verisk COPE building footprints, Secretary of State filings, OSHA logs) directly into digital portals so low-hazard small businesses quote and bind in under two minutes via <strong>Straight-Through Processing (STP)</strong>.',
          'Meanwhile, <strong>Predictive Analytics (GLMs &amp; Machine Learning)</strong> uncover hidden loss interactions human underwriters might overlook—spotting toxic claims patterns across roof age, litigation venue, and subcontractor mix—while <strong>IoT Risk Prevention</strong> actively stops losses before claims happen: ultrasonic smart water shutoff valves cut basement pipe floods, thermal infrared sensors warn factories of switchgear arcing, and AI commercial fleet dashcams exonerate innocent truckers during false accident claims.'
        ]
      },
      {
        heading: 'Chapter 2: The Developer &amp; Business Analyst Guide to Insurance Core Entities',
        paragraphs: [
          'If you are a software engineer, QA specialist, or BA building commercial systems on Guidewire PolicyCenter/ClaimCenter, Duck Creek, or custom InsurTech APIs, nearly every tough production bug traces back to misunderstanding insurance domain boundaries:',
          '(1) Never treat a Policy as a single flat row—a Policy has versioned time-bounded <strong>PolicyPeriods (Effective &rarr; Expiration)</strong> that branch cleanly for Mid-Term Endorsements and <strong>Out-of-Sequence Endorsements (OOSE)</strong>! (2) Separate <strong>Billing &amp; Ledger accounting</strong> from policy writing: every written transaction creates daily Earned vs. Unearned (UPR) schedules plus year-end <strong>Premium Audit</strong> deltas. (3) Model Claims strictly as <code>Claim &rarr; Exposure (Injured Party/Vehicle/Property) &rarr; ReserveLine (Indemnity vs. ALAE) &rarr; Payment/Subrogation Recovery</code> so actuarial triangles and state DOI reporting reconcile cleanly.'
        ]
      }
    ],
    tables: [
      {
        title: '1. Insurance Software Developer / BA Entity Mapping (Core Systems)',
        intro: 'For engineers, QA testers, and BAs building platforms like Guidewire, Duck Creek, or custom InsurTech APIs, here is how AINS concepts translate into software entities:',
        headers: ['AINS Business Concept', 'Core Software Module &amp; Entity', 'Key Engineering / Data Rule'],
        rows: [
          ['Account, Named Insured &amp; Location', 'Policy Admin (`Account → PolicyPeriod → PolicyLocation`)', 'Track `EffectiveDate` &amp; `ExpirationDate` cleanly; support Out-of-Sequence Endorsements (OOSE).'],
          ['DICE Coverages, Limits &amp; Deductibles', '`Coverage → CovTerm (Limit / Deductible / Option)`', 'Version form editions (`CG 00 01 04 13`) per state filing date; Endorsements override base clauses.'],
          ['Written vs. Earned vs. UPR', 'Billing &amp; Ledger (`WrittenTransaction → EarnedSchedule`)', 'Calculate pro-rata / short-rate daily earnings and support commercial Premium Audit adjustments.'],
          ['FNOL, Reserves, IBNR &amp; Subrogation', 'Claims (`Claim → Exposure → ReserveLine → Transaction`)', 'Separate Indemnity vs. ALAE reserves; trigger Subrogation recovery receivables &amp; deductible refunds.']
        ]
      },
      {
        title: '2. Emerging Commercial Loss Control &amp; Underwriting Technologies',
        intro: 'How InsurTech reduces loss ratios and speeds up commercial underwriting.',
        headers: ['Technology', 'Insurance Function Impacted', 'Measurable Impact'],
        rows: [
          ['IoT Smart Water / Thermal Sensors', 'Commercial Property Loss Control', 'Shuts off main water valves or detects electrical panel overheating before a $500k fire/flood occurs.'],
          ['AI Aerial &amp; Drone Roof Imagery', 'Underwriting &amp; CAT Claims', 'Grades commercial roof hail wear and solar panels remotely without climbing ladders.'],
          ['AI Dashcams &amp; Fleet Telematics', 'Commercial Auto (BAP)', 'Coaches drivers in real time on distraction/following distance and provides crash video exoneration.'],
          ['API Data Prefill &amp; Straight-Through Processing', 'SMB Underwriting &amp; Distribution', 'Prefills business entity, payroll, and building square footage from 3 questions to bind BOPs in &lt;2 minutes.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Engineering Scenario (OOSE)',
        title: 'Out-of-Sequence Endorsement Integrity in Policy Admin',
        facts: 'A commercial auto policy runs Jan 1–Dec 31. On April 1, the insured adds Truck #4 (backdated effective Feb 1). Earlier, on March 1, a rate-changing garage location change was processed effective March 15.',
        resolution: 'If naive software simply overwrites the March 15 slice, Truck #4 disappears or misprices after March 15! Proper policy architecture uses immutable effective-dated slices (`EffDate`–`ExpDate`) and replays Out-of-Sequence Endorsements cleanly forward across slice boundaries.'
      },
      {
        tag: 'IoT Prevention ROI',
        title: 'Smart Leak Sensors Inside a High-Rise Apartment Builder',
        facts: 'A 10-story luxury condo under construction suffers frequent $400k overnight pipe breaks. The Builders Risk underwriter mandates automatic IoT ultrasonic flow shutoff sensors on all risers in exchange for a 15% premium credit.',
        resolution: 'Sensors automatically trigger emergency shutoff valves within 90 seconds of abnormal night flow—turning a $400k multi-floor drywall catastrophe into a $1,200 mop-up!'
      }
    ],
    wordings: [
      {
        term: 'Automated Underwriting Referral vs. Straight-Through Processing (STP)',
        tag: 'Rules Engine Logic',
        wording: 'Applications satisfying automated underwriting guidelines bind automatically; threshold breaches trigger a human underwriter referral.',
        plain: 'Software handles clean low-hazard accounts automatically so human underwriters spend their expertise analyzing nuanced commercial risks, manuscripts, and loss runs.'
      }
    ],
    roles: {
      uw: 'Partners with data science and loss-control engineers to translate predictive GLMs, drone roof scans, and IoT water/telematics programs into sharper commercial appetite segmentation and pricing credits.',
      claims: 'Leverages automated FNOL triage, AI dashcam crash-video exoneration, and high-res aerial storm imagery to resolve straightforward losses in days while freeing specialists for complex liability suits.',
      prod: 'Adopts digital client intake APIs and self-service COI portals while winning Schedule Rating credits for clients deploying smart sensors, telematics, and Cyber MFA.',
      dev: 'Directly bridges AINS domain fidelity with rock-solid `PolicyPeriod` slicing, state-filed SERFF form versioning, UPR/Audit ledgers, and clean Claim-to-Exposure reserving architectures.'
    },
    examTraps: [
      '<strong>AI vs. Human Underwriter Trap:</strong> Straight-Through Processing automates <em>small, uniform, low-hazard</em> applications (BOPs)—human underwriters remain vital for large complex manufacturing, manuscripts, and broker negotiations.',
      '<strong>Predictive Analytics Trap:</strong> Machine learning/GLMs do NOT replace state DOI rate regulation—all rating variables must stay actuarially justified and non-discriminatory under state law.',
      '<strong>Data Quality Trap:</strong> Third-party prefill APIs speed quotes, yet underwriters and PAs remain legally responsible for verifying unusual operational exposures.'
    ],
    checkpoints: [
      {
        q: 'In an automated commercial underwriting engine, what happens when a restaurant application shows clean 5-year history EXCEPT an uninspected deep-fryer hood?',
        options: ['The policy binds anyway with zero warning', 'The automated rules engine triggers a human Underwriter Referral rather than Straight-Through Processing', 'Claims IBNR pays the fine', 'The system issues an ACORD 25 Certificate'],
        ans: 1,
        exp: 'Clean standard accounts clear Straight-Through Processing automatically; threshold breaches or missing safety controls trigger a Referral to a human underwriter.'
      },
      {
        q: 'For an InsurTech backend developer modeling a Commercial Liability loss inside Claims software, which reserve buckets must stay strictly separated for Loss Ratio &amp; statutory reporting?',
        options: ['UPR and Policyholder Surplus', 'Indemnity (Loss) reserves vs. ALAE (Claim-specific expense) reserves', 'Stock vs. Mutual dividends', 'Basic vs. Broad causes of loss'],
        ans: 1,
        exp: 'Claims ledgers separate pure Indemnity payouts from Allocated Loss Adjustment Expenses (ALAE) like defense lawyers tied directly to that file.'
      },
      {
        q: 'How do commercial ultrasonic water sensors and thermal electrical scanners primarily improve an insurer\'s Loss Ratio?',
        options: ['They speed up year-end Premium Audits', 'They detect leaks or electrical overheating early—preventing or drastically reducing property severity before catastrophic fire/water losses occur', 'They eliminate the need for Policy Declarations', 'They replace Claims-Made Retroactive Dates'],
        ans: 1,
        exp: 'IoT sensors turn passive insurance into proactive Loss Prevention and Loss Reduction, shutting off leaks or catching hot electrical panels early.'
      }
    ],
    faqs: [
      { q: 'Why do IT developers and Business Analysts working in insurance take the AINS certification?', a: 'Knowing exact insurance workflows (Binders vs. Dec Pages, Endorsement overrides, UPR accounting, Claims-Made Retroactive Dates, Case Reserves vs. IBNR) eliminates costly specification bugs in Policy, Billing, and Claims software.' },
      { q: 'Will automated underwriting replace commercial underwriters?', a: 'No—automation handles routine small-business data entry and simple BOPs, freeing commercial underwriters to analyze complex exposures, negotiate terms, and manage broker relationships.' }
    ]
  },

  // 8. AINS 103 PRACTICE QUIZ
  {
    slug: 'ains-103-practice-quiz',
    title: 'AINS 103 Practice Exam: 15 Free Commercial Questions',
    metaDesc: 'Practice AINS 103 with 15 free Commercial Lines exam questions covering 80% Coinsurance math, CGL CG 20 10, E&O Claims-Made, BAP, Workers Comp & BOP.',
    h1: 'AINS 103 Practice Exam: 15 Free Commercial Lines Questions',
    eyebrow: 'AINS 103 • Interactive Self-Assessment',
    heroLead: 'Test your Commercial Insurance readiness across Coinsurance calculations, Special Causes of Loss, CGL Additional Insureds, Business Auto Symbols, Monopolistic Workers\' Comp, Ocean General Average, and InsurTech schemas.',
    primaryToolHref: '/ains-ethics-311-guide',
    primaryToolLabel: 'Proceed to Ethics 311',
    heroImg: 'pc-3d-liability.jpg',
    diagramImg: 'ains-diagram-103-hub.svg',
    sceneIcon: '📝',
    sceneTag: '15 Exam Qs',
    sceneTitle: 'AINS 103 Self-Test',
    scenePoints: [
      '<strong>Worked Calculations:</strong> Coinsurance penalty &amp; EMR scenarios',
      '<strong>Form Mastery:</strong> CP 00 10, CP 10 30, CG 00 01, CA 00 01, BP 00 03',
      '<strong>Target Score:</strong> Aim for 13/15 (87%+) before Prometric test',
      '<strong>100% Free:</strong> Instant feedback &amp; rationales'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 103', slug: 'ains-103' },
      { label: 'Practice Quiz', slug: 'ains-103-practice-quiz' }
    ],
    switcherLinks: switcher103,
    quizKey: 'ains-103',
    faqs: [
      { q: 'What math formulas should I memorize before the AINS 103 exam?', a: 'Memorize the 80% Coinsurance payout formula ((Did / Should) × Loss - Deductible), Business Income (Net Income + Continuing Expenses), and Experience Mod (EMR > 1.00 = surcharge).' },
      { q: 'What is the final requirement after passing AINS 101, 102/103, and an elective?', a: 'Completing The Institutes\' free mandatory online Ethics 311 module!' }
    ]
  },

  // 9. ETHICS 311 STUDY GUIDE
  {
    slug: 'ains-ethics-311-guide',
    title: 'AINS Ethics 311 Guide: Ethical Decisions in Insurance',
    metaDesc: 'Free study overview for The Institutes mandatory Ethics 311 module: real ethical dilemmas across underwriting, claims adjusting, producers & data privacy.',
    h1: 'Ethics 311: Ethical Decision-Making in Risk &amp; Insurance',
    eyebrow: 'The Institutes • Mandatory Designation Requirement',
    heroLead: 'Every AINS designation requires completing The Institutes\' free Ethics 311 course (*Ethical Decision Making in Risk and Insurance*). Learn the core ethical principles and common workplace dilemmas tested across underwriting, claims, sales, and data.',
    primaryToolHref: '/insurance-terms',
    primaryToolLabel: 'Return to AINS Portal',
    heroImg: 'pc-3d-academy-hub.jpg',
    diagramImg: 'ains-diagram-ethics.svg',
    sceneIcon: '🧭',
    sceneTag: 'Ethics 311 • Required',
    sceneTitle: 'Professional Ethics Pillars',
    scenePoints: [
      '<strong>Mandatory Requirement:</strong> Required for all AINS designees',
      '<strong>Good Faith Duty:</strong> Prompt, transparent claims &amp; underwriting conduct',
      '<strong>Conflicts of Interest:</strong> Honesty on apps, COIs &amp; commissions',
      '<strong>Data &amp; AI Ethics:</strong> Protecting PII &amp; avoiding unfair proxy bias'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'Ethics 311 Guide', slug: 'ains-ethics-311-guide' }
    ],
    switcherLinks: [
      { slug: 'ains-101', label: 'AINS 101' },
      { slug: 'ains-102', label: 'AINS 102' },
      { slug: 'ains-103', label: 'AINS 103' },
      { slug: 'ains-ethics-311-guide', label: 'Ethics 311' }
    ],
    deepSections: [
      {
        heading: 'Chapter 1: Why Insurance Demands Higher Ethical Standards Than Ordinary Commerce',
        paragraphs: [
          'Unlike buying coffee or sneakers where you inspect the product before paying, an insurance policy is an invisible legal promise delivered months or years later when tragedy strikes. Because policyholders trust insurers with their life savings and business survival—and because insurers trust policyholders for honest risk disclosures—insurance operates as a contract of <strong>Utmost Good Faith (Uberrimae Fidei)</strong>.',
          '<strong>Ethics 311</strong>—The Institutes\' mandatory ethics module required for AINS, CPCU, and AIC designees—emphasizes that <em>legal compliance is only the floor</em>. A true insurance professional resolves gray-area dilemmas where sales targets, bonus pressures, or loyal friendships push against fairness, transparency, and pool integrity.'
        ],
        bullets: [
          '<strong>The Four-Step Ethical Decision Framework:</strong> (1) Identify the factual dilemma and all affected stakeholders (insured, carrier solvency pool, fellow employees, regulators, public), (2) Evaluate duties under Utmost Good Faith, fiduciary loyalty, and statutory rules, (3) Weigh alternatives without rationalizing ("just this once"), and (4) Take transparent action and document clearly.'
        ]
      },
      {
        heading: 'Chapter 2: Real Ethical Pressure Points Across Roles',
        paragraphs: [
          'Every seat inside the P&amp;C ecosystem meets predictable gray-area tests: <strong>Producers</strong> face clients asking to "leave the newly licensed teen off the policy" or type unauthorized Additional Insured text onto an ACORD Certificate to help a friend win a bid—both violate legal misrepresentation and trigger license revocation plus E&amp;O liability. <strong>Underwriters</strong> face Year-End production pressure from top agencies to backdate a Binder after an accident already happened or waive mandatory sprinkler warranties privately.',
          '<strong>Claims Adjusters</strong> uphold the affirmative <strong>Duty of Good Faith and Fair Dealing</strong>—never delaying undisputed payments, hiding applicable endorsements a claimant failed to mention, or using high-pressure lowball tactics. Meanwhile, <strong>Software Developers &amp; Data Analysts</strong> safeguard sensitive PII/PHI/credit records and actively audit AI pricing/fraud models against hidden zip-code or demographic proxy discrimination.'
        ]
      }
    ],
    tables: [
      {
        title: 'Common Insurance Ethics Dilemmas by Job Role',
        intro: 'Ethics 311 challenges professionals to resolve gray-area pressures beyond minimal legal compliance.',
        headers: ['Role', 'Ethical Pressure', 'Correct Professional Standard'],
        rows: [
          ['Underwriter', 'Top producer pressures you to backdate a binder or hide a warehouse hazard to hit Q4 quota.', 'Never alter effective dates or bypass approved underwriting rules—fiduciary duty protects pool solvency.'],
          ['Claims Adjuster', 'Pressure to delay undisputed claim payments or push lowball ACV settlements before year-end.', 'Pay undisputed amounts promptly in Good Faith and disclose applicable coverages fairly.'],
          ['Producer / Agent', 'Client asks you to omit a teen driver or type "Additional Insured" onto a COI without buying the endorsement.', 'Refuse material misrepresentation and never issue deceptive Certificates of Insurance.'],
          ['InsurTech Dev / Analyst', 'Predictive model uses a zip/demographic proxy causing unfair disparate impact against protected classes.', 'Audit training features for fairness, explainability, PII privacy, and state regulatory compliance.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Producer COI Trap',
        title: 'Refusing to Type Unendorsed Language on an ACORD Certificate',
        facts: 'A loyal roofing client urgently needs an ACORD 25 Certificate reading "Additional Insured — Completed Operations CG 20 37 &amp; Waiver of Subrogation" by 3 PM to receive a $90,000 progress check. His actual policy does NOT carry either endorsement, and underwriting cannot review it until tomorrow.',
        resolution: 'Typing those words onto an informational COI when the policy lacks the endorsements constitutes **material misrepresentation / fraud**, risks state producer license revocation, and exposes the agency to E&amp;O damages. Submit the underwriting request first—never falsify a COI.'
      },
      {
        tag: 'Claims Good Faith Duty',
        title: 'Uncovered Loss vs. Hidden Rider Found in File',
        facts: 'A grieving homeowner calls to claim $18,000 in stolen heirloom watches, expecting a quick $1,500 limit payout under standard HO-3. Checking Page 4 of the file, the adjuster spots an unmentioned $25,000 Scheduled Personal Property floater paying full value.',
        resolution: 'Good Faith Claims Handling requires the adjuster to proactively disclose the Scheduled Jewelry coverage and pay the full **$18,000** immediately—never exploiting the policyholder\'s lack of contract memory.'
      }
    ],
    roles: {
      uw: 'Applies objective risk guidelines fairly across all accounts without favoritism, backdating effective dates, or undocumented side promises that destabilize the carrier\'s loss pool.',
      claims: 'Honors the Duty of Good Faith and Fair Dealing—promptly paying undisputed sums, communicating policy basis transparently, and never hiding applicable endorsements.',
      prod: 'Places long-term client financial protection ahead of short-term commission bonuses, preserves strict honesty on all insurance applications, and refuses improper COI modifications.',
      dev: 'Safeguards sensitive PII/PHI/financial data under strict access control, logs auditable underwriting decisions, and tests automated ML rating/fraud algorithms against unfair proxy bias.'
    },
    examTraps: [
      '<strong>Legal Floor vs. Ethical Ceiling:</strong> Ethics 311 stresses that simply avoiding arrest or regulatory fines ("bare legality") falls short of ethical professional conduct.',
      '<strong>Conflict of Interest Disclosure:</strong> Accepting undisclosed kickbacks, secret volume bribes, or steering clients strictly for higher commission breaches fiduciary trust.'
    ],
    checkpoints: [
      {
        q: 'An elite commercial agent who brings $4M in annual revenue asks an underwriter to backdate a Builders Risk binder by 48 hours to cover a storm loss that occurred yesterday. What is the ONLY ethical and legal action?',
        options: ['Backdate it once for a top-tier agency partner', 'Refuse flatly—backdating coverage to cover a known prior loss constitutes insurance fraud and violates fiduciary solvency duties', 'Approve the binder under an SIR', 'Split the claim 50/50'],
        ans: 1,
        exp: 'Insurance only covers uncertain future Pure Risks; backdating a binder after a known loss has occurred is fraud regardless of producer size.'
      },
      {
        q: 'Under the Duty of Good Faith in Claims Handling, if an adjuster discovers an applicable endorsement that a policyholder forgot they bought, the adjuster must:',
        options: ['Pay only what the policyholder specifically asked for', 'Proactively inform the policyholder and honor all covered benefits fairly', 'Wait for the policyholder to hire a Public Adjuster first', 'Close the file as a zero-payout CLUE inquiry'],
        ans: 1,
        exp: 'Good Faith and Unfair Claims Settlement Acts obligate adjusters to disclose applicable coverages and pay rightful benefits fairly without concealing endorsements.'
      },
      {
        q: 'When building an automated underwriting or pricing model, what ethical responsibility rests directly on InsurTech Developers and Data Analysts?',
        options: ['Maximize premiums in high-claim areas regardless of legality', 'Audit training datasets and model weights to protect PII and prevent unfair disparate proxy discrimination against protected classes', 'Bypass human referrals entirely', 'Hide underwriting criteria from state regulators'],
        ans: 1,
        exp: 'Data/AI ethics require rigorous PII protection, transparency, and testing models to prevent proxy variables from replicating prohibited discrimination.'
      }
    ],
    faqs: [
      { q: 'Does Ethics 311 cost extra from The Institutes?', a: 'No! The Institutes provides Ethics 311 free of charge as a mandatory module to complete designations like AINS and CPCU.' },
      { q: 'How long does it take to finish Ethics 311?', a: 'Most candidates complete the online Ethics 311 module and its scenario assessment in roughly 1 to 2 hours.' }
    ]
  }
];
