/**
 * AINS 102: Understanding Personal Insurance (7 pages: Hub + 5 Modules + 15-Q Practice Quiz)
 */

const switcher102 = [
  { slug: 'ains-102', label: 'AINS 102 Hub' },
  { slug: 'ains-102-personal-risk-and-auto-liability', label: '1. Risk & PAP Part A' },
  { slug: 'ains-102-personal-auto-coverages-and-rating', label: '2. PAP Parts B–D & ZIP' },
  { slug: 'ains-102-homeowners-iso-forms', label: '3. Homeowners HO Forms' },
  { slug: 'ains-102-personal-umbrella-flood-specialty', label: '4. Umbrella & Flood' },
  { slug: 'ains-102-personal-underwriting-claims', label: '5. Personal UW & Claims' },
  { slug: 'ains-102-practice-quiz', label: 'Practice Quiz' }
];

module.exports = [
  // 1. AINS 102 HUB
  {
    slug: 'ains-102',
    title: 'AINS 102 Free Study Guide: Understanding Personal Lines',
    metaDesc: 'Free AINS 102 certification guide: Personal Auto Policy (PAP), Homeowners HO-2 to HO-8 forms, Personal Umbrella, Flood, PPC 1-10 & practice quiz.',
    h1: 'AINS 102: Understanding Personal Insurance (Study Guide)',
    eyebrow: 'The Institutes • AINS 102 Personal Lines Concentration',
    heroLead: 'AINS 102 teaches how families and individuals transfer vehicle, home, watercraft, and personal liability risk. Explore all 5 Personal Lines modules—covering PAP Parts A–D, Homeowners HO-2 through HO-8, Personal Umbrella, NFIP Flood, and telematics.',
    primaryToolHref: '/ains-102-personal-risk-and-auto-liability',
    primaryToolLabel: 'Start Module 1',
    heroImg: 'pc-3d-motor.jpg',
    diagramImg: 'ains-diagram-102-hub.svg',
    sceneIcon: '🏡',
    sceneTag: 'AINS 102 • Personal',
    sceneTitle: 'Personal Insurance Scope',
    scenePoints: [
      '<strong>Personal Auto (PP 00 01):</strong> Vehicles, Split Limits, PIP, UM &amp; OTC',
      '<strong>Homeowners (HO-2 to HO-8):</strong> Coverages A–F, Perils &amp; Valuation',
      '<strong>Excess &amp; CAT:</strong> Personal Umbrella SIR, Flood, Quake &amp; Watercraft',
      '<strong>UW &amp; Claims:</strong> CLUE, ISO PPC 1–10, Roof ACV &amp; Telematics'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'How Personal Insurance Protects Households From Scratch',
        paragraphs: [
          'If AINS 101 taught how an insurance company operates inside, <strong>AINS 102 puts you face-to-face with the actual policies sold to everyday individuals and families</strong>. Every household holds four core financial assets that a sudden accident or disaster can wipe out: (1) their physical residence or condo interior, (2) personal vehicles and belongings, (3) current paychecks and future wage-earning power, and (4) retirement savings and investments exposed to court judgments.',
          'Personal Lines policies solve this with standardized, self-contained ISO forms—led by the <strong>Personal Auto Policy (PP 00 01)</strong> for cars and pickups, the <strong>Homeowners Suite (HO-2 through HO-8)</strong> for houses, apartments, and condos, and catastrophic wrappers like <strong>Personal Umbrella</strong> and <strong>NFIP Flood</strong>. Just as important for beginners: Personal Lines has strict boundaries separating personal vs. business risk. Drive your SUV for family errands and it is covered; haul pizza orders for DoorDash or tow a commercial trailer for a contractor LLC without an endorsement, and standard personal policies exclude the crash immediately.'
        ],
        bullets: [
          '<strong>Personal vs. Commercial Split:</strong> Personal Lines serves individuals/households (high policy count, standardized automated underwriting, strong state consumer protection laws). Commercial Lines (AINS 103) serves LLCs, corporations, fleets, and jobsites.',
          '<strong>Exam Weight Breakdown:</strong> On AINS 102, expect roughly 40% Personal Auto (PP 00 01 Parts A–D + rating), 35% Homeowners &amp; Dwelling forms (HO-2 to HO-8 + Coverages A–F + 80% rule), and 25% Umbrella/Flood/Underwriting/Claims.'
        ]
      }
    ],
    subSection: {
      title: 'All 5 AINS 102 Modules + Practice Exam',
      intro: 'Work through Personal Auto, Homeowners, Excess/CAT policies, and Personal Underwriting sequentially.',
      cards: [
        { icon: '🚗', badge: 'Module 1', title: 'Personal Risk &amp; Auto Liability (PAP Part A)', summary: 'Personal exposures, covered &amp; excluded vehicles, Tort vs. No-Fault laws, Split Limits vs. CSL, and Permissive Use.', slug: 'ains-102-personal-risk-and-auto-liability', cta: 'Module 1' },
        { icon: '🚘', badge: 'Module 2', title: 'PAP Parts B, C, D &amp; Location Rating', summary: 'MedPay, PIP, UM/UIM, Collision vs. Comprehensive (OTC), SR-22, and Garaging ZIP / MVR / ISO Symbol rating.', slug: 'ains-102-personal-auto-coverages-and-rating', cta: 'Module 2' },
        { icon: '🏠', badge: 'Module 3', title: 'Homeowners ISO Forms (HO-2 to HO-8)', summary: 'HO-3 vs. HO-5 vs. HO-4 Renters vs. HO-6 Condo, Coverages A–F, RCV vs. ACV, and Jewelry sublimits.', slug: 'ains-102-homeowners-iso-forms', cta: 'Module 3' },
        { icon: '🌊', badge: 'Module 4', title: 'Personal Umbrella, Flood, Quake &amp; Toys', summary: 'Underlying limit corridors, True Umbrella SIR drop-downs, NFIP Flood, Water Backup, Boats &amp; RVs.', slug: 'ains-102-personal-umbrella-flood-specialty', cta: 'Module 4' },
        { icon: '🛰️', badge: 'Module 5', title: 'Personal Lines UW, Telematics &amp; Claims', summary: 'CLUE claim reports, ISO PPC 1–10 fire classes, 2%–5% Wind deductibles, ACV Roof Schedules &amp; UBI.', slug: 'ains-102-personal-underwriting-claims', cta: 'Module 5' }
      ]
    },
    tables: [
      {
        title: 'Personal Lines Policy Comparison Snapshot',
        intro: 'Quick reference showing which Personal Lines ISO form matches each household risk.',
        headers: ['Household Risk', 'Primary Form', 'Key Exam Concept'],
        rows: [
          ['Family Cars &amp; SUVs', 'Personal Auto Policy (PP 00 01)', 'Excludes livery/delivery; Parts A–D divide liability vs. physical damage.'],
          ['Owner-Occupied Single Home', 'HO-3 Special or HO-5 Comprehensive', 'HO-5 upgrades personal contents to Open Perils automatically.'],
          ['Apartment / Condo', 'HO-4 (Renters) / HO-6 (Condo)', 'HO-6 covers walls-in fixtures + HOA Loss Assessments.'],
          ['High Net Worth Liability', 'Personal Umbrella Policy', 'Requires 250/500/100 Auto &amp; $300k–$500k Home underlying limits.'],
          ['Flood &amp; Earthquake', 'NFIP Flood / Private Flood / CEA Quake', 'Always excluded from standard HO forms—must buy standalone.']
        ]
      }
    ],
    roles: {
      uw: 'Screens personal auto and home applications automatically via MVR, CLUE, aerial roof imagery, ISO PPC fire codes, and state-compliant rating factors.',
      claims: 'Adjusts high-frequency auto collisions, glass/deer losses, and residential wind/water damage cleanly under ACV vs. two-check Replacement Cost rules.',
      prod: 'Conducts full household risk audits—bundling Auto, Home, and Umbrella while catching common coverage traps like jewelry sublimits, water backup, and gig delivery.',
      dev: 'Builds streamlined Personal Lines quote-to-bind portals integrating VIN decoders, driver MVR APIs, geospatial PPC/flood lookups, and mobile UBI telematics feeds.'
    },
    examTraps: [
      'AINS 102 heavily tests <strong>cross-policy boundaries</strong>—knowing what goes on PAP vs. HO-3 vs. Umbrella vs. NFIP Flood (for example: Flood ruins a parked car &rarr; Auto Comprehensive covers it; Flood ruins a house basement &rarr; HO-3 excludes it!).',
      'Watch exact <strong>percentage defaults</strong> (Cov B = 10%, Cov C = 50%–70%, Cov D = 20%–30%) and special property sublimits (e.g., $1,500 jewelry theft cap).'
    ],
    faqs: [
      { q: 'Should I study AINS 102 or AINS 103 first?', a: 'Take AINS 102 if your career focuses on Personal Auto, Homeowners, or consumer InsurTech; choose AINS 103 if you support Commercial lines. Taking both earns your concentration + elective credit!' },
      { q: 'What is the AINS 102 exam format?', a: '50 objective multiple-choice questions completed in 65 minutes covering Personal Auto, Homeowners, Excess/Umbrella, Flood, and Personal Underwriting/Claims.' }
    ]
  },

  // 2. AINS 102 MODULE 1
  {
    slug: 'ains-102-personal-risk-and-auto-liability',
    title: 'AINS 102 Module 1: Personal Risk & PAP Part A Liability',
    metaDesc: 'Study AINS 102 Module 1: personal loss exposures, PAP covered & excluded vehicles, Tort vs No-Fault laws, Split Limits (100/300/100) & Permissive Use.',
    h1: 'AINS 102 Module 1: Personal Risk &amp; PAP Part A Liability',
    eyebrow: 'AINS 102 • Module 1 of 5 • Personal Auto Part A',
    heroLead: 'Every Personal Auto Policy (ISO PP 00 01) begins with Part A—Bodily Injury and Property Damage Liability. Learn which vehicles qualify under a personal form, why rideshare/delivery is excluded, and how state Tort vs. No-Fault laws control payouts.',
    primaryToolHref: '/ains-102-personal-auto-coverages-and-rating',
    primaryToolLabel: 'Next: Module 2 (Parts B–D)',
    heroImg: 'pc-3d-motor.jpg',
    diagramImg: 'pc-diagram-motor.svg',
    sceneIcon: '🚗',
    sceneTag: 'Module 1 • PAP Part A',
    sceneTitle: 'Covered Vehicles & Liability',
    scenePoints: [
      '<strong>Vehicles Covered:</strong> Private sedans, SUVs, pickups (&le;10k lbs), rentals',
      '<strong>Vehicles Excluded:</strong> Motorcycles, RVs, livery/Uber &amp; delivery',
      '<strong>Split Limits:</strong> Per-Person BI / Per-Accident BI / Property Damage',
      '<strong>Permissive Use:</strong> Insurance follows the car for guests'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Module 1', slug: 'ains-102-personal-risk-and-auto-liability' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'Chapter 1: What Vehicles &amp; Drivers Count Under the ISO Personal Auto Policy (PP 00 01)?',
        paragraphs: [
          'The standard ISO Personal Auto Policy covers four main vehicle categories under the definition <strong>"Your Covered Auto"</strong>: (1) any vehicle listed on the Declarations Page, (2) trailers owned by you (which automatically inherit Part A Liability without separate scheduling), (3) temporary substitute vehicles you drive while your listed car is in the repair shop, and (4) <strong>Newly Acquired Autos</strong>. On AINS 102 exams, remember the Newly Acquired rule: a brand-new <em>additional</em> car or a <em>replacement</em> car gets automatic temporary coverage matching your broadest existing Part D or Liability coverages for 14 days (or 4 days for Part D if no vehicle on the policy carried Collision/OTC) provided you notify the insurer within the window.',
          'Just as vital is knowing what PP 00 01 excludes. Fewer-than-four-wheel vehicles (<strong>motorcycles, mopeds, scooters</strong>) and self-propelled motorhomes (RVs) do not qualify and need standalone specialty policies. Vehicles furnished for regular use by an employer (a company fleet truck parked in your driveway every night) are excluded unless endorsed with <em>Extended Non-Owned Liability</em>. And driving for compensation—Uber/Lyft during active app periods, DoorDash delivery, or wholesale hauling—triggers the <strong>Public or Livery Conveyance exclusion</strong> unless a TNC/Rideshare endorsement is attached.'
        ],
        bullets: [
          '<strong>Who Counts as an "Insured" Under Part A?</strong> (1) You and any resident <em>Family Member</em> (spouse, teenage child living at home) driving ANY auto (including rentals or borrowed vehicles), (2) Any person using YOUR covered auto with reasonable belief of <strong>Permissive Use</strong>, and (3) Any person/organization vicariously liable for your use (like your employer if you run a work errand in your personal car).'
        ]
      },
      {
        heading: 'Chapter 2: Reading Part A Split Limits vs. Combined Single Limits (CSL)',
        paragraphs: [
          'Part A Liability protects your net worth when you legally injure another person (<strong>Bodily Injury / BI</strong>) or wreck their vehicle, mailbox, utility pole, or storefront (<strong>Property Damage / PD</strong>). Most US personal auto policies quote <strong>Split Limits</strong> written as three numbers—for example, <strong>100/300/100</strong> ($100,000 maximum Bodily Injury paid for any ONE injured person; $300,000 maximum Bodily Injury across ALL victims in a single crash; and $100,000 maximum Property Damage across all wrecked vehicles/property). Note that legal <strong>Defense Costs (lawyers, court fees)</strong> are paid <em>in addition to</em> Part A policy limits until limits are exhausted by settlement or judgment!',
          'High-net-worth households and Commercial policies often prefer a <strong>Combined Single Limit (CSL)</strong>—such as <strong>$300,000 CSL</strong> or <strong>$500,000 CSL</strong>. Rather than putting a rigid wall between single-person BI, total BI, and PD, a CSL pools the entire limit flexibly so a crash harming one seriously injured pedestrian ($260,000) and minor bumper damage ($15,000) is fully paid within one $300,000 pool.'
        ],
        bullets: [
          '<strong>US Territorial Limits:</strong> The ISO PAP covers accidents inside the United States, US territories/Puerto Rico, and <strong>Canada</strong>—it does NOT cover driving into <strong>Mexico</strong>, which legally requires purchasing separate Mexican Tourist Auto Insurance before crossing the border!'
        ]
      },
      {
        heading: 'Chapter 3: State Financial Responsibility &mdash; Tort vs. No-Fault (PIP) Systems',
        paragraphs: [
          'Auto liability rules vary dramatically by state law. Under a traditional <strong>Tort (At-Fault) Liability System</strong> (~38 US states including CA, TX, IL, GA, OH), whoever caused the crash—determined via police investigation and comparative/contributory negligence laws—owes for the other party\'s medical bills, lost wages, property damage, and pain-and-suffering lawsuits.',
          'Roughly 12 states (such as Florida, New York, Michigan, New Jersey, Massachusetts, and Pennsylvania) operate <strong>No-Fault Auto Laws</strong> to curb minor bodily-injury lawsuits. After a crash in a No-Fault state, each injured person turns FIRST to their <em>own</em> policy\'s Personal Injury Protection (PIP) for prompt medical bills and lost wages regardless of who ran the red light. Injured drivers can only sue the at-fault driver for pain and suffering if injuries cross a statutory <strong>Verbal Threshold</strong> (permanent disfigurement/fracture/death) or <strong>Monetary Threshold</strong> (e.g., medical bills >$2,000–$10,000).'
        ]
      }
    ],
    tables: [
      {
        title: '1. Vehicles Covered vs. Excluded Under Personal Auto (PP 00 01)',
        intro: 'A frequent AINS 102 exam topic is knowing which vehicles qualify automatically vs. which require endorsements or commercial policies.',
        headers: ['Vehicle Type', 'Covered on Standard PAP?', 'Policy &amp; Underwriting Rule'],
        rows: [
          ['Sedans, Coupes, SUVs &amp; Minivans', 'Yes (Standard)', 'Four-wheel private passenger autos garaged at policy residence.'],
          ['Personal Pickups &amp; Vans (&le;10,000 lbs)', 'Yes (Non-Business)', 'Covered unless used for wholesale/retail delivery or commercial hauling.'],
          ['Newly Acquired / Replacement Autos', 'Temporary (14–30 Days)', 'Automatically matches broadest existing Part D/Liability if reported on time.'],
          ['Non-Owned &amp; Vacation Rental Cars', 'Yes (Excess)', 'Personal liability and Part D transfer to temporary personal-use rentals in US/Canada.'],
          ['Trailers', 'Liability Only', 'Owned/non-owned trailers get Part A liability; physical damage requires endorsement.'],
          ['Motorcycles, Scooters &amp; RVs', 'No', 'Fewer than 4 wheels or motorhome bodies require specialty motorcycle/RV policies.'],
          ['Rideshare / Delivery (Uber, DoorDash)', 'No without TNC Rider', 'Excluded under Public/Livery Conveyance during active app periods.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Split Limits Breakdown',
        title: 'Multi-Victim Crash Under 100/300/50 vs. $300,000 CSL',
        facts: 'Jordan rear-ends a luxury EV at an intersection, totaling the EV ($65,000 damage) and hospitalizing Driver A ($140,000 BI) and Passenger B ($45,000 BI). Plus Jordan\'s insurer spends $28,000 on defense attorneys.',
        resolution: 'Under **100/300/50 Split Limits**: Policy pays **$100,000** for Driver A (Jordan owes $40,000 out of pocket because Per-Person BI caps at $100k!), **$45,000** for Passenger B, **$50,000** for the EV (Jordan owes $15,000 out of pocket because PD caps at $50k!), plus **$28,000** defense in addition. Under **$300,000 CSL**: Total claim = $140k + $45k + $65k = **$250,000**, paid 100% by the insurer with **$0 out-of-pocket** plus defense!'
      },
      {
        tag: 'Other Insurance Priority',
        title: 'Out-of-State Vacation Rental & Borrowing a Friend\'s SUV',
        facts: 'A Texas driver carrying 100/300/100 drives to Toronto, Canada in a friend\'s car insured at only 25/50/25 (with permission) and causes a $90,000 crash.',
        resolution: 'Canada lies inside the ISO PAP territory! First, the friend\'s policy on the SUV pays **Primary ($25,000 BI / $25,000 PD depending on loss mix)**; next, the Texas driver\'s own PAP steps in **Excess** up to its 100/300/100 limits to absorb the remaining balance.'
      }
    ],
    wordings: [
      {
        term: 'Split Limits (100/300/100) vs. Combined Single Limit',
        tag: 'Part A Limit Math',
        wording: 'Each person BI limit is our maximum for all damages arising out of bodily injury sustained by any one person in an auto accident.',
        plain: 'In 100/300/100, if one victim has $150k in hospital bills, the policy stops at $100k—even if nobody else was hurt! A $300k CSL pools the full $300k flexibly.'
      },
      {
        term: 'Primary vs. Excess ("Borrowed Car") Rule',
        tag: 'Other Insurance Clause',
        wording: 'Any insurance we provide for a vehicle you do not own shall be excess over any other collectible insurance.',
        plain: 'If you borrow a friend\'s car with permission and cause a crash, the friend\'s policy pays FIRST (Primary) and your own PAP pays SECOND (Excess).'
      }
    ],
    roles: {
      uw: 'Verifies all licensed household residents (never hiding teen drivers), confirms garaging ZIP, screens GVW &le;10,000 lbs on pickups, and flags undisclosed delivery/Uber use or non-owned regular-use company cars.',
      claims: 'Checks Permissive Use and household residency at FNOL, applies Primary vs. Excess priority between vehicle owner and driver policies, and tracks defense expense separately outside Part A limits.',
      prod: 'Educates clients why $50,000 Property Damage barely pays for one modern pickup or EV—steering households toward 100/300/100, 250/500/100, or CSL plus Rideshare riders when needed.',
      dev: 'Encodes vehicle eligibility logic (`wheelCount === 4`, `gvwLbs <= 10000`, `commercialLiveryFlag`), Split Limit vs. CSL settlement buckets, and newly-acquired 14-day grace-window notifications.'
    },
    examTraps: [
      '<strong>Territory Trap:</strong> ISO Personal Auto automatically covers driving in the <strong>United States AND Canada</strong>—it excludes <strong>Mexico</strong>!',
      '<strong>Trailer Trap:</strong> An owned boat or utility trailer gets automatic <strong>Part A Liability</strong> for free, even if not listed—yet its physical damage is NOT covered unless scheduled under Part D.',
      '<strong>Legal Defense Trap:</strong> Under Part A, defense costs are paid <strong>in addition to</strong> policy limits (unlike some specialty/E&amp;S liability policies where defense erodes limits).'
    ],
    scenario: {
      title: 'AINS 102 Scenario: Borrowing a Friend\'s Car + Split Limit Cap',
      setup: 'Alex (carrying 50/100/50 PAP) borrows Sam\'s car (insured 25/50/25) with Sam\'s permission and causes a wreck injuring one pedestrian for $65,000.',
      outcome: 'Sam\'s policy pays **Primary** ($25,000 per-person cap). Alex\'s PAP pays **Excess** up to $50,000—covering the remaining $40,000 cleanly without personal bankruptcy.'
    },
    checkpoints: [
      {
        q: 'Maya buys a 100/300/50 Personal Auto Policy and causes an accident injuring one driver whose hospital bills reach $145,000. What maximum BI dollar amount does Maya\'s policy pay for that victim (ignoring defense costs)?',
        options: ['$50,000', '$100,000', '$145,000', '$300,000'],
        ans: 1,
        exp: 'Under 100/300/50 Split Limits, the first number ($100,000) is a strict Per-Person BI ceiling—even when total Per-Accident BI is $300,000.'
      },
      {
        q: 'Which of the following is automatically EXCLUDED from coverage under an unendorsed standard ISO Personal Auto Policy (PP 00 01)?',
        options: ['Driving a vacation rental sedan in Ontario, Canada', 'Borrowing a neighbor\'s SUV with permission for groceries', 'Driving an owned sedan while actively transporting Uber passengers for pay', 'Towing an owned 1,500-lb utility trailer causing liability damage'],
        ans: 2,
        exp: 'Public or Livery Conveyance (carrying passengers or goods for compensation) is excluded during active TNC/delivery periods unless endorsed; Canada, permissive use, and trailer liability are covered.'
      },
      {
        q: 'Jordan borrows Taylor\'s car with permission and crashes into a parked delivery truck. Whose Personal Auto Policy pays FIRST for the liability damages?',
        options: ['Jordan\'s policy pays Primary, Taylor\'s pays Excess', 'Taylor\'s policy (on the owned car) pays Primary, Jordan\'s pays Excess', 'Both split the loss 50/50 regardless of limits', 'Neither covers permissive non-owners'],
        ans: 1,
        exp: 'In Personal Auto, insurance follows the vehicle FIRST (Owner\'s policy is Primary; Borrower\'s policy is Excess).'
      }
    ],
    faqs: [
      { q: 'Does auto insurance follow the car or the driver?', a: 'In Personal Auto, insurance normally follows the vehicle FIRST (Primary), while the driver\'s own policy acts as Excess if limits run out.' },
      { q: 'Why are state minimum liability limits often dangerously low?', a: 'One modern multi-car crash or ER trauma stay easily exceeds $25,000 Property Damage or $25,000 Bodily Injury—exposing your savings and wages to lawsuits.' }
    ]
  },

  // 3. AINS 102 MODULE 2
  {
    slug: 'ains-102-personal-auto-coverages-and-rating',
    title: 'AINS 102 Module 2: PAP Parts B, C, D & Rating Factors',
    metaDesc: 'Master AINS 102 Module 2: MedPay vs No-Fault PIP, UM/UIM, Collision vs Comprehensive (OTC), Gap, SR-22 & Garaging ZIP/MVR/ISO Symbol rating.',
    h1: 'AINS 102 Module 2: PAP Parts B–D &amp; Premium Rating Factors',
    eyebrow: 'AINS 102 • Module 2 of 5 • Coverages & Rating',
    heroLead: 'Beyond Part A Liability, Personal Auto wraps drivers and cars in three vital layers: Part B (MedPay & No-Fault PIP), Part C (Uninsured/Underinsured Motorist), and Part D (Collision & Comprehensive). Learn every coverage plus the exact factors setting rates.',
    primaryToolHref: '/ains-102-homeowners-iso-forms',
    primaryToolLabel: 'Next: Module 3 (Homeowners)',
    heroImg: 'pc-3d-motor.jpg',
    diagramImg: 'pc-diagram-motor-personal.svg',
    sceneIcon: '🚘',
    sceneTag: 'Module 2 • Parts B–D',
    sceneTitle: 'Parts B, C, D & Rating',
    scenePoints: [
      '<strong>Part B:</strong> MedPay vs. No-Fault PIP (Medical + Lost Wages)',
      '<strong>Part C:</strong> UM / UIM protection against uninsured drivers',
      '<strong>Part D:</strong> Collision (crash) vs. Comprehensive (hail/theft/deer)',
      '<strong>Rating Drivers:</strong> Garaging ZIP, MVR, ISO Symbols &amp; Credit'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Module 2', slug: 'ains-102-personal-auto-coverages-and-rating' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'Chapter 1: Part B (MedPay &amp; No-Fault PIP) &amp; Part C (UM/UIM Uninsured Protection)',
        paragraphs: [
          'Part A protects other people when you crash; <strong>Part B and Part C protect YOU and your family</strong>. Under <strong>Part B — Medical Payments (MedPay)</strong>, the insurer pays emergency ambulance, surgery, dental, and funeral bills for you, resident relatives (even if struck while walking as pedestrians!), and passengers occupying your vehicle—completely regardless of fault and with zero deductible. However, MedPay limits are modest ($1,000–$10,000) and cover ONLY medical/funeral care. In No-Fault states, statutory <strong>Personal Injury Protection (PIP)</strong> expands Part B substantially: paying higher medical limits PLUS 60%–85% of lost wages, replacement housekeeping/childcare services, and survivor benefits.',
          'Roughly 1 in 7 US drivers operates without valid auto insurance—or carries tiny $15k–$25k state minimums. <strong>Part C — Uninsured Motorist (UM) and Underinsured Motorist (UIM)</strong> puts your own policy in the shoes of the uninsured, hit-and-run, or minimally insured driver who struck you. UM/UIM pays YOUR bodily injury medical bills, lost earnings, and pain-and-suffering up to your own Part C limits (and in some states, UMPD covers your wrecked car with a low deductible). Remember the critical AINS UIM offset test: in many states, UIM pays the <em>difference</em> between your UIM limit and what the at-fault driver\'s policy already paid!'
        ],
        bullets: [
          '<strong>Stacking vs. Non-Stacking UM/UIM:</strong> Some states allow multi-vehicle "stacking" (two cars &times; $100k UM = $200k pooled recovery), though most modern policies include anti-stacking language unless higher stacked premiums are paid.',
          '<strong>Hit-and-Run Rule:</strong> Standard ISO Part C requires actual physical contact ("phantom vehicle" must hit your car, not just scare you off the road) unless independent witnesses corroborate in states allowing phantom-driver exceptions.'
        ]
      },
      {
        heading: 'Chapter 2: Part D — Physical Damage (Collision vs. Comprehensive/OTC &amp; Gap)',
        paragraphs: [
          'Part D pays to repair or replace <em>your own vehicle</em> and splits sharply into two distinct deductibles and underwriting loss buckets: <strong>Collision</strong> and <strong>Other Than Collision (Comprehensive / OTC)</strong>. <strong>Collision</strong> covers upset (rollover) or impact with another car, guardrail, pothole, tree, or building—minus your chosen Collision deductible ($500 or $1,000 common). Even if a deer darted onto the road and you swerved safely past the deer into a brick wall, hitting the brick wall is a <strong>Collision</strong> claim.',
          '<strong>Comprehensive (OTC)</strong> covers virtually every non-crash peril listed in the policy: theft, fire, hail, lightning, windstorm, floodwater, vandalism, falling tree limbs, cracked windshields from flying road gravel, and <strong>direct impact with a bird or live animal</strong>. Because OTC losses are outside driver control, carriers typically avoid at-fault renewal surcharges on Comprehensive claims and charge a lower premium per dollar of protection.'
        ],
        bullets: [
          '<strong>Valuation Ceiling &mdash; Lesser of ACV or Cost to Repair:</strong> Standard Part D never pays what you originally bought the car for or what you still owe the bank! If a 2-year-old car worth $22,000 Actual Cash Value (ACV) gets totaled while you owe $27,000 on an 84-month loan, Part D pays $22,000 minus deductible—which is why <strong>Gap / Loan-Lease Payoff</strong> endorsements exist.',
          '<strong>Non-Factory Equipment Trap:</strong> Custom $4,000 stereo rigs, aftermarket lift kits, and non-factory camper shells face strict Part D sublimits ($1,000–$1,500) unless scheduled via a Custom Equipment endorsement.'
        ]
      },
      {
        heading: 'Chapter 3: How Personal Auto Premiums Are Rated (Territory, Driver, ISO Vehicle Symbol &amp; Credit)',
        paragraphs: [
          'Why can identical twins driving the identical Honda Civic pay $1,100 in rural Iowa and $3,400 in urban Miami? Rating engines combine four multiplicative tiers: (1) <strong>Garaging ZIP Territory</strong> (urban congestion, litigation rates, catalytic converter theft, uninsured driver share, and hail frequency), (2) <strong>Driver Class &amp; MVR</strong> (age &lt;25 surcharges, DUI/speeding violations staying on Motor Vehicle Reports 3–5 years, and Good Student / Defensive Driver credits), (3) <strong>ISO Vehicle Symbol</strong> (computed per VIN based on MSRP, aluminum/carbon repair costs, ADAS radar bumper sensors, and theft frequency), and (4) <strong>Prior Loss CLUE Score &amp; Credit-Based Insurance Score</strong> (strictly prohibited by state law in CA, HI, MA, and MI).',
          'Finally, telematics / Usage-Based Insurance (UBI) replaces broad proxy guesses with live driver behavior: tracking exact miles driven, late-night hours (midnight–4 AM), hard braking/cornering events, and phone screen distraction.'
        ]
      }
    ],
    tables: [
      {
        title: '1. Complete Coverage Breakdown: PAP Parts B, C, D &amp; Endorsements',
        intro: 'Memorize the distinction between Collision vs. Comprehensive and MedPay vs. PIP for the AINS 102 exam.',
        headers: ['Coverage', 'Trigger / Perils Covered', 'Deductible &amp; Valuation Rule'],
        rows: [
          ['Part B: Medical Payments (MedPay)', 'Medical/funeral bills for you &amp; passengers regardless of fault.', 'Zero deductible ($1k–$10k cap); does NOT pay lost wages.'],
          ['Part B: Personal Injury Protection (PIP)', 'No-Fault mandatory coverage in 12+ states (FL, NY, MI, NJ).', 'Pays medical care + 60%–85% lost wages + household help quickly.'],
          ['Part C: UM / UIM', 'Hit by an uninsured, hit-and-run, or underinsured at-fault driver.', 'Matches up to your BI limit; crucial because ~14% of US drivers are uninsured.'],
          ['Part D: Collision', 'Impact with another vehicle, tree, guardrail, or rollover.', 'Pays ACV minus deductible ($500/$1,000 typical) regardless of fault.'],
          ['Part D: Comprehensive (OTC)', 'Theft, hail, flood, fire, glass, vandalism, falling tree, live animal/deer strike.', 'Pays ACV minus deductible; usually much cheaper than Collision.'],
          ['Gap / Loan-Lease Payoff', 'Total loss payout falls below remaining auto loan balance.', 'Bridges negative equity on new/low-down-payment financed cars.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Underinsured Motorist Math',
        title: 'Traditional UIM Offset Calculation',
        facts: 'Devon carries $100,000/$300,000 Part C UIM coverage. An at-fault driver carrying only $25,000/$50,000 state minimum BI strikes Devon, causing $85,000 in verified hospital &amp; lost-wage damages. The at-fault insurer tenders its full $25,000 limit.',
        resolution: 'Under standard ISO UIM offset states, Devon\'s $100k UIM maximum is offset by the $25k already collected—leaving up to **$75,000 available** from Devon\'s UIM carrier. Thus Devon receives $25k (at-fault) + **$60k** (UIM) = **$85,000 total recovery** (zero uncovered loss!).'
      },
      {
        tag: 'Collision vs. OTC Classification',
        title: 'The Swiping Deer &amp; Hail-Damaged Hood Scenario',
        facts: 'Car 1 hits a deer squarely on the highway ($4,500 damage). Car 2 swerves to miss a deer and slides into a highway guardrail ($4,500 damage). Both carry $500 Collision / $250 Comprehensive deductibles.',
        resolution: 'Car 1 struck a live animal = **Comprehensive (OTC)**, paying $4,500 &minus; $250 = **$4,250** (generally no at-fault surcharge). Car 2 struck a stationary guardrail = **Collision**, paying $4,500 &minus; $500 = **$4,000** (counted as an at-fault single-vehicle collision!).'
      }
    ],
    wordings: [
      {
        term: 'Collision vs. Comprehensive ("Other Than Collision")',
        tag: 'Classic AINS Exam Question',
        wording: 'Loss caused by missiles, falling objects, fire, theft, flood, hail, vandalism, or contact with a bird or animal is Comprehensive.',
        plain: 'Hit a deer directly = **Comprehensive**. Swerve to avoid the deer and hit a fence or ditch = **Collision**.'
      },
      {
        term: 'Diminished Value vs. Actual Cash Value (ACV)',
        tag: 'First-Party vs Third-Party',
        wording: 'First-party Part D excludes diminution in market value following proper physical repair.',
        plain: 'Your own Collision policy fixes your bumper, not lost resale stigma—third-party Diminished Value is normally claimed only against an at-fault driver\'s insurer (varying by state, e.g., mandatory in Georgia).'
      }
    ],
    ratingFactors: {
      title: '2. Personal Auto Premium Rating Factors &amp; Location Dependencies',
      intro: 'How underwriters and rating engines compute a household\'s auto premium.',
      factors: [
        { name: 'Garaging ZIP &amp; State Tort/No-Fault Rules', impact: 'High', detail: 'Urban traffic density, auto theft, litigation rates, and mandatory PIP laws drive 2x–3x swings.', locationNote: 'Urban corridors (Miami, LA, Detroit, NYC) price drastically higher than rural ZIPs.' },
        { name: 'Driver Age, Experience &amp; MVR', impact: 'High', detail: 'Young drivers (&lt;25), DUIs, and at-fault crashes carry 3–5 year surcharges; Good Student &amp; clean MVRs lower rates.', locationNote: 'CA Prop 103 mandates 20% Good Driver discounts for 3-year clean records.' },
        { name: 'ISO Vehicle Symbols &amp; EV/ADAS Tech', impact: 'High', detail: 'VIN symbols reflect MSRP, theft risk, aluminum body work, and expensive radar bumper calibration.', locationNote: 'EVs and luxury SUVs run 25%–45% higher on Part D physical damage.' },
        { name: 'Credit-Based Insurance Score', impact: 'Med', detail: 'Actuarial data links credit stability to fewer claims across most US states.', locationNote: 'Strictly banned in CA, HI, MA, and MI auto underwriting.' }
      ]
    },
    roles: {
      uw: 'Monitors vehicle symbol tiers (especially luxury EVs and high-theft models), enforces named-driver exclusions where allowed, tracks garaging-address accuracy ("rate evasion" fraud), and audits UBI discounts.',
      claims: 'Classifies borderline claims cleanly between Collision vs. Comprehensive (which dictates deductible size and fault points), settles total losses using regional ACV comparables, and coordinates PIP/MedPay medical subrogation.',
      prod: 'Counsels buyers never to drop Part C UM/UIM below their BI limits, explains why dropping OTC rarely saves money while exposing hail/theft risk, and recommends Gap for high-LTV loans.',
      dev: 'Implements 17-digit VIN decoding pipelines, ISO vehicle symbol tables, garaging ZIP territory multipliers, UIM offset formulas, and state-specific compliance toggles disabling credit-scoring APIs in CA/HI/MA/MI.'
    },
    examTraps: [
      '<strong>Flooded Car Trap:</strong> Unlike a Homeowners policy, Auto <strong>Part D Comprehensive DOES cover flood damage</strong> to a parked car!',
      '<strong>Pedestrian MedPay Trap:</strong> Both Part B MedPay and No-Fault PIP cover you or a resident family member if struck by a car <em>while walking as a pedestrian or riding a bicycle</em>.',
      '<strong>MedPay vs. PIP Trap:</strong> Only <strong>PIP</strong> pays lost wages and replacement essential services—MedPay covers medical and funeral costs ONLY.'
    ],
    checkpoints: [
      {
        q: 'While parked at an airport lot during a flash flood, Sam\'s sedan fills with three feet of muddy water, totaling the electronics. Which PAP coverage pays?',
        options: ['Part A Property Damage Liability', 'Part D Collision', 'Part D Comprehensive (Other Than Collision)', 'Flood is never covered under Auto policies'],
        ans: 2,
        exp: 'Auto Part D Comprehensive explicitly lists Flood among non-collision covered perils (unlike Homeowners forms, which exclude flood).'
      },
      {
        q: 'Which key benefit does statutory No-Fault PIP provide that standard Part B Medical Payments (MedPay) does NOT provide?',
        options: ['Medical and ambulance hospital bills', 'Funeral expenses', 'Lost wages and replacement household services', 'Coverage for passengers inside the car'],
        ans: 2,
        exp: 'MedPay pays medical/funeral bills only; No-Fault PIP pays medical care PLUS a percentage of lost wages and essential household services.'
      },
      {
        q: 'Which four US states prohibit insurers from using Credit-Based Insurance Scores in Personal Auto rating?',
        options: ['Texas, Florida, New York, Illinois', 'California, Hawaii, Massachusetts, Michigan', 'Georgia, Arizona, Nevada, Ohio', 'Pennsylvania, Virginia, Colorado, Oregon'],
        ans: 1,
        exp: 'California, Hawaii, Massachusetts, and Michigan ban or prohibit traditional credit-based insurance scoring in Personal Auto underwriting.'
      }
    ],
    faqs: [
      { q: 'Does Comprehensive cover flood damage to a parked car?', a: 'Yes! Unlike Homeowners policies (which exclude flood), Auto Comprehensive (Part D) DOES cover floodwater damage to your insured vehicle.' },
      { q: 'What is an SR-22 filing?', a: 'A financial responsibility certificate filed by your insurer with the state DMV confirming you carry active minimum auto liability following a DUI or uninsured citation.' }
    ]
  },

  // 4. AINS 102 MODULE 3
  {
    slug: 'ains-102-homeowners-iso-forms',
    title: 'AINS 102 Module 3: Homeowners ISO Forms (HO-2 to HO-8)',
    metaDesc: 'Study AINS 102 Module 3: Homeowners ISO forms (HO-2, HO-3, HO-4, HO-5, HO-6, HO-8, DP-3), Coverages A-F, Named vs Open Perils, RCV vs ACV.',
    h1: 'AINS 102 Module 3: Homeowners Forms &amp; Coverages A–F',
    eyebrow: 'AINS 102 • Module 3 of 5 • Residential Property',
    heroLead: 'Residential property forms protect homes, condos, apartments, and rental dwellings. Master the exact differences between HO-2, HO-3, HO-4, HO-5, HO-6, HO-8, and DP-3—plus Coverages A through F and valuation sublimits.',
    primaryToolHref: '/ains-102-personal-umbrella-flood-specialty',
    primaryToolLabel: 'Next: Module 4 (Umbrella & Flood)',
    heroImg: 'pc-3d-property.jpg',
    diagramImg: 'pc-diagram-property-personal.svg',
    sceneIcon: '🏠',
    sceneTag: 'Module 3 • HO Forms',
    sceneTitle: 'Homeowners Coverages A–F',
    scenePoints: [
      '<strong>HO-3 vs. HO-5:</strong> Open dwelling + Named contents vs. All Open Perils',
      '<strong>HO-4 &amp; HO-6:</strong> Renters contents vs. Condo "walls-in" + Loss Assessment',
      '<strong>Cov A–D (Property):</strong> Dwelling, 10% Other Structures, Contents, ALE',
      '<strong>Cov E–F (Liability):</strong> Personal Liability &amp; Guest Medical ($1k–$5k)'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Module 3', slug: 'ains-102-homeowners-iso-forms' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'Chapter 1: Decoding the ISO Homeowners Alphabet (HO-2 Through HO-8 &amp; DP-3)',
        paragraphs: [
          'Every US residential insurer anchors its products on ISO\'s standardized numbered Homeowners forms, each tailored to a specific occupancy type and peril breadth. <strong>HO-3 (Special Form)</strong> is America\'s workhorse homeowner contract: it covers the Dwelling structure (Coverage A) and Other Structures (Coverage B) on <strong>Open Perils</strong> (anything not explicitly excluded—meaning mysterious sudden damage or falling objects are covered unless excluded), while covering Personal Property contents (Coverage C) on <strong>16 Named Perils</strong> (Fire, Wind, Theft, Burst Pipe, etc.).',
          'To plug that contents gap, affluent households choose <strong>HO-5 (Comprehensive Form)</strong>—which upgrades Coverage C contents to <strong>Open Perils</strong> too (so spilling red wine on a Persian rug or accidentally dropping a laptop is covered unless excluded!) and defaults Contents payout to Replacement Cost rather than Actual Cash Value. Meanwhile, tenants buy <strong>HO-4 (Renters)</strong> for contents + liability + hotel displacement; condo owners buy <strong>HO-6 (Unit-Owners)</strong> for interior walls-in upgrades + HOA Loss Assessment; owners of historic 120-year-old Victorian homes whose full rebuild cost far exceeds market price buy <strong>HO-8 (Modified)</strong>; and landlords buy <strong>DP-1 / DP-3 Dwelling Fire</strong> policies.'
        ],
        bullets: [
          '<strong>Burden of Proof Matters in Claims:</strong> Under <em>Open Perils</em>, the policyholder simply shows accidental physical damage happened, and the <strong>insurer bears legal burden of proving an Exclusion</strong>. Under <em>Named Perils</em>, the <strong>homeowner</strong> must prove one of the 16 listed perils caused the loss.'
        ]
      },
      {
        heading: 'Chapter 2: Section I Coverages A–D &amp; Section II Coverages E–F',
        paragraphs: [
          'Every ISO Homeowners policy splits cleanly into <strong>Section I (First-Party Property: Coverages A, B, C, D)</strong> and <strong>Section II (Third-Party Casualty: Coverages E, F)</strong>. Coverage A (Dwelling) equals full construction rebuild cost of the home itself—<em>never including land value</em> or mortgage balance! From Coverage A, ISO automatically computes default limits for Coverages B, C, and D:',
          '<strong>Coverage B (Other Structures) = 10% of Cov A</strong> (detached garages, fences, backyard sheds, pools, retaining walls). <strong>Coverage C (Personal Property) = 50%–70% of Cov A</strong> (clothes, furniture, appliances anywhere in the world—capped at 10% when permanently kept at a secondary residence). <strong>Coverage D (Loss of Use / Additional Living Expense) = 20%–30% of Cov A</strong> (hotel rooms, short-term lease, extra restaurant meals, pet boarding while contractors rebuild after a covered fire). In Section II, <strong>Coverage E (Personal Liability)</strong> defends and pays negligence lawsuits worldwide ($100k–$500k), while <strong>Coverage F (Medical Payments to Others)</strong> pays small immediate visitor hospital bills ($1,000–$5,000) without needing to prove fault or go to court.'
        ],
        bullets: [
          '<strong>Special Sublimits Inside Coverage C (Big Exam Favorite):</strong> Even with $200,000 Coverage C, standard HO-3 caps theft/specific items tightly: <strong>$200</strong> Cash/Coins, <strong>$1,500</strong> Theft of Jewelry/Watches/Furs, <strong>$2,500</strong> Theft of Firearms, <strong>$2,500</strong> Silverware, and <strong>$2,500</strong> Business Property at home ($1,500 off-premises). High-value rings or cameras need a <em>Scheduled Personal Property Endorsement (Inland Marine floater)</em>!'
        ]
      },
      {
        heading: 'Chapter 3: Valuation Math &mdash; The 80% Replacement Cost Rule vs. Two-Check ACV Payout',
        paragraphs: [
          'Under ISO HO-3/HO-5, the Dwelling (Cov A) receives <strong>Replacement Cost Value (RCV)</strong> ONLY if you carried at least <strong>80% of the home\'s full Replacement Cost</strong> at the time of loss! Insure a $500,000-rebuild-cost home for only $300,000 (60%, below the $400,000 80% threshold) to save premium, and the policy imposes a stiff underinsurance penalty—paying the <em>greater</em> of Actual Cash Value OR a proportional fraction <code>(Limit Carried &divide; 80% Required Limit) &times; Loss</code> minus deductible.',
          'Even when properly insured at 100% Replacement Cost, adjusters almost always pay claims in two steps ("Recoverable Depreciation Holdback"): <strong>Check #1</strong> pays Actual Cash Value (Replacement Cost minus physical depreciation) upfront so repairs begin; <strong>Check #2</strong> releases the remaining withheld depreciation once invoices prove repairs were actually completed—preventing Moral Hazard windfalls.'
        ]
      }
    ],
    tables: [
      {
        title: '1. ISO Homeowners Forms Comparison (Exam Essential)',
        intro: 'Know which buyer uses each ISO HO form and whether dwelling vs. contents carry Named or Open Perils.',
        headers: ['ISO Form', 'For Whom?', 'Dwelling Perils', 'Personal Property (Contents)'],
        rows: [
          ['HO-2 (Broad)', 'Budget Homeowners', 'Named Perils (16)', 'Named Perils (16)'],
          ['HO-3 (Special)', 'Standard Single-Family Home', 'Open Perils (All-Risk)', 'Named Perils (16) unless endorsed'],
          ['HO-4 (Contents Broad)', 'Renters / Tenants', 'None (Landlord insures shell)', 'Named Perils + Loss of Use + Liability'],
          ['HO-5 (Comprehensive)', 'Premier Homeowners', 'Open Perils (All-Risk)', 'Open Perils (All-Risk) + RCV default'],
          ['HO-6 (Unit-Owners)', 'Condo / Co-op Owners', '"Walls-In" cabinets/floors', 'Named or Open + Loss Assessment'],
          ['HO-8 (Modified)', 'Historic / Older Architecture', 'Named Perils (10 basic)', 'Functional Replacement Cost / ACV'],
          ['DP-1 / DP-3', 'Landlords / Rental Properties', 'DP-1 Named / DP-3 Open', 'Covers structure + Fair Rental Value']
        ]
      },
      {
        title: '2. Inside Coverages A Through F',
        intro: 'How homeowners limits calculate automatically as percentages of Coverage A.',
        headers: ['Coverage', 'Name', 'Standard Limit Rule &amp; Purpose'],
        rows: [
          ['Coverage A', 'Dwelling', 'Rebuild cost of house &amp; attached garage (excludes land value).'],
          ['Coverage B', 'Other Structures', 'Default 10% of Cov A for detached garages, sheds, fences, pools.'],
          ['Coverage C', 'Personal Property', 'Default 50%–70% of Cov A; strict sublimits on jewelry ($1,500), cash ($200), firearms.'],
          ['Coverage D', 'Loss of Use (ALE)', 'Default 20%–30% of Cov A for hotels, short-term leases &amp; extra food during rebuild.'],
          ['Coverage E', 'Personal Liability', '$100k–$500k defending lawsuits for guest falls, dog bites, off-premises accidents.'],
          ['Coverage F', 'Medical Payments to Others', '$1k–$5k goodwill no-fault medical payout to injured visitors.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Homeowners 80% Rule Math',
        title: 'Penalty When Underinsuring Dwelling Below 80% of Rebuild Cost',
        facts: 'Liam\'s house would cost **$500,000** to rebuild today (80% threshold = **$400,000**). Liam buys only **$300,000** Coverage A with a $1,000 deductible. Kitchen fire causes **$80,000** full Replacement Cost damage (ACV after depreciation = **$55,000**).',
        resolution: 'Because $300,000 &lt; $400,000, Liam fails the 80% rule! Proportional RCV = ($300,000 &divide; $400,000) &times; $80,000 = 0.75 &times; $80,000 = **$60,000**. Comparing $60,000 vs. ACV ($55,000), the policy pays the greater ($60,000) minus $1,000 deductible = **$59,000**—leaving Liam paying **$21,000 out of pocket**!'
      },
      {
        tag: 'Coverage C Special Sublimit',
        title: 'Burglary of Cash &amp; Engagement Ring Under Unendorsed HO-3',
        facts: 'Thieves break into a home carrying an unendorsed HO-3 ($200,000 Cov C, $1,000 deductible) and steal: (a) a $9,000 diamond engagement ring, (b) $1,200 cash from a desk, and (c) $6,000 of electronics/clothing (RCV $6,000, ACV $4,200).',
        resolution: 'Special theft sublimits strictly override overall Coverage C: Ring caps at **$1,500**; Cash caps at **$200**; Electronics/clothes settle at **$4,200 ACV** (because standard HO-3 contents default to ACV without HO-5 or Replacement Cost endorsement!). Total gross = $5,900 minus $1,000 deductible = **$4,900 payout** vs. $16,200 stolen!'
      }
    ],
    wordings: [
      {
        term: 'Open Perils vs. Named Perils (Burden of Proof)',
        tag: 'Contract Advantage',
        wording: 'Open Perils insures against risk of direct physical loss except as excluded; Named Perils insures only perils specifically listed.',
        plain: 'Under Open Perils (HO-3 dwelling / HO-5 everything), the **insurer** must prove an exclusion applies to deny your claim. Under Named Perils, **you** must prove a listed peril caused the loss.'
      },
      {
        term: '80% Home Replacement Cost Rule &amp; Jewelry Sublimit',
        tag: 'Valuation Trap',
        wording: 'We pay full Replacement Cost only if Coverage A at loss equals at least 80% of full replacement cost; special limits cap jewelry theft at $1,500.',
        plain: 'Never insure your home to market price if rebuild cost is higher—stay &ge;80% (ideally 100%) of rebuild cost, and schedule engagement rings separately on an Inland Marine floater!'
      }
    ],
    roles: {
      uw: 'Runs replacement-cost estimators (Marshall &amp; Swift / CoreLogic RCT) using square footage, foundation, roof geometry, and local labor costs—never using land value—and requires Scheduled Personal Property appraisals for expensive jewelry.',
      claims: 'Applies burden-of-proof tests correctly (Open vs. Named Perils), calculates 80% replacement adequacy on partial losses, and administers two-step ACV-then-recoverable-depreciation disbursements.',
      prod: 'Prevents catastrophic coverage surprises by adding Personal Property Replacement Cost (HO 04 90), switching qualified clients from HO-3 to HO-5, and verifying HOA Bylaws ("Bare Walls" vs. "All-In") before quoting HO-6.',
      dev: 'Auto-calculates Coverages B (10%), C (50%–70%), and D (20%–30%) dynamically off Coverage A, displays Coverage C special sublimit warnings inline, and stores RCV vs. ACV depreciation split ledgers.'
    },
    examTraps: [
      '<strong>Market Value Trap:</strong> Never insure a house for its real-estate purchase price (which includes land)—insure Coverage A for <strong>construction rebuild cost</strong>!',
      '<strong>HO-3 Split Trap:</strong> Students forget that <strong>HO-3</strong> is hybrid—<em>Open Perils</em> on Coverages A &amp; B, but <em>Named Perils</em> on Coverage C!',
      '<strong>HO-4 / HO-6 Landlord Trap:</strong> A Condo Master Policy stops at the association\'s bylaws—if the unit owner\'s cabinets/flooring aren\'t covered ("Bare Walls" HOA), only <strong>HO-6 Coverage A</strong> protects them.'
    ],
    checkpoints: [
      {
        q: 'While carrying an unendorsed HO-3 policy, a homeowner accidentally knocks a can of paint onto their living room leather sofa ($3,000), ruining it completely. How does HO-3 respond?',
        options: ['Covered under Coverage A Open Perils', 'Covered because HO-3 covers all perils on contents', 'NOT covered, because HO-3 Coverage C Personal Property covers only 16 Named Perils (and accidental paint spills are not listed)', 'Covered under Coverage F Medical Payments'],
        ans: 2,
        exp: 'Under HO-3, Coverage C (Personal Property) uses Named Perils only; accidental paint spilling requires an HO-5 (or HO 00 15 Special Personal Property endorsement).'
      },
      {
        q: 'A single-family home has a $400,000 Coverage A limit. Assuming standard unendorsed ISO defaults, what are the automatic limits for Coverage B (Other Structures) and Coverage D (Loss of Use)?',
        options: ['$40,000 Cov B and $80,000 Cov D', '$20,000 Cov B and $40,000 Cov D', '$100,000 Cov B and $200,000 Cov D', '$40,000 Cov B and $200,000 Cov D'],
        ans: 0,
        exp: 'ISO defaults set Coverage B at 10% of Cov A ($40,000) and Coverage D (Loss of Use) at 20% of Cov A ($80,000; some carriers offer 20%–30%).'
      },
      {
        q: 'Which homeowners ISO form is specifically written for historic or older dwellings whose full architectural replacement cost far exceeds market value?',
        options: ['HO-2 Broad', 'HO-4 Renters', 'HO-6 Unit-Owners', 'HO-8 Modified Coverage'],
        ans: 3,
        exp: 'HO-8 (Modified Coverage Form) solves the valuation gap on older/historic homes using named perils and Functional Replacement Cost / ACV settlement.'
      }
    ],
    faqs: [
      { q: 'Does Coverage E Personal Liability cover me away from home?', a: 'Yes! Coverage E follows named insureds worldwide for non-auto personal negligence (e.g., accidentally injuring a skier on vacation or your dog biting someone at a park).' },
      { q: 'Does HOA insurance eliminate the need for an HO-6 condo policy?', a: 'No—an HOA Master Policy normally stops at bare exterior walls/studs ("walls-out"), leaving your kitchen, flooring, contents, liability, and HOA master-deductible assessments unprotected without HO-6.' }
    ]
  },

  // 5. AINS 102 MODULE 4
  {
    slug: 'ains-102-personal-umbrella-flood-specialty',
    title: 'AINS 102 Module 4: Umbrella, Flood, Quake & Specialty',
    metaDesc: 'Learn AINS 102 Module 4: Personal Umbrella underlying limits & SIR drop-downs, NFIP vs Private Flood, Water Backup, Earthquake, Boats & RVs.',
    h1: 'AINS 102 Module 4: Umbrella, Flood, Quake &amp; Specialty Lines',
    eyebrow: 'AINS 102 • Module 4 of 5 • Excess & Catastrophe',
    heroLead: 'Even an HO-5 and 250/500 Auto policy leave dangerous gaps against catastrophic lawsuits, rising floodwaters, earthquakes, and recreational vehicles. Learn how Personal Umbrella and standalone specialty policies close them.',
    primaryToolHref: '/ains-102-personal-underwriting-claims',
    primaryToolLabel: 'Next: Module 5 (UW & Claims)',
    heroImg: 'pc-3d-property.jpg',
    diagramImg: 'ains-diagram-102-umbrella.svg',
    sceneIcon: '🌊',
    sceneTag: 'Module 4 • Excess/CAT',
    sceneTitle: 'Closing Household Gaps',
    scenePoints: [
      '<strong>Personal Umbrella:</strong> $1M–$5M excess over Auto, Home &amp; Boat',
      '<strong>SIR Drop-Down:</strong> Self-Insured Retention applies to new exposures',
      '<strong>Flood &amp; Backup:</strong> NFIP ($250k max) vs. Water Backup endorsement',
      '<strong>Recreation:</strong> Separate Watercraft, Motorcycle &amp; RV policies'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Module 4', slug: 'ains-102-personal-umbrella-flood-specialty' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'Chapter 1: How a Personal Umbrella Policy Works &mdash; Underlying Corridors &amp; SIR Drop-Down',
        paragraphs: [
          'Suppose a family carries $300,000 Coverage E on their HO-3 and 250/500/100 on their Auto policy—and a teenage household member causes a multi-vehicle highway crash resulting in a $1,400,000 jury verdict. Once the Auto policy pays its $500,000 per-accident limit, $900,000 of personal savings, home equity, and future wage garnishment remain exposed. A <strong>Personal Umbrella Policy</strong> sits cleanly atop Auto, Homeowners, Watercraft, and Rental policies in affordable $1,000,000 increments ($1M to $5M+ excess) PLUS adds excess defense.',
          'Every AINS 102 exam tests two Umbrella mechanics carefully: <strong>Required Underlying Limits ("Corridor Gap")</strong> and the <strong>Self-Insured Retention (SIR) "Drop-Down."</strong> First, an Umbrella carrier requires you to maintain minimum base coverage (typically 250/500/100 Auto and $300,000 Homeowners Cov E). If you drop your Auto policy down to 100/300 without notifying the Umbrella insurer, the Umbrella STILL refuses to attach below $250k/$500k—forcing YOU to pay the $150k/person gap corridor out of pocket! Second, an Umbrella covers broader exposures excluded by a base HO-3 (such as worldwide libel, slander, false arrest, or rental car liability abroad). When it "drops down" to cover an exposure where no primary underlying coverage exists, the policyholder pays a modest <strong>SIR</strong> (like a $1,000 or $10,000 deductible) before the Umbrella pays up to $1M+.'
        ]
      },
      {
        heading: 'Chapter 2: Flood vs. Water Backup vs. Earthquake &amp; Recreational Toys',
        paragraphs: [
          'No single misunderstanding drives more angry residential claim denials than water and earth movement exclusions. Standard HO-3/HO-5 forms cover sudden <em>indoor</em> burst plumbing pipes, yet they strictly <strong>EXCLUDE outdoor Flood</strong> (defined by NFIP as general and temporary partial/complete inundation of two or more acres of normally dry land or two+ properties from overflowing rivers, storm surge, or heavy runoff), <strong>Sewer/Sump Pump Backup</strong>, and <strong>Earthquake/Landslide</strong>.',
          'To fix these cleanly: (1) <strong>Flood</strong> requires a standalone <strong>NFIP (National Flood Insurance Program)</strong> policy—capped at $250,000 Building and $100,000 Contents with a mandatory <strong>30-day waiting period</strong> unless purchased at a mortgage loan closing—or an expanding <strong>Private Flood</strong> policy offering higher limits ($500k–$2M+) and Loss of Use; (2) <strong>Sewer/Sump Backup</strong> requires an affordable endorsement right on the HO-3; and (3) <strong>Earthquake</strong> requires a standalone Earthquake policy (or California CEA policy) featuring high percentage deductibles (10%–20% of Coverage A). Likewise, watercraft >26 feet or >25–50 HP, ATVs, snowmobiles, and RVs require standalone recreational policies scheduled onto the Umbrella.'
        ],
        bullets: [
          '<strong>NFIP Basement Trap:</strong> Under federal NFIP flood rules, basement walls, furnaces, and electrical panels are covered under Building, yet finished basement drywall, carpeting, couches, and electronics face severe NFIP basement exclusions!'
        ]
      }
    ],
    tables: [
      {
        title: 'Universal Property Exclusions &amp; Standalone Solutions',
        intro: 'Memorize which water/earth/toy risks require separate riders or standalone policies.',
        headers: ['Risk / Exposure', 'Covered on Standard HO-3?', 'Correct Solution'],
        rows: [
          ['Outdoor Surface Flood / Storm Surge', 'NEVER', 'NFIP Federal Flood ($250k building / $100k contents cap) or Private Flood (higher limits).'],
          ['Sewer / Sump Pump Backup', 'No (Excluded)', 'Water Backup &amp; Sump Discharge endorsement ($10k–$50k) on HO policy.'],
          ['Earthquake / Landslide', 'No (Earth Movement Exclusion)', 'Standalone Earthquake policy (e.g., California CEA, usually 10%–20% deductible).'],
          ['Boats &gt;26 ft or &gt;25–50 HP', 'No (Sublimit ~$1k / Limited HP)', 'Dedicated Boat / Yacht Hull &amp; P&amp;I Watercraft policy + schedule onto Umbrella.'],
          ['Catastrophic Lawsuits (&gt;$500k)', 'Capped by Cov E / Auto Limit', 'Personal Umbrella ($1M–$5M+) layered over required underlying Auto &amp; Home limits.']
        ]
      }
    ],
    workedExamples: [
      {
        tag: 'Umbrella Gap Corridor vs. Drop-Down',
        title: 'Dropping Underlying Auto Limits & Facing a Libel Suit',
        facts: 'Case A: Noah\'s $1M Umbrella requires 250/500 Auto BI underlying. Trying to save money, Noah switches his Auto carrier to 100/300 without updating the Umbrella, then causes an $800,000 injury to ONE driver. Case B: Noah gets sued for $200,000 for online defamation (excluded by base HO-3) with a $5,000 Umbrella SIR.',
        resolution: 'In **Case A**: New Auto carrier pays **$100,000**. Umbrella attaches only at $250,000, paying **$550,000** ($800k &minus; $250k). **Noah personally owes the $150,000 gap corridor** ($250k &minus; $100k)! In **Case B**: Umbrella "drops down" over excluded base libel; Noah pays the **$5,000 SIR**, and Umbrella pays **$195,000**.'
      },
      {
        tag: 'Earthquake Percentage Deductible',
        title: 'Calculating a 15% Earthquake Deductible Payout',
        facts: 'An earthquake damages a home insured for $600,000 Coverage A under an Earthquake policy carrying a 15% deductible, causing $140,000 in foundation and chimney damage.',
        resolution: 'Percentage deductibles apply to the **Coverage A limit ($600,000)**—NOT the damage amount! Deductible = 15% &times; $600,000 = **$90,000**. Payout = $140,000 &minus; $90,000 = **$50,000**.'
      }
    ],
    wordings: [
      {
        term: 'Underlying Limit Corridor vs. Self-Insured Retention (SIR)',
        tag: 'Umbrella Trigger',
        wording: 'We pay only excess over the greater of Required Underlying Limits or actual underlying insurance; SIR applies to coverage not provided by underlying policies.',
        plain: 'Two rules to ace AINS 102: (1) If your Umbrella requires 250/500 Auto and you drop Auto to 100/300, YOU pay the $150k gap corridor; (2) If Umbrella drops down to defend worldwide libel excluded by HO-3, you pay the $10k SIR first.'
      }
    ],
    roles: {
      uw: 'Verifies continuous underlying limit compliance across all family autos, teen drivers, pools, watercraft, trampolines, and rental units before quoting Personal Umbrella or Private Flood.',
      claims: 'Coordinates primary Auto/Home exhaustion before tendering excess defense to Umbrella excess adjusters, separates wind-driven rain from storm-surge flood causation, and verifies NFIP basement/30-day waiting periods.',
      prod: 'Prevents dangerous gap corridors by matching Auto/Home liability limits strictly to Umbrella underlying schedules, adds Water Backup riders by default, and warns coastal buyers about NFIP 30-day waiting delays.',
      dev: 'Enforces real-time cross-policy validation rules (`autoBI >= umbrella.reqAutoBI && homeLiab >= umbrella.reqHomeLiab`) and integrates FEMA flood-zone APIs plus NFIP waiting-period business rules.'
    },
    examTraps: [
      '<strong>NFIP 30-Day Wait Trap:</strong> You generally cannot wait until a hurricane enters the Gulf to buy NFIP Flood—unless linked to a mortgage closing/modification, NFIP imposes a <strong>30-day waiting period</strong>.',
      '<strong>Earthquake Deductible Trap:</strong> A "10% Earthquake Deductible" means 10% of the <strong>Coverage A dwelling limit</strong> ($400k limit = $40k deductible!), NOT 10% of the repair bill.',
      '<strong>Water Backup vs. Flood Trap:</strong> Sump pump or municipal sewer backing up inside a house is <strong>NOT Flood</strong>—and NFIP won\'t pay for it; it requires a Homeowners <strong>Water Backup endorsement</strong>.'
    ],
    checkpoints: [
      {
        q: 'Chris owns a $1,000,000 Personal Umbrella requiring 250/500 Auto BI underlying. Chris lowers Auto BI to 50/100 to save money, then injures ONE pedestrian for $400,000. How much must Chris pay out-of-pocket for the gap corridor?',
        options: ['$0—Umbrella covers everything above $50,000', '$50,000', '$200,000 (the gap between $50k actual Auto BI and $250k required underlying)', '$400,000'],
        ans: 2,
        exp: 'The Umbrella attaches only at its $250,000 per-person requirement. Actual Auto pays $50k, Umbrella pays $150k ($400k - $250k), leaving Chris personally responsible for the $200k gap.'
      },
      {
        q: 'What is the maximum Building coverage available on a standard residential NFIP Federal Flood policy for a single-family home?',
        options: ['$100,000', '$250,000', '$500,000', 'Unlimited Replacement Cost'],
        ans: 1,
        exp: 'NFIP statutory residential caps are $250,000 for the Building and $100,000 for Personal Contents.'
      },
      {
        q: 'When does a Personal Umbrella policy require the insured to pay a Self-Insured Retention (SIR)?',
        options: ['On every underlying auto collision', 'When the Umbrella drops down to cover a newly included liability claim (like worldwide libel) NOT covered by any underlying policy', 'Whenever underlying limits are raised too high', 'Only for flood damage'],
        ans: 1,
        exp: 'An SIR acts like a deductible only when the Umbrella drops down to insure an exposure excluded by primary Auto/Home policies.'
      }
    ],
    faqs: [
      { q: 'Does NFIP Flood Insurance start immediately upon payment?', a: 'No! Standard NFIP Flood policies normally carry a mandatory 30-day waiting period (unless tied to a real-estate mortgage closing) to prevent Adverse Selection right before a hurricane hits.' },
      { q: 'What is the difference between Flood and Water Backup?', a: 'Flood comes from outdoor surface water/overflowing rivers/heavy rain pooling across two+ acres or two properties; Water Backup occurs when drains, sewers, or sump pumps back up inside your plumbing.' }
    ]
  },

  // 6. AINS 102 MODULE 5
  {
    slug: 'ains-102-personal-underwriting-claims',
    title: 'AINS 102 Module 5: Personal UW, Telematics & Claims',
    metaDesc: 'Study AINS 102 Module 5: CLUE loss reports, ISO PPC 1-10 fire hydrant class, CAT Wind/Wildfire deductibles, ACV roof schedules & UBI telematics.',
    h1: 'AINS 102 Module 5: Personal Underwriting, Telematics &amp; Claims',
    eyebrow: 'AINS 102 • Module 5 of 5 • Operations & Location',
    heroLead: 'Why do identical houses and identical drivers pay wildly different premiums across cities? Learn how personal underwriters combine CLUE reports, ISO PPC 1–10 fire classes, aerial roof telemetry, and auto UBI telematics.',
    primaryToolHref: '/ains-102-practice-quiz',
    primaryToolLabel: 'Take AINS 102 Quiz',
    heroImg: 'pc-3d-property.jpg',
    diagramImg: 'ains-diagram-102-uw-claims.svg',
    sceneIcon: '🛰️',
    sceneTag: 'Module 5 • UW & Tech',
    sceneTitle: 'Personal Underwriting Tools',
    scenePoints: [
      '<strong>CLUE &amp; MVR:</strong> 5–7 yr property claim history + driving violations',
      '<strong>ISO PPC 1–10:</strong> Distance to municipal fire station &amp; hydrant',
      '<strong>CAT &amp; Roofs:</strong> 2%–5% Wind deductibles &amp; ACV roof schedules',
      '<strong>Telematics (UBI):</strong> Real-time speed, braking, mileage &amp; phone use'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Module 5', slug: 'ains-102-personal-underwriting-claims' }
    ],
    switcherLinks: switcher102,
    deepSections: [
      {
        heading: 'Chapter 1: Automated Data Enrichment &mdash; CLUE, MVRs, ISO PPC 1–10 &amp; Aerial Roof Telemetry',
        paragraphs: [
          'Personal Lines underwriters process thousands of consumer quotes per hour, relying on automated data enrichment APIs instead of slow paper questionnaires. On Auto quotes, carriers pull the applicant\'s <strong>Motor Vehicle Report (MVR)</strong> from state DMVs plus historical claims from the <strong>Comprehensive Loss Underwriting Exchange (CLUE)</strong>—which tracks 5 to 7 years of prior auto and property claims (Notice: Homeowners CLUE attaches to BOTH the <em>person</em> AND the <em>house street address</em>, meaning an old water leak claimed by the seller can surcharge the buyer!).',
          'On Property quotes, geospatial engines score two vital physical factors: (1) <strong>ISO Public Protection Class (PPC 1–10)</strong> measuring local municipal firefighting readiness (hydrant distance &le;1,000 ft, fire department staffing, water supply pressure—PPC 1–3 gets steep urban discounts, while PPC 9–10 rural areas lack hydrants and pay much higher fire rates), and (2) <strong>Aerial / LiDAR Roof &amp; Wildfire Imagery</strong> identifying missing shingles, overhanging trees, trampolines, unfenced pools, and defensible-space brush scores.'
        ]
      },
      {
        heading: 'Chapter 2: Modern CAT Risk Management &mdash; Percentage Wind Deductibles, ACV Roof Schedules &amp; FAIR Plans',
        paragraphs: [
          'Severe convective hailstorms in the Midwest/Texas, coastal hurricanes, and Western wildfires have transformed residential underwriting. First, standard $1,000 flat deductibles increasingly get replaced in hail and coastal states with <strong>2% to 5% Percentage Wind/Hail Deductibles</strong> tied to Coverage A. Second, because old asphalt roofs suffer frequent hail claims, insurers attach <strong>Roof Surfacing Payment Schedules (ACV Roof Endorsements)</strong> once a roof hits 10–15+ years old—paying depreciated ACV (for instance, 40% of replacement cost on a 15-year-old roof) rather than full RCV.',
          'Where private carriers withdraw completely due to severe wildfire or hurricane losses, buyers turn to state-mandated <strong>Residual Markets / FAIR Plans</strong> (such as California FAIR Plan or Florida Citizens). A bare FAIR Plan normally covers ONLY basic perils (Fire, Lightning, Vandalism) with tight caps—requiring the homeowner to buy a separate <strong>Difference in Conditions (DIC)</strong> wrap policy covering Theft, Water, and Coverage E Personal Liability.'
        ],
        bullets: [
          '<strong>Florida 4-Point Inspection:</strong> On coastal or older homes (&ge;25–30 years old), insurers frequently mandate a licensed 4-Point Inspection checking Roof, Electrical Panel (no Zinsco/Federal Pacific fire hazards), Plumbing (no polybutylene burst pipes), and HVAC.'
        ]
      },
      {
        heading: 'Chapter 3: Usage-Based Insurance (UBI) Telematics &amp; Two-Step Claims Workflows',
        paragraphs: [
          'Telematics has revolutionized auto rating by moving from blunt ZIP-code proxies to individual driving reality. Whether collected through smartphone apps, OBD-II dongles, or connected OEM vehicle telemetry, UBI programs score <strong>annual mileage, time of day (midnight–4 AM crash spikes), hard braking, rapid acceleration, and handheld phone distraction</strong>. Low-mileage work-from-home commuters routinely save 25%–40%.',
          'In Personal Claims, efficiency and policyholder fairness govern execution: automated FNOL photo estimating handles minor bumper scrapes in hours, drone roof inspections accelerate CAT hail claims safely without climbing steep roofs, Appraisal Clauses settle contractor repair deadlocks out of court via neutral Umpires, and two-check RCV holdback disburses ACV immediately upon approval and recoverable depreciation once repairs finish.'
        ]
      }
    ],
    ratingFactors: {
      title: 'Location &amp; Underwriting Drivers in Personal Lines',
      intro: 'Every modern Personal Lines rating engine evaluates these external data feeds automatically.',
      factors: [
        { name: 'ISO Public Protection Class (PPC 1–10)', impact: 'High', detail: 'Scores municipal fire response from PPC 1 (hydrants &le;1,000 ft, staffed station) to PPC 10 (no recognized suppression).', locationNote: 'PPC 9–10 rural homes face 35%–70% higher fire base rates.' },
        { name: 'CAT Wind, Hail &amp; Wildfire Exposure', impact: 'High', detail: 'Aerial/LiDAR wildfire brush scores and coastal wind zones shift carriers toward 2%–5% Named Storm deductibles or FAIR Plans.', locationNote: 'CA FAIR Plan wraps bare fire while a DIC policy adds theft &amp; liability.' },
        { name: 'Roof Age &amp; ACV Depreciation Schedules', impact: 'High', detail: 'Asphalt roofs &gt;15 years frequently trigger ACV schedules or non-renewal unless upgraded to Class 4 impact-resistant shingles.', locationNote: 'Florida 4-Point Inspections check roof, electrical, plumbing &amp; HVAC.' },
        { name: 'Auto Telematics / Usage-Based (UBI)', impact: 'Med', detail: 'Smartphone apps &amp; OEM connected cars track hard braking, midnight driving, phone distraction &amp; exact miles.', locationNote: 'Pay-per-mile rewards urban low-mileage drivers up to 30%–40%.' }
      ]
    },
    workedExamples: [
      {
        tag: 'Percentage Hail Deductible & ACV Roof',
        title: 'How a 2% Hail Deductible + ACV Roof Schedule Hits Out-of-Pocket Cost',
        facts: 'A Texas home insured for **$450,000 Coverage A** has an 18-year-old asphalt roof endorsed with a **2% Wind/Hail Deductible** and an **ACV Roof Schedule** (paying 40% of new cost at age 18). Hail destroys the roof ($25,000 full replacement estimate).',
        resolution: '1) ACV Roof limit = 40% &times; $25,000 = **$10,000**. 2) Wind/Hail Deductible = 2% &times; $450,000 Cov A = **$9,000**. 3) Carrier payout = $10,000 &minus; $9,000 = **$1,000** net check—illustrating why buyers must scrutinize percentage deductibles and roof age clauses before binding!'
      },
      {
        tag: 'Two-Check RCV Claim',
        title: 'Standard Two-Step Kitchen Fire Payout',
        facts: 'Kitchen cabinets ($18,000 new Replacement Cost; 30% physical depreciation = $12,600 ACV) burn on an unendorsed HO-3 with a $1,000 deductible and full Coverage A adequacy.',
        resolution: 'Step 1: Adjuster sends Check #1 for ACV minus deductible: $12,600 &minus; $1,000 = **$11,600** right away. Step 2: Homeowner finishes contractor installation ($18,000 invoice) and submits receipts; insurer issues Check #2 for withheld recoverable depreciation = **$5,400** ($17,000 total payout).'
      }
    ],
    wordings: [
      {
        term: 'CLUE Report vs. Appraisal Clause',
        tag: 'Data & Dispute Tools',
        wording: 'Comprehensive Loss Underwriting Exchange tracks prior claims; Appraisal resolves dollar valuation disagreements via neutral Umpire.',
        plain: 'Even zero-payout inquiries logged on CLUE can impact rates for 5–7 years, while the contractual Appraisal Clause settles repair-price disputes cleanly out of court.'
      }
    ],
    roles: {
      uw: 'Combines automated third-party enrichment (CLUE, MVR, LiDAR roof condition, PPC 1–10 geocoding, and 4-Point inspection reports) to bind preferred risks instantly while assigning ACV roof schedules or percentage CAT deductibles where hazard dictates.',
      claims: 'Deploys drone imagery and automated photo estimating on hail/auto CAT surges, issues accurate ACV-vs-RCV holdback explanations, and guides disputed estimates cleanly through contractual Appraisal.',
      prod: 'Helps homebuyers run CLUE loss checks during escrow contingencies, pairs bare FAIR Plans with full DIC wraps in CAT zones, and counsels safe/low-mileage drivers into UBI telematics discounts.',
      dev: 'Integrates LexisNexis CLUE/MVR APIs, Verisk ISO PPC geospatial polygons, CoreLogic wildfire/roof imagery vendors, and telematics smartphone SDK score ingestion pipelines.'
    },
    examTraps: [
      '<strong>ISO PPC Scale Direction Trap:</strong> On PPC 1–10, <strong>1 is BEST</strong> (urban fire hydrants and paid stations, lowest fire premium) and <strong>10 is WORST</strong> (no recognized fire protection)!',
      '<strong>Percentage Deductible Base Trap:</strong> Wind/Hail 2%–5% deductibles multiply against the <strong>Coverage A limit</strong>, NOT the repair invoice amount.',
      '<strong>FAIR Plan Gap Trap:</strong> A state FAIR Plan is usually a bare-bones named-perils fire policy—without a companion <strong>DIC (Difference in Conditions)</strong> policy, the homeowner has zero Personal Liability or Theft coverage.'
    ],
    checkpoints: [
      {
        q: 'How does the ISO Public Protection Class (PPC) 1–10 scale grade municipal fire protection?',
        options: ['PPC 10 represents the best urban hydrant access and lowest fire rates', 'PPC 1 represents superior fire department/hydrant protection and lowest fire rates; PPC 10 means no recognized fire suppression', 'PPC applies only to auto theft territory', 'PPC measures distance to coastal flood zones'],
        ans: 1,
        exp: 'On the ISO PPC scale, 1 is the highest municipal fire protection rating (lowest fire rate) and 10 indicates unprotected rural risk.'
      },
      {
        q: 'A homeowner in a high-wildfire ZIP can only purchase a basic state FAIR Plan covering Fire, Lightning, and Vandalism. What companion policy restores Theft, Water Damage, and Personal Liability?',
        options: ['SR-22 Filing', 'Difference in Conditions (DIC) Policy', 'Personal Injury Protection (PIP)', 'Gap Endorsement'],
        ans: 1,
        exp: 'A Difference in Conditions (DIC) wrap pairs with a bare FAIR Plan to provide broader perils (theft/water) and Coverage E Personal Liability.'
      },
      {
        q: 'Why can contacting your homeowners insurer just to ask "Would my policy cover a minor water stain?" sometimes hurt your future premiums even if you withdraw the request?',
        options: ['It triggers mandatory state Appraisal', 'Inquiries opened as $0-paid incident files can appear on your 5–7 year CLUE property history report', 'It voids Coverage A Replacement Cost', 'It increases your ISO PPC class'],
        ans: 1,
        exp: 'Insurance inquiries entered into carrier claim systems often flow into CLUE reports for 5–7 years as zero-payout loss records.'
      }
    ],
    faqs: [
      { q: 'Can prior owner water claims on a house affect my new Home quote?', a: 'Yes! CLUE tracks losses tied to the property street address—so multiple recent water leaks can raise premiums or require plumbing proof from the seller.' },
      { q: 'Does every telematics program raise rates for bad driving, or only discount?', a: 'Varies by carrier and state: many UBI programs guarantee only discounts (up to 30%), while several modern programs can apply a surcharge (~10%–20%) at renewal for severe night speeding or hard braking.' }
    ]
  },

  // 7. AINS 102 PRACTICE QUIZ
  {
    slug: 'ains-102-practice-quiz',
    title: 'AINS 102 Practice Exam: 15 Free Questions & Answers',
    metaDesc: 'Practice AINS 102 with 15 free Personal Lines exam questions covering PAP split limits, PIP, Collision/OTC, HO-3 vs HO-5, Umbrella, Flood & PPC.',
    h1: 'AINS 102 Practice Exam: 15 Free Personal Lines Questions',
    eyebrow: 'AINS 102 • Interactive Self-Assessment',
    heroLead: 'Test your Personal Insurance mastery across PAP Parts A–D, Homeowners ISO forms HO-2 to HO-8, Personal Umbrella corridors, NFIP Flood, and PPC/CLUE underwriting.',
    primaryToolHref: '/ains-103',
    primaryToolLabel: 'Proceed to AINS 103',
    heroImg: 'pc-3d-motor.jpg',
    diagramImg: 'ains-diagram-102-hub.svg',
    sceneIcon: '📝',
    sceneTag: '15 Exam Qs',
    sceneTitle: 'AINS 102 Self-Test',
    scenePoints: [
      '<strong>Instant Grading:</strong> Full plain-English rationale per question',
      '<strong>High-Yield Topics:</strong> Deer vs. guardrail, HO-3 vs. HO-5, Jewelry sublimits',
      '<strong>Target Score:</strong> Aim for 13/15 (87%+) before testing',
      '<strong>100% Free:</strong> Built for Personal Lines PAs, UW &amp; Devs'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'AINS Portal', slug: 'insurance-terms' },
      { label: 'AINS 102', slug: 'ains-102' },
      { label: 'Practice Quiz', slug: 'ains-102-practice-quiz' }
    ],
    switcherLinks: switcher102,
    quizKey: 'ains-102',
    faqs: [
      { q: 'Are HO-3, HO-4, HO-5, and HO-6 differences heavily tested on AINS 102?', a: 'Yes! Knowing which form insures structure vs. contents on Open vs. Named Perils is one of the highest-yield AINS 102 topics.' },
      { q: 'What comes after AINS 102?', a: 'Continue to AINS 103 (Exploring Commercial Insurance) and Ethics 311 to complete your full P&C foundation.' }
    ]
  }
];
