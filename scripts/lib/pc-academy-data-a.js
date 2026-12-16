/**
 * Curriculum Data Part A: Motor (3 pages) + Property (3 pages)
 */

const motorSwitcher = [
  { slug: 'pc-motor-insurance', label: 'Motor Overview' },
  { slug: 'pc-motor-personal-auto', label: 'Personal Auto (PAP)' },
  { slug: 'pc-motor-commercial-auto', label: 'Commercial Auto (BAP)' }
];

const propertySwitcher = [
  { slug: 'pc-property-insurance', label: 'Property Overview' },
  { slug: 'pc-property-personal', label: 'Personal Property (Home/Renters)' },
  { slug: 'pc-property-commercial', label: 'Commercial Property (BPP/BOP)' }
];

module.exports = [
  // =========================================================================
  // 1. MOTOR OVERVIEW
  // =========================================================================
  {
    slug: 'pc-motor-insurance',
    title: 'Motor Insurance Guide: Personal vs. Commercial Auto (2026)',
    metaDesc: 'Learn Motor Property & Casualty insurance step-by-step: compare Personal Auto (PAP) vs. Commercial Auto (BAP), covered vehicles, coverages, and rating laws.',
    h1: 'Motor Insurance: Personal Lines vs. Commercial Lines',
    eyebrow: 'Branch 1 • Motor / Auto P&C Track',
    heroLead: 'Motor insurance bridges both halves of P&C: third-party liability for injuries or property damage you cause on the road, plus first-party physical damage for your vehicle. Start by choosing Personal Auto (PAP) or Commercial Auto (BAP).',
    primaryToolHref: '/calculator-auto',
    primaryToolLabel: 'Run Auto Rate Calculator',
    sceneIcon: '🚗',
    sceneTag: 'ISO PAP / BAP',
    sceneTitle: 'Motor Architecture (2 Sub-Lines)',
    scenePoints: [
      '<strong>Personal Auto (PP 00 01):</strong> Household sedans, SUVs, motorcycles, RVs',
      '<strong>Commercial Auto (CA 00 01):</strong> Fleets, trucks, delivery &amp; HNOA',
      '<strong>Dual Nature:</strong> Combines Casualty (Part A) + Property (Part D)',
      '<strong>State-Regulated:</strong> Tort vs. No-Fault PIP minimums vary by state'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Motor Insurance', slug: 'pc-motor-insurance' }
    ],
    switcherLinks: motorSwitcher,
    subSection: {
      title: 'Choose Your Motor Line of Business',
      intro: 'Every vehicle policy begins by classifying how the vehicle is owned and used—personal household commuting or commercial business operations.',
      cards: [
        {
          icon: '🚙',
          badge: 'Personal Lines • PP 00 01',
          title: 'Personal Motor (Personal Auto Policy)',
          summary: 'Learn covered vehicles (cars, SUVs, motorcycles, RVs), every coverage (BI/PD, PIP, UM/UIM, Collision, Comprehensive), contract wording, and garaging ZIP pricing factors.',
          slug: 'pc-motor-personal-auto',
          cta: 'Personal Auto Guide'
        },
        {
          icon: '🚛',
          badge: 'Commercial Lines • CA 00 01',
          title: 'Commercial Motor (Business Auto Policy)',
          summary: 'Master Covered Auto Symbols (1–9), commercial trucks &amp; fleets, Hired &amp; Non-Owned Auto (HNOA), federal DOT MCS-90 filings, and radius/GVW underwriting.',
          slug: 'pc-motor-commercial-auto',
          cta: 'Commercial Auto Guide'
        }
      ]
    },
    tables: [
      {
        title: 'Personal Auto (PAP) vs. Commercial Auto (BAP): Key Differences',
        intro: 'Why a household policy cannot insure business vehicles—and how underwriting diverges between the two forms.',
        headers: ['Feature', 'Personal Line (ISO PP 00 01)', 'Commercial Line (ISO CA 00 01)'],
        rows: [
          ['Who Is Insured', 'Named individual, resident spouse, family members, and permissive household drivers.', 'Corporation, LLC, partnership, sole proprietor, and employees acting in scope of employment.'],
          ['Covered Vehicles', 'Private passenger sedans, SUVs, pickups, motorcycles, RVs, utility trailers (non-commercial use).', 'Box trucks, semi-tractors, cargo vans, contractor pickups, company sedans, livery, rented/employee autos via Symbols.'],
          ['Liability Limit Structure', 'Usually Split Limits (e.g., 100/300/100) or optional Combined Single Limit.', 'Primarily Combined Single Limit (CSL, e.g., $1,000,000 per occurrence) to satisfy commercial contracts &amp; DOT minimums.'],
          ['Livery &amp; Delivery Exclusion', 'Strictly excludes public/livery conveyance (Uber/DoorDash without endorsement) and commercial hauling.', 'Specifically rated for hauling, delivery, rideshare fleets, artisan contractors, and interstate trucking.'],
          ['Primary Rating Drivers', 'Garaging ZIP, MVR, age, credit-based score (where legal), annual miles, ISO vehicle symbol.', 'Gross Vehicle Weight (GVW), operating radius (50/200/unlimited mi), cargo class, DOT safety score, fleet loss runs.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Public or Livery Conveyance Exclusion',
        tag: 'Personal vs Commercial Boundary',
        wording: 'We do not provide Liability Coverage for any insured maintaining or using a vehicle while employed in a public or livery conveyance.',
        plain: 'If you haul passengers or commercial goods for a fee using only a standard Personal Auto policy, your insurer can deny the claim. You need a rideshare endorsement or a Commercial Auto policy.'
      },
      {
        term: 'Permissive Use (Omnibus Clause)',
        tag: 'Coverage Trigger',
        wording: 'Insured means you or any family member, and any other person using your covered auto with your express or implied permission.',
        plain: 'In Personal Auto, insurance normally follows the car—if you lend your car to a friend once with permission, your policy is primary.'
      }
    ],
    scenario: {
      title: 'Why Personal vs. Commercial Classification Matters: The Catering Delivery Crash',
      setup: 'A bakery owner uses their personal SUV insured under a Personal Auto Policy (PAP) to deliver wedding cakes 4 days a week. On a Friday afternoon, they rear-end a luxury vehicle causing $85,000 in property damage and $120,000 in injuries.',
      outcome: 'Because regular commercial food delivery violates the PAP business/delivery exclusion, the personal carrier issues a Reservation of Rights and may deny defense. Placing the vehicle on a Commercial Auto (BAP) policy—or adding Hired &amp; Non-Owned Auto (HNOA) for employee vehicles—prevents uncovered business bankruptcy.'
    },
    faqs: [
      {
        q: 'What is the difference between Personal and Commercial Motor insurance?',
        a: 'Personal Motor (PAP, ISO PP 00 01) insures households and private passenger vehicles against personal driving risks. Commercial Motor (BAP, ISO CA 00 01) insures businesses, employees, trucks, and fleets with higher Combined Single Limits and commercial endorsements.'
      },
      {
        q: 'Does Motor Insurance fall under Property or Casualty?',
        a: 'It falls under both. Auto Liability (Part A) is Casualty/Third-Party coverage because it pays others you injure. Collision and Comprehensive (Part D) are Property/First-Party coverages because they repair your own vehicle.'
      }
    ]
  },

  // =========================================================================
  // 2. PERSONAL MOTOR (PAP)
  // =========================================================================
  {
    slug: 'pc-motor-personal-auto',
    title: 'Personal Auto (PAP): Vehicles, Coverages & Rates',
    metaDesc: 'Deep-dive guide to Personal Motor (PAP): covered vehicles, Parts A-D coverages, plain-English policy terms, and location/ZIP rating dependencies.',
    h1: 'Personal Auto Policy (PAP): Vehicles, Coverages &amp; Rating',
    eyebrow: 'Motor Branch • Personal Lines Deep-Dive',
    heroLead: 'The Personal Auto Policy (ISO PP 00 01) is the most widely purchased P&C contract in America. Learn exactly which vehicles qualify, how Parts A–D protect you, and how garaging location and driver metrics determine your premium.',
    primaryToolHref: '/calculator-vehicle-rate',
    primaryToolLabel: 'Estimate Vehicle Rate',
    sceneIcon: '🚙',
    sceneTag: 'ISO PP 00 01',
    sceneTitle: 'Inside the Personal Auto Contract',
    scenePoints: [
      '<strong>Part A:</strong> Bodily Injury &amp; Property Damage Liability',
      '<strong>Part B:</strong> MedPay &amp; No-Fault PIP Benefits',
      '<strong>Part C:</strong> Uninsured / Underinsured Motorist (UM/UIM)',
      '<strong>Part D:</strong> Collision &amp; Comprehensive (OTC) Physical Damage'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Motor', slug: 'pc-motor-insurance' },
      { label: 'Personal Auto (PAP)', slug: 'pc-motor-personal-auto' }
    ],
    switcherLinks: motorSwitcher,
    tables: [
      {
        title: '1. Vehicles Covered (and Excluded) Under Personal Motor Lines',
        intro: 'Understanding which vehicles fit inside a standard Personal Auto Policy versus specialty personal endorsements.',
        headers: ['Vehicle Category', 'Covered Under Standard PAP?', 'Key Policy Rule &amp; Underwriting Note'],
        rows: [
          ['Sedans, Coupes, SUVs &amp; Minivans', 'Yes (Standard)', 'Primary 4-wheel private passenger autos titled to the named insured or spouse and garaged at the policy address.'],
          ['Pickup Trucks &amp; Vans (&le;10,000 lbs GVW)', 'Yes (Non-Business)', 'Covered on PAP only when not used for wholesale/retail delivery, snow plowing, or heavy commercial hauling.'],
          ['Electric Vehicles (EVs) &amp; Hybrids', 'Yes (Higher Physical Damage)', 'Covered, but rated with higher Part D symbols due to lithium battery packs, aluminum unibodies, and ADAS calibration costs.'],
          ['Newly Acquired Vehicles', 'Temporary (14–30 Days)', 'Replacement or newly bought autos receive automatic temporary matching coverage if reported within the policy grace period.'],
          ['Non-Owned &amp; Rental Cars', 'Yes (Excess / Secondary)', 'Standard PAP extends your existing Liability and Part D (if carried) to personal-use rental cars in the US and Canada.'],
          ['Motorcycles, Scooters &amp; ATVs', 'No (Specialty Form)', 'Excluded under standard 4-wheel PAP definitions; requires a dedicated Personal Motorcycle or Recreational Vehicle policy.'],
          ['RVs &amp; Travel Trailers', 'Partial (Liability only)', 'Trailers pulled by your auto usually get Part A liability automatically, but physical damage requires scheduled trailer/RV coverage.'],
          ['Rideshare / Delivery (Uber, DoorDash)', 'No without Endorsement', 'Excluded during active app periods (Period 2/3) unless a Transportation Network Company (TNC) rider is attached.']
        ]
      },
      {
        title: '2. Every Personal Auto Coverage Explained (Parts A–D &amp; Endorsements)',
        intro: 'How a complete Personal Auto declarations page breaks down into liability, injury, and vehicle physical damage.',
        headers: ['Coverage Part', 'Category', 'What It Pays For &amp; Typical Limits'],
        rows: [
          ['Part A: Bodily Injury Liability (BI)', 'Third-Party Casualty', 'Pays medical bills, lost wages, legal defense, and pain/suffering for people you injure in an at-fault crash (e.g., $100k per person / $300k per accident).'],
          ['Part A: Property Damage Liability (PD)', 'Third-Party Casualty', 'Pays to repair/replace vehicles, fences, utility poles, or storefronts you damage (e.g., $100k per accident). Mandatory in nearly all states.'],
          ['Part B: Medical Payments (MedPay)', 'First-Party Medical', 'Pays immediate medical/funeral bills for you and passengers regardless of fault ($1,000–$10,000 typical).'],
          ['Part B: Personal Injury Protection (PIP)', 'First-Party No-Fault', 'Required in 12+ No-Fault states (FL, NY, MI, NJ, etc.). Covers medical care, 60%–85% lost wages, and essential household services regardless of blame.'],
          ['Part C: Uninsured / Underinsured (UM/UIM)', 'First-Party Protection', 'Steps in as the at-fault driver\'s insurer when you are hit by an uninsured motorist, hit-and-run driver, or someone carrying minimum limits too small for your injuries.'],
          ['Part D: Collision Coverage', 'First-Party Property', 'Pays ACV (less deductible, e.g., $500–$1,000) when your car strikes another vehicle, pole, tree, or rolls over—regardless of fault.'],
          ['Part D: Comprehensive (Other Than Collision)', 'First-Party Property', 'Pays ACV (less deductible) for non-crash events: theft, hail, flood, fire, vandalism, falling tree limbs, windshield glass, and animal/deer strikes.'],
          ['Gap / Loan-Lease Payoff', 'Endorsement', 'Covers negative equity between Actual Cash Value payout and remaining auto loan balance after a total loss.'],
          ['Rental Reimbursement &amp; Towing', 'Endorsements', 'Pays daily rental car allowance ($30–$60/day) while your vehicle is in a covered repair shop, plus roadside assistance.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Actual Cash Value (ACV) Settlement',
        tag: 'Part D Valuation',
        wording: 'Our limit of liability for loss will be the lesser of the Actual Cash Value of the stolen or damaged property or the amount necessary to repair or replace with like kind and quality.',
        plain: 'If your car is totaled, the insurer owes what your specific year/make/model/mileage vehicle would sell for minutes before the crash—not what you originally paid or still owe the bank.'
      },
      {
        term: 'Split Limits vs. Combined Single Limit',
        tag: 'Part A Limit Wording',
        wording: 'The limit of liability shown in the Declarations for each person for Bodily Injury Liability is our maximum limit for all damages arising out of bodily injury sustained by any one person.',
        plain: 'In 100/300/100 split limits, no single victim can collect more than $100,000 even if total injuries are under $300,000. A $300,000 CSL pools the full limit flexibly across all victims and property.'
      },
      {
        term: 'Tort vs. No-Fault (Verbal Threshold)',
        tag: 'State Legal System',
        wording: 'No person may recover noneconomic loss unless the injured person has suffered death, permanent disfigurement, or serious impairment of body function.',
        plain: 'In no-fault states like Michigan or Florida, your own PIP pays medical costs first and you cannot sue the other driver for pain and suffering unless injuries cross the state\'s legal threshold.'
      },
      {
        term: 'SR-22 / FR-44 Certificate',
        tag: 'Financial Responsibility',
        wording: 'Evidence of financial responsibility filed with the state Department of Motor Vehicles certifying continuous active minimum liability limits.',
        plain: 'An SR-22 is not a special policy—it is a state compliance filing attached to your auto policy (usually for 3 years) after a DUI, uninsured crash, or license suspension.'
      }
    ],
    ratingFactors: {
      id: 'rating-factors',
      title: '3. Premium Rating Factors &amp; Location Dependencies in Personal Motor',
      intro: 'Actuaries price Personal Auto premiums by multiplying base territory rates by driver, vehicle, and behavioral factors.',
      factors: [
        {
          name: 'Garaging ZIP Code &amp; Territory',
          impact: 'High',
          detail: 'Urban corridors with dense traffic, high vehicle theft, frequent catalytic-converter claims, and costly litigation drive 2x–3x higher base rates than rural ZIPs.',
          locationNote: 'State rules determine Tort vs. No-Fault PIP mandates, uninsured motorist rates (14% national avg), and hail/flood CAT frequency.'
        },
        {
          name: 'Driver Age, Experience &amp; MVR',
          impact: 'High',
          detail: 'Teen drivers (ages 16–24) carry dramatically higher crash frequency. At-fault accidents, DUIs, and speeding tickets typically surcharge premiums for 3–5 years.',
          locationNote: 'California Prop 103 limits lookbacks and mandates 20% Good Driver discounts for 3-year clean MVRs.'
        },
        {
          name: 'Vehicle ISO Symbol, MSRP &amp; ADAS Tech',
          impact: 'High',
          detail: 'Actuaries assign every VIN a symbol based on replacement cost, horsepower, crash-repair parts availability, theft rate, and bumper/radar sensor cost.',
          locationNote: 'EVs and luxury SUVs often cost 25%–45% more for Part D Collision/Comprehensive than comparable gas sedans.'
        },
        {
          name: 'Credit-Based Insurance Score',
          impact: 'Med',
          detail: 'Statistical actuarial models correlate credit management stability with lower claim frequency and severity—resulting in up to 40%+ rate spread in permitted states.',
          locationNote: 'Strictly prohibited by law in California, Hawaii, Massachusetts, and Michigan auto underwriting.'
        },
        {
          name: 'Annual Mileage &amp; Vehicle Use',
          impact: 'Med',
          detail: 'Commuting 18,000 miles/year creates roughly double the road exposure of pleasure use under 5,000 miles/year. Pay-per-mile &amp; telematics reward low mileage.',
          locationNote: 'Urban long-distance commuters in metros like LA, Houston, or Miami pay stacked mileage + congestion penalties.'
        },
        {
          name: 'Limits, Deductibles &amp; Continuous Coverage',
          impact: 'Med',
          detail: 'Raising Collision/Comprehensive deductibles from $250 to $1,000 drops Part D premiums by 15%–30%. Prior insurance lapses trigger steep non-standard surcharges.',
          locationNote: 'Minimum statutory limits vary from 15/30/5 (CA prior/NJ basic) up to 25/50/25 or 50/100/25 across states.'
        }
      ]
    },
    scenario: {
      title: 'How Location + Vehicle + Coverage Interact on a Real Quote',
      setup: 'Compare the same 35-year-old clean driver insuring a 2025 mid-size EV with 100/300/100 Liability and $500 Collision/Comprehensive deductibles in two different locations: suburban Ohio vs. urban Miami, Florida.',
      outcome: 'In Miami, mandatory Florida PIP ($10k No-Fault), high attorney-represented litigation, 20%+ uninsured motorist exposure, and coastal flood/hail perils push annual premiums 2.2x–2.8x higher than suburban Ohio—even with an identical driver record and identical car.'
    },
    faqs: [
      {
        q: 'Why does my garaging ZIP code change my car insurance rate so much?',
        a: 'Carriers group ZIP codes into actuarial rating territories based on local accident frequency, medical billing costs, repair labor rates, hail/hurricane risk, auto theft, and state lawsuit frequency.'
      },
      {
        q: 'Does Personal Auto cover me if I drive a friend\'s car or a rental?',
        a: 'Yes for personal errands or vacations in the US/Canada: when driving someone else\'s car with permission, the owner\'s policy is primary and your PAP acts as excess liability. For rentals, your existing Part A and Part D limits typically transfer.'
      }
    ]
  },

  // =========================================================================
  // 3. COMMERCIAL MOTOR (BAP)
  // =========================================================================
  {
    slug: 'pc-motor-commercial-auto',
    title: 'Commercial Auto (BAP): Symbols, HNOA & DOT Rules',
    metaDesc: 'Master Business Auto Policy (ISO CA 00 01): Covered Auto Symbols 1-9, Hired & Non-Owned Auto (HNOA), federal MCS-90 DOT filings, and GVW rating factors.',
    h1: 'Commercial Auto (BAP): Symbols, Fleets &amp; DOT Compliance',
    eyebrow: 'Motor Branch • Commercial Lines Deep-Dive',
    heroLead: 'When vehicles carry tools, inventory, paying passengers, or commercial freight, businesses must graduate to the Business Auto Policy (ISO CA 00 01). Learn how Covered Auto Symbols define vehicle protection and how DOT laws affect limits.',
    primaryToolHref: '/calculator-business',
    primaryToolLabel: 'Business Insurance Estimator',
    sceneIcon: '🚛',
    sceneTag: 'ISO CA 00 01',
    sceneTitle: 'Business Auto Architecture',
    scenePoints: [
      '<strong>Covered Auto Symbols (1–9):</strong> Define exactly which autos are insured',
      '<strong>HNOA (Symbols 8 &amp; 9):</strong> Covers rentals &amp; employee-owned errand cars',
      '<strong>CSL Limits:</strong> $1,000,000 Combined Single Limit is standard',
      '<strong>Federal Filings:</strong> FMCSA MCS-90 &amp; BMC-91X for interstate trucking'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Motor', slug: 'pc-motor-insurance' },
      { label: 'Commercial Auto (BAP)', slug: 'pc-motor-commercial-auto' }
    ],
    switcherLinks: motorSwitcher,
    tables: [
      {
        title: 'ISO Business Auto Covered Symbols (CA 00 01)',
        intro: 'Instead of listing every situation in prose, commercial auto policies use numeric "Symbols" next to each coverage on the Declarations page.',
        headers: ['Symbol', 'ISO Name', 'What Vehicles Are Covered'],
        rows: [
          ['Symbol 1', 'Any Auto', 'Broadest possible Liability coverage: owned, hired, leased, newly acquired, and employee non-owned autos automatically covered.'],
          ['Symbol 2', 'Owned Autos Only', 'Covers every vehicle the business currently owns plus newly acquired vehicles automatically for the full policy term.'],
          ['Symbol 7', 'Specifically Described Autos', 'Covers ONLY vehicles explicitly listed by VIN on the schedule (plus 30-day automatic coverage on replacements if reported).'],
          ['Symbol 8', 'Hired Autos Only', 'Covers vehicles you lease, hire, rent, or borrow (excluding vehicles owned by employees or partners).'],
          ['Symbol 9', 'Non-Owned Autos Only', 'Covers autos you do NOT own, lease, or borrow used in connection with your business (e.g., an employee driving their own sedan to a client meeting).'],
          ['Symbol 19', 'Mobile Equipment Subject to Motor Law', 'Covers self-propelled equipment (e.g., certain cranes/loaders) if state law requires compulsory motor registration on public roads.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Hired &amp; Non-Owned Auto (HNOA)',
        tag: 'Crucial Liability Gap',
        wording: 'Non-owned autos include any autos you do not own, lease, hire, rent, or borrow that are used in connection with your business, including autos owned by your employees.',
        plain: 'Even if a tech agency or restaurant owns zero company cars, if an employee runs to the bank or client site in their own car and causes a fatal wreck, the plaintiff sues the business. HNOA defends the business.'
      },
      {
        term: 'MCS-90 Federal Endorsement',
        tag: 'FMCSA Trucking Mandate',
        wording: 'The insurer agrees to pay, within the limits of liability, any final judgment recovered against the insured for public liability resulting from negligence in the operation of motor vehicles subject to the Motor Carrier Act.',
        plain: 'MCS-90 is a federal surety guarantee required for interstate motor carriers ($750k–$5M limits). Even if the carrier violates a policy condition, the insurer must pay the injured public and then seek reimbursement from the trucking firm.'
      }
    ],
    ratingFactors: {
      title: 'Commercial Auto Rating Factors &amp; Location Dependencies',
      intro: 'Commercial underwriters rate vehicles by weight, travel radius, cargo hazard, and state garaging jurisdiction.',
      factors: [
        {
          name: 'Gross Vehicle Weight (GVW) Class',
          impact: 'High',
          detail: 'Light (&le;10,000 lbs), Medium (10,001–20,000 lbs), Heavy (20,001–45,000 lbs), and Extra-Heavy Tractors (&gt;45,000 lbs) carry escalating kinetic-energy severity factors.',
          locationNote: 'Heavy trucks entering dense metro bridges/tunnels require higher CSL limits.'
        },
        {
          name: 'Operating Radius &amp; Territory Zone',
          impact: 'High',
          detail: 'Local (0–50 miles), Intermediate (51–200 miles), and Long-Haul (200+ miles / 48-state) exposure tiers scale directly with highway hours and interstate venue risk.',
          locationNote: 'Long-haul routes passing through nuclear-verdict tort states (CA, TX, FL, NY, GA, IL) receive major base-rate multipliers.'
        },
        {
          name: 'Cargo Hazard &amp; Business Class',
          impact: 'High',
          detail: 'Hazmat tankers, auto haulers, and refrigerated food carry far higher severity and spoilage risk than dry-van general freight or local florist vans.',
          locationNote: 'Hazardous materials trigger $1,000,000 to $5,000,000 mandatory FMCSA minimum financial responsibility limits.'
        },
        {
          name: 'Driver CDL Tenure, MVR &amp; Telematics',
          impact: 'Med',
          detail: 'Commercial underwriters review 3-year MVRs, PSP crash histories, dashcam adoption, and Hours-of-Service ELD compliance before binding fleets.',
          locationNote: 'Inexperienced CDL drivers (&lt;2 years) can trigger automatic underwriting exclusions or 50%+ fleet surcharges.'
        }
      ]
    },
    scenario: {
      title: 'Symbol 1 vs. Symbol 7 Trap on a Mid-Year Truck Purchase',
      setup: 'An HVAC contractor buys a new $65,000 cargo van in July and forgets to email their broker until September. A technician totals the van and injures a pedestrian 45 days after purchase.',
      outcome: 'Under Symbol 7 (Specifically Described Autos), automatic coverage expires after 30 days—leaving the contractor uninsured for the crash. Under Symbol 1 (Liability) + Symbol 2 (Owned Physical Damage), newly acquired business autos are automatically covered.'
    },
    faqs: [
      {
        q: 'What liability limit is standard for a Commercial Auto policy?',
        a: 'Most commercial contracts, general contractors, and property landlords require at least a $1,000,000 Combined Single Limit (CSL). Interstate trucks hauling general freight must carry at least $750,000 under FMCSA rules, and hazmat carriers require $1M–$5M.'
      },
      {
        q: 'Does Commercial Auto cover tools inside my work truck?',
        a: 'No. Standard BAP physical damage covers permanently attached vehicle equipment, not loose tools or materials inside the van. Portable contractor tools require an Inland Marine Installation/Contractors Equipment floater.'
      }
    ]
  },

  // =========================================================================
  // 4. PROPERTY OVERVIEW
  // =========================================================================
  {
    slug: 'pc-property-insurance',
    title: 'Property Insurance: Personal vs Commercial Guide',
    metaDesc: 'Understand First-Party Property Insurance: compare Personal Homeowners (HO-3/HO-5) vs. Commercial BPP/BOP, COPE scoring, valuation, and exclusions.',
    h1: 'Property Insurance: Protecting Structures &amp; Contents',
    eyebrow: 'Branch 2 • Property P&C Track',
    heroLead: 'Property insurance is first-party protection: when fire, wind, hail, theft, or water bursts strike a building or its contents, the payout restores your own balance sheet. Choose Personal Property or Commercial Property to master every form and rule.',
    primaryToolHref: '/calculator-home',
    primaryToolLabel: 'Launch Home Calculator',
    sceneIcon: '🏡',
    sceneTag: 'COPE & Valuation',
    sceneTitle: 'Property Underwriting Pillars',
    scenePoints: [
      '<strong>Personal (HO-2/3/4/5/6):</strong> Dwellings, condos, renters &amp; landlords',
      '<strong>Commercial (CP 00 10 / BOP):</strong> Warehouses, stores, stock &amp; equipment',
      '<strong>Valuation Basis:</strong> Replacement Cost (RCV) vs. Actual Cash Value (ACV)',
      '<strong>COPE Framework:</strong> Construction, Occupancy, Protection, Exposure'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Property Insurance', slug: 'pc-property-insurance' }
    ],
    switcherLinks: propertySwitcher,
    subSection: {
      title: 'Choose Your Property Line of Business',
      intro: 'Explore how residential policies protect families and tenants versus how commercial property contracts protect buildings, inventory, and coinsurance compliance.',
      cards: [
        {
          icon: '🏠',
          badge: 'Personal Lines • HO &amp; DP Forms',
          title: 'Personal Property (Home, Condo, Renters)',
          summary: 'Covers HO-2/HO-3/HO-5/HO-4/HO-6/HO-8 forms, Coverages A–F, Named vs. Open Perils, RCV vs. ACV roofs, and ISO PPC fire-hydrant / coastal wind location factors.',
          slug: 'pc-property-personal',
          cta: 'Personal Property Guide'
        },
        {
          icon: '🏭',
          badge: 'Commercial Lines • BPP &amp; BOP',
          title: 'Commercial Property (BPP &amp; Coinsurance)',
          summary: 'Covers CP 00 10 Building &amp; Personal Property, Special Causes of Loss, 80% Coinsurance math, Ordinance or Law, Equipment Breakdown, and ISO Construction Classes 1–6.',
          slug: 'pc-property-commercial',
          cta: 'Commercial Property Guide'
        }
      ]
    },
    tables: [
      {
        title: 'The COPE Framework: How Property Underwriters Score Every Location',
        intro: 'Whether insuring a $400,000 suburban home or a $20M logistics warehouse, every underwriter grades physical location risk using COPE.',
        headers: ['Letter', 'Underwriting Pillar', 'What Underwriters Inspect &amp; Why It Moves Premiums'],
        rows: [
          ['C', 'Construction', 'Combustibility of exterior walls &amp; roof (Wood Frame vs. Joisted Masonry vs. Fire Resistive Steel/Concrete) plus roof age and hail-resistant shingles.'],
          ['O', 'Occupancy', 'Who is inside and what happens there: single-family residence vs. vacant home vs. restaurant kitchen or woodworking shop (sparks/grease/flammable storage).'],
          ['P', 'Protection', 'ISO Public Protection Class (PPC 1–10) measuring municipal fire department quality, distance to nearest fire hydrant (&le;1,000 ft), and central-station sprinklers/alarms.'],
          ['E', 'Exposure', 'External perils from surrounding geography: brush/wildfire interface, adjacent high-hazard buildings, coastal hurricane windpool zones, and FEMA floodplains.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Direct Physical Loss Requirement',
        tag: 'Property Trigger',
        wording: 'We insure against risk of direct physical loss to covered property caused by a covered peril unless specifically excluded.',
        plain: 'For property coverage to respond, tangible physical alteration or damage must occur (fire charring, hail dents, burst pipe water)—not purely financial market drops or wear and tear.'
      },
      {
        term: 'Concurrent Causation &amp; Anti-Concurrent Clause',
        tag: 'Catastrophe Exclusion',
        wording: 'We do not insure for loss caused directly or indirectly by Flood, regardless of any other cause or event contributing concurrently or in any sequence to the loss.',
        plain: 'If a hurricane brings both wind (covered) and storm-surge flooding (excluded) to destroy a house simultaneously, anti-concurrent causation wording can bar recovery for the flooded structure unless you carry separate flood coverage.'
      }
    ],
    scenario: {
      title: 'Why Flood &amp; Earth Movement Are Always Separate',
      setup: 'Heavy spring rains overflow a nearby creek, sending 18 inches of muddy groundwater across a homeowner\'s basement and ground floor. The homeowner files under their HO-3 policy.',
      outcome: 'Standard residential and commercial property forms exclude surface water/flooding to prevent catastrophic correlated insolvency. Only a separate NFIP or Private Flood policy responds—whereas sudden water backup through an interior sump pump or sewer requires a Water Backup endorsement.'
    },
    faqs: [
      {
        q: 'What is the difference between Named Perils and Open Perils?',
        a: 'Named Perils only covers losses specifically listed in the contract (e.g., Fire, Lightning, Wind, Theft), placing the burden of proof on you. Open Perils (All-Risk) covers every sudden, accidental physical loss unless explicitly excluded, placing the burden of proof on the insurer.'
      },
      {
        q: 'Why do property policies use percentage deductibles in coastal or hail states?',
        a: 'To control catastrophe severity, insurers replace flat $1,000 deductibles with 2%–5% Wind/Hail or Named Storm deductibles calculated against Coverage A (Dwelling Limit)—meaning a 2% deductible on a $400,000 home equals $8,000 out of pocket.'
      }
    ]
  },

  // =========================================================================
  // 5. PERSONAL PROPERTY (HO-3 / HO-5 / HO-4 / HO-6)
  // =========================================================================
  {
    slug: 'pc-property-personal',
    title: 'Personal Property: HO-3, HO-5, Coverages & PPC',
    metaDesc: 'Complete guide to Personal Property insurance: compare HO-2, HO-3, HO-4, HO-5, HO-6 forms, Coverages A-F, RCV vs. ACV, and ISO PPC location rating.',
    h1: 'Personal Property: Homeowners, Condo &amp; Renters Forms',
    eyebrow: 'Property Branch • Personal Lines Deep-Dive',
    heroLead: 'Personal property insurance protects homes, condominiums, rental units, and household belongings. Master every ISO Homeowners form (HO-2 through HO-8), Coverages A–F, sublimits, and how location &amp; fire-hydrant class shape your rate.',
    primaryToolHref: '/calculator-home',
    primaryToolLabel: 'Calculate Home Coverage',
    sceneIcon: '🏠',
    sceneTag: 'HO-3 / HO-5 / HO-4',
    sceneTitle: 'Residential Property Architecture',
    scenePoints: [
      '<strong>Coverage A &amp; B:</strong> Dwelling &amp; Detached Structures (10%)',
      '<strong>Coverage C &amp; D:</strong> Personal Belongings &amp; Loss of Use (ALE)',
      '<strong>Coverage E &amp; F:</strong> Personal Liability &amp; Guest Medical',
      '<strong>PPC 1–10 &amp; CAT:</strong> Hydrant proximity + roof age drive pricing'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Property', slug: 'pc-property-insurance' },
      { label: 'Personal Property', slug: 'pc-property-personal' }
    ],
    switcherLinks: propertySwitcher,
    tables: [
      {
        title: '1. Standardized ISO Residential Policy Forms Compared',
        intro: 'Choosing the wrong ISO form creates coverage gaps—such as insuring a condo with an HO-3 or leaving personal contents on Named Perils instead of Open Perils.',
        headers: ['ISO Form', 'Policyholder Type', 'Structure Perils', 'Contents Perils &amp; Typical Valuation'],
        rows: [
          ['HO-2 (Broad Form)', 'Budget Owner-Occupied', 'Named Perils (16 perils)', 'Named Perils; usually ACV unless endorsed to Replacement Cost.'],
          ['HO-3 (Special Form)', 'Standard Single-Family Homeowner', 'Open Perils (All-Risk except exclusions)', 'Named Perils (16 perils); Replacement Cost on dwelling, optional RCV on contents.'],
          ['HO-5 (Comprehensive Form)', 'Premier / High-Value Homeowner', 'Open Perils (All-Risk)', 'Open Perils (All-Risk) + Replacement Cost on contents by default + higher jewelry sublimits.'],
          ['HO-4 (Contents Broad Form)', 'Apartment / Home Tenant (Renters)', 'None (Landlord insures structure)', 'Named Perils for furniture/electronics + Loss of Use + Personal Liability.'],
          ['HO-6 (Unit-Owners Form)', 'Condominium / Co-op Owner', '"Walls-In" Improvements &amp; Cabinets (Open or Named)', 'Named or Open Perils + Loss Assessment coverage for HOA master deductible.'],
          ['HO-8 (Modified Form)', 'Historic / Older Architecture Homes', 'Named Perils (10 basic perils)', 'Functional Replacement Cost / ACV when modern rebuild cost far exceeds market value.'],
          ['DP-1 / DP-3 (Dwelling Fire)', 'Landlords &amp; Non-Owner Rentals', 'DP-1 Named / DP-3 Open Perils', 'Covers rented structure + Fair Rental Value lost during repairs; requires tenant HO-4 for their stuff.']
        ]
      },
      {
        title: '2. Inside Coverages A through F on Every Homeowners Policy',
        intro: 'A standard residential policy splits into four first-party property coverages (A–D) and two third-party casualty coverages (E–F).',
        headers: ['Section', 'Coverage Name', 'Standard Limit Rule &amp; What It Protects'],
        rows: [
          ['Coverage A', 'Dwelling', 'Rebuild cost of the house structure, foundation, roof, HVAC, and attached garage (NOT land market value).'],
          ['Coverage B', 'Other Structures', 'Usually 10% of Coverage A for detached garages, fences, sheds, gazebos, and driveways.'],
          ['Coverage C', 'Personal Property (Contents)', 'Usually 50%–70% of Coverage A for furniture, clothing, appliances, and electronics worldwide—subject to jewelry/cash/firearm sublimits.'],
          ['Coverage D', 'Loss of Use / ALE', 'Usually 20%–30% of Coverage A for hotel stays, short-term rental homes, and extra restaurant meals while your home is uninhabitable.'],
          ['Coverage E', 'Personal Liability', 'Usually $100,000–$500,000 third-party liability if someone slips on your steps, your dog bites a neighbor, or you accidentally start a fire.'],
          ['Coverage F', 'Medical Payments to Others', 'Usually $1,000–$5,000 no-fault goodwill medical payment if a guest is injured on your property.']
        ]
      }
    ],
    wordings: [
      {
        term: 'Personal Property Sublimits &amp; Scheduling',
        tag: 'Coverage C Trap',
        wording: 'Special limits of liability apply to theft of jewelry, watches, furs, precious and semiprecious stones: $1,500 maximum per occurrence.',
        plain: 'Even if your Coverage C limit is $200,000, a standard HO-3 caps stolen engagement rings or watches at $1,500 total unless you schedule them on a Valuable Articles / Inland Marine floater.'
      },
      {
        term: 'Roof Surfacing Payment Schedule (ACV Roof Endorsement)',
        tag: 'Underwriting Trend',
        wording: 'Loss to roof surfacing will be settled on an Actual Cash Value basis using the attached depreciation percentage schedule by age.',
        plain: 'In hail-prone states, many insurers switch roofs over 10–15 years old from full Replacement Cost to depreciated ACV—paying only 30%–50% of a new roof after hail damage.'
      }
    ],
    ratingFactors: {
      id: 'location-factors',
      title: '3. Personal Property Rating &amp; Location Dependencies',
      intro: 'Why two identical $400,000 homes miles apart can differ by $2,500/year in premium.',
      factors: [
        {
          name: 'ISO Public Protection Class (PPC 1–10)',
          impact: 'High',
          detail: 'Grades local fire suppression from PPC 1 (best urban hydrant/career crew) to PPC 10 (no recognized fire station or &gt;5 miles away / &gt;1,000 ft from hydrant).',
          locationNote: 'Rural properties rated PPC 9 or 10 often pay 35%–70% more for base fire coverage.'
        },
        {
          name: 'CAT Peril Zone (Hail, Hurricane, Wildfire)',
          impact: 'High',
          detail: 'Coastal windpools, Midwest hail corridors, and California WUI wildfire canyons trigger high base rates, percentage deductibles, or FAIR Plan fallback.',
          locationNote: 'Coastal TX/FL/LA wind deductibles run 2%–5% of Coverage A; CA FAIR Plan covers fire while a DIC wraps liability.'
        },
        {
          name: 'Roof Age, Material &amp; Impact Rating',
          impact: 'High',
          detail: 'Class 4 impact-resistant shingles or metal roofs earn 15%–30% credits; asphalt roofs over 15 years trigger ACV schedules or non-renewal.',
          locationNote: 'Florida 4-Point Inspections scrutinize roofs, electrical panels, polybutylene pipes, and HVAC over 15 years.'
        },
        {
          name: 'Insurance Score, Claims &amp; Pets/Pools',
          impact: 'Med',
          detail: 'CLUE claim reports track prior water/wind claims for 5–7 years. Unfenced trampolines, diving boards, and certain dog breeds affect Coverage E eligibility.',
          locationNote: 'Always request a CLUE report before buying a home—prior owner water claims can stick to the property risk profile.'
        }
      ]
    },
    scenario: {
      title: 'Market Value vs. Reconstruction Cost Trap',
      setup: 'A buyer purchases a house for $550,000 (where $200,000 is land value and $350,000 is the structure) in a rising lumber/labor market, and insures Coverage A for $280,000 to save premium.',
      outcome: 'Because standard policies penalize underinsurance below 80% of full Replacement Cost ($350,000 × 80% = $280,000 borderline, or full total loss capped at $280,000), a $380,000 rebuild leaves the owner $100,000 short. Always set Coverage A to local contractor rebuild cost per sq ft, ignoring land value.'
    },
    faqs: [
      {
        q: 'Should I insure my home for its Zillow market value or rebuild cost?',
        a: 'Always insure for Reconstruction Cost (Coverage A). Market price includes land value (which does not burn) and fluctuates with mortgage rates, whereas insurance pays contractors, materials, and debris removal to rebuild the structure.'
      },
      {
        q: 'Does Homeowners HO-3 cover burst pipes and water damage?',
        a: 'Sudden and accidental discharge from an interior pipe or appliance is covered, along with tearing out drywall to access the leak. Slow seepage over weeks, sewer backup (without a Water Backup rider), and outdoor floodwater are excluded.'
      }
    ]
  },

  // =========================================================================
  // 6. COMMERCIAL PROPERTY (BPP & BOP)
  // =========================================================================
  {
    slug: 'pc-property-commercial',
    title: 'Commercial Property: BPP, BOP & Coinsurance Rules',
    metaDesc: 'Master Commercial Property insurance: ISO CP 00 10 BPP, Special Form CP 10 30, BOP eligibility, 80% coinsurance formula, and COPE location factors.',
    h1: 'Commercial Property: BPP, BOP &amp; Coinsurance Rules',
    eyebrow: 'Property Branch • Commercial Lines Deep-Dive',
    heroLead: 'Commercial Property (CP 00 10) protects offices, warehouses, retail storefronts, machinery, and business inventory. Unlike residential forms, commercial buyers face strict Coinsure clauses, Agreed Value rules, and Ordinance or Law gaps.',
    primaryToolHref: '/calculator-underinsured',
    primaryToolLabel: 'Audit Property Underinsurance',
    sceneIcon: '🏭',
    sceneTag: 'ISO CP 00 10 / BOP',
    sceneTitle: 'Commercial Property Mechanics',
    scenePoints: [
      '<strong>BPP (CP 00 10):</strong> Building + Business Personal Property + Others\' Property',
      '<strong>Causes of Loss:</strong> Basic (10 10), Broad (10 20), Special (10 30)',
      '<strong>Coinsurance Math:</strong> (Did / Should) &times; Loss - Deductible penalty',
      '<strong>COPE Classes 1–6:</strong> Construction combustibility &amp; sprinkler credits'
    ],
    breadcrumbs: [
      { label: 'Home', slug: '' },
      { label: 'P&C 3D Hub', slug: 'insurance-terms' },
      { label: 'Property', slug: 'pc-property-insurance' },
      { label: 'Commercial Property', slug: 'pc-property-commercial' }
    ],
    switcherLinks: propertySwitcher,
    tables: [
      {
        title: '1. Commercial Property Forms &amp; Causes of Loss Hierarchy',
        intro: 'ISO Commercial Property uses modular building blocks: a Coverage Form (what property is insured) paired with a Causes of Loss form (which perils apply).',
        headers: ['Form / Package', 'ISO Code', 'What It Covers &amp; Who Uses It'],
        rows: [
          ['Building &amp; Personal Property (BPP)', 'CP 00 10', 'Covers commercial structure, permanently installed fixtures, machinery, tenant improvements &amp; betterments, and inventory/stock.'],
          ['Businessowners Policy (BOP)', 'BP 00 03', 'Packaged SMB policy bundling Special-Form Property + Business Income + Commercial General Liability (CGL) at discounted rates for low/moderate hazard offices, retail, and restaurants.'],
          ['Causes of Loss — Basic', 'CP 10 10', 'Covers 11 named perils only (Fire, Lightning, Explosion, Wind/Hail, Smoke, Aircraft/Vehicles, Riot, Vandalism, Sprinkler Leakage, Sinkhole, Volcanic Action).'],
          ['Causes of Loss — Broad', 'CP 10 20', 'Adds Falling Objects, Weight of Ice/Snow/Sleet, Water Damage (sudden pipe discharge), and Collapse to the Basic perils.'],
          ['Causes of Loss — Special', 'CP 10 30', 'Open-Perils (All-Risk) protection covering theft, mysterious breakage, and all sudden risks unless excluded—recommended for nearly all operating businesses.'],
          ['Builders Risk Form', 'CP 00 20', 'Inland Marine / Commercial Property form insuring structures under construction, scaffolding, and materials in transit/staging before occupancy.']
        ]
      },
      {
        title: '2. Essential Commercial Property Endorsements Brokers Check',
        intro: 'Base CP 00 10 limits often omit municipal code rebuild costs and boiler/HVAC explosions.',
        headers: ['Endorsement', 'Gap Closed', 'Why Commercial Underwriters &amp; Lenders Require It'],
        rows: [
          ['Ordinance or Law (Cov A, B, C)', 'Building Code Upgrades', 'If a building is &gt;50% damaged, city codes often force demolishing the undamaged half (Cov B) and rebuilding to modern ADA/sprinkler/seismic codes (Cov C).'],
          ['Equipment Breakdown (Boiler &amp; Machinery)', 'Electrical/Mechanical Failure', 'CP 10 30 excludes electrical arcing, steam boiler explosion, and HVAC compressor burnout; this endorsement restores coverage.'],
          ['Agreed Value Endorsement', 'Waives Coinsurance', 'Suspends the 80%/90% coinsurance penalty when the owner submits a signed Statement of Values approved by the insurer.'],
          ['Peak Season Endorsement', 'Seasonal Inventory Spikes', 'Automatically boosts Business Personal Property limits during peak Q4 holiday or harvest months without overpaying year-round.']
        ]
      }
    ],
    wordings: [
      {
        term: '80% / 90% Coinsurance Penalty Clause',
        tag: 'Critical Commercial Math',
        wording: 'We will not pay the full amount of any loss if the value of Covered Property at the time of loss times the Coinsurance percentage is greater than the Limit of Insurance.',
        plain: 'If you insure a $1,000,000 warehouse for only $400,000 under an 80% clause (required $800,000), you are 50% underinsured—so even a small $100,000 partial fire only pays $50,000 minus your deductible!'
      },
      {
        term: 'Margin Clause (Blanket Limit Cap)',
        tag: 'Multi-Location Limit',
        wording: 'The most we will pay for loss at any one scheduled location is 110% or 120% of the stated value shown on the Statement of Values.',
        plain: 'Prevents an insured with 5 locations under a single Blanket Limit from drastically under-reporting one warehouse value while still collecting full rebuild limits.'
      }
    ],
    ratingFactors: {
      title: '3. Commercial Property COPE &amp; Location Rating Dependencies',
      intro: 'Commercial fire &amp; property rates vary by 5x–10x based on building construction class, occupancy hazard, and catastrophe geography.',
      factors: [
        {
          name: 'ISO Construction Classes (1 through 6)',
          impact: 'High',
          detail: 'Class 1 (Frame wood) carries the highest fire rate; Class 2 (Joisted Masonry), Class 3 (Non-Combustible steel), Class 4 (Masonry Non-Combustible), Class 5 (Modified Fire Resistive), and Class 6 (Fire Resistive concrete/steel) earn steep rate reductions.',
          locationNote: 'Class 6 urban fire-resistive towers with sprinklers can pay 70%–85% less per $100 of value than Class 1 wood frames.'
        },
        {
          name: 'Occupancy Hazard &amp; Neighbor Exposure',
          impact: 'High',
          detail: 'Sprinklered accounting offices rate vastly lower than paint-spraying shops, auto body bays, or deep-fryer restaurants lacking UL-300 Ansul suppression.',
          locationNote: 'In multi-tenant strip malls, one high-hazard restaurant tenant increases the property rate for all neighboring shops.'
        },
        {
          name: 'Sprinkler Density &amp; Central Station Alarms',
          impact: 'Med',
          detail: 'Working NFPA 13 wet-pipe sprinklers and UL-listed central-station fire/burglar alarms qualify for 20%–45% commercial property credits.',
          locationNote: 'Freezing-climate dry-pipe systems require annual hydrostatic/flow testing or risk warranty exclusions.'
        },
        {
          name: 'Tier-1 Wind, Seismic &amp; Flood Zones',
          impact: 'High',
          detail: 'Coastal county locations, New Madrid/California seismic zones, and FEMA Zone AE floodplains drive separate sublimits and E&amp;S surplus-lines layering.',
          locationNote: 'Large commercial risks use Excess/Quota-Share layers when CAT values exceed a single carrier\'s capacity.'
        }
      ]
    },
    scenario: {
      title: 'Worked Coinsurance Penalty Calculation (Exact Policy Math)',
      setup: 'A distributor owns a building with Replacement Cost of $2,000,000 and carries an 80% Coinsurance clause. To save premium, they only insure the building for $1,200,000 with a $10,000 deductible. A fire causes $400,000 in damage.',
      outcome: 'Required insurance = 80% &times; $2,000,000 = $1,600,000. Did/Should ratio = $1,200,000 / $1,600,000 = 0.75 (75%). Payout = (0.75 &times; $400,000) - $10,000 = $290,000. The business suffers a $110,000 out-of-pocket shortfall because of coinsurance.'
    },
    faqs: [
      {
        q: 'When should a business buy a BOP instead of standalone Commercial Property + CGL?',
        a: 'Small-to-midsize low/moderate hazard businesses (offices, retail, clinics, contractors under revenue/sq-ft caps) get broader coverage (like Business Income + Equipment Breakdown) for less cost with a BOP. Large manufacturers, bars, and high-hazard trades require standalone CP + CGL.'
      },
      {
        q: 'How do I avoid the Commercial Coinsurance penalty?',
        a: 'Insure buildings to 100% of current Marshall &amp; Swift valuation and attach an Agreed Value endorsement using an updated Statement of Values—or ensure limits always exceed 80%/90% of true replacement cost.'
      }
    ]
  }
];
