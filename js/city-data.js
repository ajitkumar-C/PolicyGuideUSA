/**
 * PolicyGuide US - Metro & City Insurance Intelligence Dataset (2026)
 * Real actuarial benchmarks, local statutory rules, and risk factors
 */

const US_CITY_DATA = [
  {
    id: "los-angeles",
    name: "Los Angeles",
    state: "California",
    stateCode: "CA",
    tagline: "Wildfire Brush Zones, Commuter Congestion & Proposition 103 Rules",
    avgAutoAnnual: "$2,640",
    avgAutoMonthly: "$220",
    avgHomeAnnual: "$1,890",
    avgHomeMonthly: "$158",
    uninsuredMotoristPct: "16.6%",
    topRisk: "Severe Brush Fire / Wildfire Zone & High Commuter Density",
    statutoryMinimums: {
      bodilyInjuryPerson: "$30,000 (Updated 2025/2026)",
      bodilyInjuryAccident: "$60,000",
      propertyDamage: "$15,000"
    },
    localRules: [
      {
        title: "Proposition 103 Telematics Ban",
        description: "California Insurance Code strictly prohibits auto insurers from using continuous GPS/real-time driving behavior to increase rates. Carriers can only verify annual verified mileage."
      },
      {
        title: "California FAIR Plan Last Resort",
        description: "Homeowners in LA hillside zones (Bel Air, Hollywood Hills, Topanga, Pasadena) unable to secure standard admitted coverage rely on the CA FAIR Plan for basic fire coverage paired with a DIC (Difference in Conditions) wrap."
      },
      {
        title: "2025/2026 Statutory Minimum Hike (SB 1107)",
        description: "California modernized its antiquated 15/30/5 limits. Any policy issued or renewed in Los Angeles now requires at least 30/60/15 minimum coverage by state mandate."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Lowest Direct Commuter Rate", rateIndex: "$178/mo", amBest: "A++", rating: 4.3 },
      { name: "Progressive", tag: "Best Multi-Car & Snapshot", rateIndex: "$192/mo", amBest: "A+", rating: 4.1 },
      { name: "State Farm", tag: "Largest Local Agent Network", rateIndex: "$205/mo", amBest: "A++", rating: 4.4 },
      { name: "Mercury", tag: "California Regional Specialist", rateIndex: "$184/mo", amBest: "A", rating: 4.0 }
    ],
    faqs: [
      {
        q: "Why is auto insurance so expensive in Los Angeles?",
        a: "Los Angeles County has some of the highest vehicle densities, claim litigation rates, and uninsured driver populations in the US, combined with high medical repair costs."
      },
      {
        q: "Can my insurer drop my home insurance in Los Angeles due to wildfire risk?",
        a: "Under California Department of Insurance (CDI) moratoria, insurers cannot non-renew policies in zip codes adjacent to declared wildfires for 1 year following a declared emergency."
      }
    ]
  },
  {
    id: "miami",
    name: "Miami",
    state: "Florida",
    stateCode: "FL",
    tagline: "Hurricane Windstorm Pools, Citizens Depopulation & Roof Statutes",
    avgAutoAnnual: "$3,420",
    avgAutoMonthly: "$285",
    avgHomeAnnual: "$5,150",
    avgHomeMonthly: "$429",
    uninsuredMotoristPct: "20.4%",
    topRisk: "Category 3-5 Hurricanes, Storm Surge & Roof Depreciation",
    statutoryMinimums: {
      bodilyInjuryPerson: "No-Fault / Optional BI",
      bodilyInjuryAccident: "$10,000 PIP (Personal Injury)",
      propertyDamage: "$10,000 PDL"
    },
    localRules: [
      {
        title: "3-Year Hurricane Claim Deadline",
        description: "Florida Statute §627.70132 mandates that notice of any hurricane or windstorm claim must be submitted to the carrier within 1 year for initial notice and 18 months for supplemental claims."
      },
      {
        title: "Citizens Property Depopulation 20% Rule",
        description: "If an authorized private admitted insurer makes an offer within 20% of your Citizens Property Insurance renewal rate, state law requires you to exit Citizens and accept private coverage."
      },
      {
        title: "No-Fault PIP & Fraud Surcharge",
        description: "Miami-Dade County carries Florida's highest auto litigation rate. While Florida only requires $10,000 PIP and $10,000 PDL, carrying only statutory minimums leaves personal assets heavily exposed."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Highest Solvency in South FL", rateIndex: "$245/mo", amBest: "A++", rating: 4.4 },
      { name: "Progressive", tag: "Best Direct Rate Comparison", rateIndex: "$262/mo", amBest: "A+", rating: 4.0 },
      { name: "Citizens", tag: "State Carrier of Last Resort", rateIndex: "$320/mo", amBest: "A-", rating: 3.8 },
      { name: "Universal P&C", tag: "Florida Domestic Specialist", rateIndex: "$310/mo", amBest: "A", rating: 3.7 }
    ],
    faqs: [
      {
        q: "What hurricane deductible should I choose in Miami-Dade?",
        a: "Florida policies offer separate 2%, 5%, or 10% hurricane percentage deductibles based on Dwelling Coverage A. A 2% deductible on a $500,000 home means a $10,000 out-of-pocket obligation before carrier payout."
      },
      {
        q: "Is flood insurance required in Miami?",
        a: "Standard homeowners policies exclude flood and storm surge. Homes in FEMA Special Flood Hazard Areas (SFHA zones AE and VE) with federally backed mortgages must maintain NFIP or private flood policies."
      }
    ]
  },
  {
    id: "houston",
    name: "Houston",
    state: "Texas",
    stateCode: "TX",
    tagline: "Gulf Coast Hail Storms, TWIA Windstorm Pool & Uninsured Motorists",
    avgAutoAnnual: "$2,480",
    avgAutoMonthly: "$207",
    avgHomeAnnual: "$3,620",
    avgHomeMonthly: "$301",
    uninsuredMotoristPct: "18.2%",
    topRisk: "Severe Thunderstorm Hail, Flash Flooding & Gulf Hurricanes",
    statutoryMinimums: {
      bodilyInjuryPerson: "$30,000",
      bodilyInjuryAccident: "$60,000",
      propertyDamage: "$25,000 (30/60/25 Rule)"
    },
    localRules: [
      {
        title: "TWIA (Texas Windstorm Insurance Association) Eligibility",
        description: "Harris County properties along Galveston Bay require WPI-8 building inspection certificates to qualify for state-backed TWIA wind and hail coverage."
      },
      {
        title: "Separate Hail & Wind Percentage Deductibles",
        description: "Most Houston home insurers enforce 1% or 2% wind/hail deductibles separate from standard all-peril $1,000 deductibles due to frequent Gulf hail corridors."
      },
      {
        title: "Texas 30/60/25 Auto Liability Law",
        description: "Texas Transportation Code requires 30/60/25 liability. Because Houston ranks high in hit-and-run incidents, adding UM/UIM (Uninsured/Underinsured Motorist) endorsement is strongly recommended."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Competitive Houston Commuter", rateIndex: "$165/mo", amBest: "A++", rating: 4.2 },
      { name: "Allstate", tag: "Best Home & Auto Multi-Policy", rateIndex: "$182/mo", amBest: "A+", rating: 4.1 },
      { name: "State Farm", tag: "Top Local Claims Service", rateIndex: "$188/mo", amBest: "A++", rating: 4.3 },
      { name: "Texas Farm Bureau", tag: "Texas Domestic Specialist", rateIndex: "$159/mo", amBest: "A", rating: 4.5 }
    ],
    faqs: [
      {
        q: "Why do Houston home insurance policies have a separate windstorm deductible?",
        a: "Due to frequent Gulf hurricanes and severe convective hail storms, Texas insurers split deductibles so policyholders pay 1% to 2% of their home's insured value when roof or siding hail claims occur."
      },
      {
        q: "What happens if an uninsured driver hits me in Houston?",
        a: "Without Texas Uninsured Motorist (UM/UIM) coverage, you would have to pay your own medical bills or file under collision coverage subject to your deductible."
      }
    ]
  },
  {
    id: "new-york",
    name: "New York City",
    state: "New York",
    stateCode: "NY",
    tagline: "$50,000 No-Fault PIP Statutory Law & Borough Rate Variations",
    avgAutoAnnual: "$3,680",
    avgAutoMonthly: "$306",
    avgHomeAnnual: "$1,620",
    avgHomeMonthly: "$135",
    uninsuredMotoristPct: "5.1%",
    topRisk: "Dense Traffic Pedestrian Liability & Brooklyn/Bronx Rate Surcharges",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000 ($50k for wrongful death)",
      bodilyInjuryAccident: "$50,000 ($100k for wrongful death)",
      propertyDamage: "$10,000 + $50,000 No-Fault PIP"
    },
    localRules: [
      {
        title: "$50,000 No-Fault Mandatory Coverage",
        description: "Article 51 of NY Insurance Law requires every personal auto policy to include $50,000 Basic Economic Loss (PIP) per injured person regardless of fault."
      },
      {
        title: "Borough Surcharges (Brooklyn & Bronx)",
        description: "Rates for identical vehicles differ by up to 140% across NYC boroughs. Brooklyn (Kings County) and Bronx drivers pay significantly higher premiums than Manhattan or Staten Island."
      },
      {
        title: "TLC Rideshare Exclusion",
        description: "Standard personal auto policies strictly void collision and liability if an Uber/Lyft app is turned on in NYC. A specialized commercial TLC policy is required by NYC Taxi & Limousine Commission."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Low Baseline for NYC Commuters", rateIndex: "$240/mo", amBest: "A++", rating: 4.1 },
      { name: "Progressive", tag: "Best Digital Claims App", rateIndex: "$258/mo", amBest: "A+", rating: 4.0 },
      { name: "State Farm", tag: "Top Rated for Multi-Line Co-op", rateIndex: "$270/mo", amBest: "A++", rating: 4.3 },
      { name: "Travelers", tag: "New York Founded & Reliable", rateIndex: "$285/mo", amBest: "A++", rating: 4.2 }
    ],
    faqs: [
      {
        q: "Why is Brooklyn car insurance more expensive than Manhattan?",
        a: "Brooklyn has much higher rates of parked car hit-and-runs, two-way street congestion, and personal injury protection (PIP) claim filings per registered vehicle compared to Manhattan."
      },
      {
        q: "Do I need condo or co-op insurance in NYC?",
        a: "Yes. Most NYC Co-op and Condo boards require an HO-6 policy with at least $300,000 to $500,000 in personal liability to cover water leaks and damage spreading between units."
      }
    ]
  },
  {
    id: "chicago",
    name: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    tagline: "Urban Vehicle Theft, Water Backup Endorsements & Winter Freezes",
    avgAutoAnnual: "$2,240",
    avgAutoMonthly: "$186",
    avgHomeAnnual: "$1,780",
    avgHomeMonthly: "$148",
    uninsuredMotoristPct: "11.8%",
    topRisk: "Catalytic Converter/Vehicle Theft, Winter Pipe Bursts & Sump Backup",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000",
      bodilyInjuryAccident: "$50,000",
      propertyDamage: "$20,000 (25/50/20 Rule)"
    },
    localRules: [
      {
        title: "Mandatory Water Backup Endorsement",
        description: "In Cook County, municipal sewer backflow during heavy Midwest spring storms is the #1 uninsured home loss. Standard policies exclude this without a $35-$75/year sewer backup rider."
      },
      {
        title: "Catalytic Converter Theft Surcharge",
        description: "Chicago comprehensive claims spiked due to targeted component thefts. Maintaining a comprehensive deductible no higher than $250 or $500 is vital for street-parked vehicles."
      },
      {
        title: "Illinois Comparative Fault 51% Bar",
        description: "Under 735 ILCS 5/2-1116, you cannot recover damages from the other party if you are found 51% or more at fault in an Illinois accident."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Illinois Headquarters & Lowest Base", rateIndex: "$142/mo", amBest: "A++", rating: 4.5 },
      { name: "GEICO", tag: "Top Direct Pricing for Renters", rateIndex: "$152/mo", amBest: "A++", rating: 4.2 },
      { name: "Progressive", tag: "Snapshot Telematics Savings", rateIndex: "$160/mo", amBest: "A+", rating: 4.1 },
      { name: "American Family", tag: "Midwest Specialist", rateIndex: "$155/mo", amBest: "A", rating: 4.2 }
    ],
    faqs: [
      {
        q: "Does Chicago auto insurance cover street parking hit-and-runs?",
        a: "Yes, provided you carry Collision or Comprehensive coverage, or Illinois Uninsured Motorist Property Damage (UMPD) with qualifying police report documentation."
      },
      {
        q: "What is the recommended sewer backup coverage limit in Chicago?",
        a: "Insurance advisors in Cook County recommend at least $10,000 to $25,000 in Sewer & Drain Backup endorsement to remediate finished basements after heavy rains."
      }
    ]
  },
  {
    id: "dallas",
    name: "Dallas",
    state: "Texas",
    stateCode: "TX",
    tagline: "North Texas Hail Alley Roof Claims, I-635 Commutes & 30/60/25 Rules",
    avgAutoAnnual: "$2,390",
    avgAutoMonthly: "$199",
    avgHomeAnnual: "$3,840",
    avgHomeMonthly: "$320",
    uninsuredMotoristPct: "17.5%",
    topRisk: "Severe Convective Hailstorms, Highway Congestion & Roof Replacement",
    statutoryMinimums: {
      bodilyInjuryPerson: "$30,000",
      bodilyInjuryAccident: "$60,000",
      propertyDamage: "$25,000 (30/60/25 Rule)"
    },
    localRules: [
      {
        title: "Class 4 Impact-Resistant Roof Credits",
        description: "Dallas-Fort Worth sits inside North Texas Hail Alley. Installing UL 2218 Class 4 impact-resistant shingles earns 15% to 28% off Texas residential premiums."
      },
      {
        title: "Cosmetic Roof Exclusion Endorsements",
        description: "Many DFW property insurers attach metal-roof cosmetic damage exclusions and ACV depreciation schedules on asphalt roofs older than 10 years."
      },
      {
        title: "Texas Proportionate Responsibility (51% Bar)",
        description: "Under Texas Civil Practice & Remedies Code §33.001, a driver found more than 50% responsible for a crash cannot collect tort damages."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Best DFW Home + Auto Bundle", rateIndex: "$184/mo", amBest: "A++", rating: 4.5 },
      { name: "GEICO", tag: "Lowest Standalone Clean Auto", rateIndex: "$162/mo", amBest: "A++", rating: 4.3 },
      { name: "Progressive", tag: "Competitive Snapshot Discounts", rateIndex: "$178/mo", amBest: "A+", rating: 4.1 },
      { name: "Allstate", tag: "Milewise & Roof Endorsements", rateIndex: "$196/mo", amBest: "A+", rating: 4.0 }
    ],
    faqs: [
      {
        q: "Why is homeowners insurance so expensive in Dallas?",
        a: "Dallas County experiences billion-dollar hailstorms almost every spring, forcing carriers to charge 1% to 2% wind/hail deductibles and higher base dwelling rates."
      },
      {
        q: "Are Texas minimum 30/60/25 auto limits enough in Dallas?",
        a: "No. With modern SUVs and pickup trucks averaging $50,000+, carrying at least 100/300/100 liability plus Uninsured Motorist protection prevents personal wage garnishment."
      }
    ]
  },
  {
    id: "phoenix",
    name: "Phoenix",
    state: "Arizona",
    stateCode: "AZ",
    tagline: "$0 Glass Deductible Laws, Monsoon Dust Storms & Sunbelt Auto Rates",
    avgAutoAnnual: "$2,060",
    avgAutoMonthly: "$172",
    avgHomeAnnual: "$1,680",
    avgHomeMonthly: "$140",
    uninsuredMotoristPct: "12.1%",
    topRisk: "Highway Windshield Chips, Monsoon Flash Floods & Heat Damage",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000",
      bodilyInjuryAccident: "$50,000",
      propertyDamage: "$15,000 (25/50/15 Rule)"
    },
    localRules: [
      {
        title: "Arizona Statutory Zero-Deductible Glass Coverage",
        description: "Under ARS §20-264, Arizona insurers must offer optional full safety glass replacement with $0 deductible under comprehensive coverage—vital for Loop 101 and I-10 gravel damage."
      },
      {
        title: "Rate Hike Shield on Comprehensive Claims",
        description: "Arizona law prohibits insurers from raising auto premiums solely due to not-at-fault comprehensive windshield or monsoon weather claims."
      },
      {
        title: "Monsoon Haboob & Flash Flood Exclusions",
        description: "While comprehensive auto policies cover monsoon flood damage to vehicles, standard Phoenix HO-3 home policies require separate flood coverage for rising desert runoff."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Top Value for Maricopa Commuters", rateIndex: "$149/mo", amBest: "A++", rating: 4.4 },
      { name: "State Farm", tag: "Strong Local Valley Agent Network", rateIndex: "$162/mo", amBest: "A++", rating: 4.5 },
      { name: "Progressive", tag: "Competitive for Multi-Vehicle", rateIndex: "$168/mo", amBest: "A+", rating: 4.1 },
      { name: "USAA", tag: "Best for Luke AFB & Veterans", rateIndex: "$128/mo", amBest: "A++", rating: 4.9 }
    ],
    faqs: [
      {
        q: "Does adding $0 glass coverage in Phoenix raise my rates?",
        a: "The full glass endorsement adds roughly $8 to $14 per month to comprehensive coverage, but modern ADAS windshield calibrations cost $1,000+, paying for itself after a single crack."
      },
      {
        q: "Does Phoenix homeowners insurance cover monsoon roof leaks?",
        a: "Wind-driven rain entering through sudden storm-damaged openings is covered, whereas long-term sun-cracked tile or flat-roof wear is excluded."
      }
    ]
  },
  {
    id: "atlanta",
    name: "Atlanta",
    state: "Georgia",
    stateCode: "GA",
    tagline: "Diminished Value Claim Rights, I-285 Litigation & Metro Auto Costs",
    avgAutoAnnual: "$2,490",
    avgAutoMonthly: "$208",
    avgHomeAnnual: "$2,040",
    avgHomeMonthly: "$170",
    uninsuredMotoristPct: "14.8%",
    topRisk: "Heavy I-285/I-75 Traffic Collisions, Tree Windfalls & Diminished Value",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000",
      bodilyInjuryAccident: "$50,000",
      propertyDamage: "$25,000 (25/50/25 Rule)"
    },
    localRules: [
      {
        title: "Georgia Mandatory Diminished Value Recovery (17c Formula)",
        description: "Following State Farm v. Mabry, Georgia is the only state requiring insurers to pay inherent diminished value automatically on first-party collision claims as well as third-party claims."
      },
      {
        title: "Added-On vs. Reduced-By Uninsured Motorist Coverage",
        description: "Georgia allows drivers to choose 'Added-On' UM coverage, which stacks cleanly on top of the at-fault driver's liability limits rather than offsetting them."
      },
      {
        title: "Tree Canopy Wind & Hail Deductibles",
        description: "Atlanta's dense suburban tree canopy causes frequent pine-tree roof strikes during severe thunderstorms, making full replacement cost coverage critical."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Best Metro Atlanta Agent Support", rateIndex: "$186/mo", amBest: "A++", rating: 4.5 },
      { name: "GEICO", tag: "Lowest Clean-Record Auto Rate", rateIndex: "$172/mo", amBest: "A++", rating: 4.3 },
      { name: "Progressive", tag: "Strong High-Risk & SR-22 Options", rateIndex: "$194/mo", amBest: "A+", rating: 4.1 },
      { name: "Travelers", tag: "Top Home + Auto Bundle Value", rateIndex: "$189/mo", amBest: "A++", rating: 4.4 }
    ],
    faqs: [
      {
        q: "Can I claim diminished value on my own car insurance in Atlanta?",
        a: "Yes. Under Georgia law, your own insurer must assess and pay diminished value when you file a collision or comprehensive repair claim on a vehicle under 10 years old."
      },
      {
        q: "Why are Atlanta car insurance rates higher than rural Georgia?",
        a: "Fulton and DeKalb counties experience higher crash severity on I-285/I-85, elevated catalytic converter thefts, and higher bodily injury jury verdicts."
      }
    ]
  },
  {
    id: "philadelphia",
    name: "Philadelphia",
    state: "Pennsylvania",
    stateCode: "PA",
    tagline: "Limited Tort vs. Full Tort Election, Urban Theft & $5k PIP Rules",
    avgAutoAnnual: "$2,540",
    avgAutoMonthly: "$212",
    avgHomeAnnual: "$1,640",
    avgHomeMonthly: "$137",
    uninsuredMotoristPct: "8.4%",
    topRisk: "Center City Collision Density, Rowhome Water Damage & Tort Choice",
    statutoryMinimums: {
      bodilyInjuryPerson: "$15,000",
      bodilyInjuryAccident: "$30,000",
      propertyDamage: "$5,000 + $5,000 Medical Benefits"
    },
    localRules: [
      {
        title: "Pennsylvania Full Tort vs. Limited Tort Election",
        description: "PA motorists must elect Limited Tort (cuts premiums ~15%–20% by restricting pain-and-suffering lawsuits unless injuries are 'serious') or Full Tort (preserves full lawsuit rights)."
      },
      {
        title: "Dangerously Low $5,000 Property Damage Minimum",
        description: "Pennsylvania's statutory $5,000 property damage minimum will not cover even a minor bumper/ADAS fender-bender. Carrying at least $50,000–$100,000 PDL is vital."
      },
      {
        title: "Erie Insurance Rate Lock Availability",
        description: "Regional powerhouse Erie Insurance offers its famous Rate Lock endorsement across Philadelphia suburbs, freezing base auto rates until you change cars, drivers, or address."
      }
    ],
    recommendedCarriers: [
      { name: "Erie Insurance", tag: "Best PA Value & Rate Lock", rateIndex: "$158/mo", amBest: "A+", rating: 4.7 },
      { name: "GEICO", tag: "Competitive City Commuter Rates", rateIndex: "$182/mo", amBest: "A++", rating: 4.3 },
      { name: "State Farm", tag: "Strong Rowhome & Auto Bundles", rateIndex: "$188/mo", amBest: "A++", rating: 4.5 },
      { name: "Progressive", tag: "Flexible Stacking Options", rateIndex: "$198/mo", amBest: "A+", rating: 4.1 }
    ],
    faqs: [
      {
        q: "Should I pick Limited Tort or Full Tort in Philadelphia?",
        a: "Limited Tort saves 15%–20% on premiums, but Full Tort is widely recommended if you have family members or commute heavily on I-95 and the Schuylkill Expressway."
      },
      {
        q: "What is stacked UM/UIM coverage in Pennsylvania?",
        a: "Stacking lets you multiply your Uninsured/Underinsured Motorist limits by the number of vehicles on your household policy—for example, two cars with $100k UM become $200k total coverage."
      }
    ]
  },
  {
    id: "seattle",
    name: "Seattle",
    state: "Washington",
    stateCode: "WA",
    tagline: "Vehicle Theft Rates, Earthquake Riders & Credit Score Law Shifts",
    avgAutoAnnual: "$2,040",
    avgAutoMonthly: "$170",
    avgHomeAnnual: "$1,460",
    avgHomeMonthly: "$122",
    uninsuredMotoristPct: "21.7%",
    topRisk: "High Uninsured Motorist Share, Property Crime & Cascadia Seismic Risk",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000",
      bodilyInjuryAccident: "$50,000",
      propertyDamage: "$10,000 (25/50/10 Rule)"
    },
    localRules: [
      {
        title: "Top-5 National Uninsured Motorist Exposure (21.7%)",
        description: "More than 1 in 5 Washington drivers lack insurance. Carrying Uninsured Motorist Bodily Injury & Property Damage (UM/UIM) is essential in King County."
      },
      {
        title: "Earthquake & Landslide Home Exclusions",
        description: "Standard Seattle homeowners policies strictly exclude earthquake shaking and hillside mudslides. Separate earthquake coverage carries a 10% to 15% deductible."
      },
      {
        title: "PIP Opt-Out Requirement in Writing",
        description: "Washington insurers must include at least $10,000 in Personal Injury Protection (PIP) unless the policyholder declines it in writing."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Top Puget Sound Bundler", rateIndex: "$154/mo", amBest: "A++", rating: 4.5 },
      { name: "Progressive", tag: "Best Direct EV & Commuter Rates", rateIndex: "$162/mo", amBest: "A+", rating: 4.2 },
      { name: "GEICO", tag: "Low Baseline Clean Auto", rateIndex: "$158/mo", amBest: "A++", rating: 4.3 },
      { name: "PEMCO / Travelers", tag: "Strong PNW Regional Coverage", rateIndex: "$166/mo", amBest: "A++", rating: 4.4 }
    ],
    faqs: [
      {
        q: "Does Seattle homeowners insurance cover earthquakes?",
        a: "No. Earthquake and ground-movement damage require a separate earthquake policy or endorsement from carriers like GeoVera, Travelers, or Arrowhead."
      },
      {
        q: "Why has car insurance increased in Seattle?",
        a: "King County experienced sharp increases in auto theft claims, catalytic converter thefts, and expensive ADAS/EV body shop labor rates."
      }
    ]
  },
  {
    id: "denver",
    name: "Denver",
    state: "Colorado",
    stateCode: "CO",
    tagline: "Hail Alley Roof Deductibles, High Theft Corridors & Snow Liability",
    avgAutoAnnual: "$2,290",
    avgAutoMonthly: "$191",
    avgHomeAnnual: "$2,680",
    avgHomeMonthly: "$223",
    uninsuredMotoristPct: "16.3%",
    topRisk: "Front Range Hailstorms, Auto Theft & Wildfire Interface Zones",
    statutoryMinimums: {
      bodilyInjuryPerson: "$25,000",
      bodilyInjuryAccident: "$50,000",
      propertyDamage: "$15,000 (25/50/15 Rule)"
    },
    localRules: [
      {
        title: "Colorado Mandatory Wildfire Mitigation & Fair Access",
        description: "Front Range homes bordering foothill brush zones face strict roof clearance and defensible space inspections, with separate 1%–2% wind/hail deductibles."
      },
      {
        title: "Medical Payments (MedPay) $5,000 Default Rule",
        description: "Colorado law requires carriers to include $5,000 in Medical Payments coverage unless the driver explicitly signs a written waiver."
      },
      {
        title: "High Auto Theft Comprehensive Exposure",
        description: "Denver metro ranks high nationally for vehicle thefts, making a $250 or $500 comprehensive deductible smart for SUV and truck owners."
      }
    ],
    recommendedCarriers: [
      { name: "American Family", tag: "Top Front Range Home + Auto", rateIndex: "$174/mo", amBest: "A", rating: 4.3 },
      { name: "State Farm", tag: "Largest Denver Agent Presence", rateIndex: "$179/mo", amBest: "A++", rating: 4.5 },
      { name: "Progressive", tag: "Competitive Clean & High-Risk", rateIndex: "$185/mo", amBest: "A+", rating: 4.2 },
      { name: "USAA", tag: "Lowest Rates for Buckley/Military", rateIndex: "$142/mo", amBest: "A++", rating: 4.9 }
    ],
    faqs: [
      {
        q: "Why do Denver home insurance quotes include a 2% hail deductible?",
        a: "Because Front Range hailstorms routinely damage tens of thousands of roofs in a single storm, insurers cap their exposure using 1% to 2% Dwelling Coverage A deductibles."
      },
      {
        q: "Does Denver car insurance cover hail dents on my car?",
        a: "Yes, hail damage is covered under Comprehensive (Other Than Collision) coverage minus your comprehensive deductible."
      }
    ]
  },
  {
    id: "boston",
    name: "Boston",
    state: "Massachusetts",
    stateCode: "MA",
    tagline: "SDIP Merit Points, No-Fault PIP & Historic Home Replacement Rules",
    avgAutoAnnual: "$1,890",
    avgAutoMonthly: "$158",
    avgHomeAnnual: "$1,790",
    avgHomeMonthly: "$149",
    uninsuredMotoristPct: "6.2%",
    topRisk: "Snow/Ice Fender-Benders, Historic Frame Homes & SDIP Surcharges",
    statutoryMinimums: {
      bodilyInjuryPerson: "$20,000",
      bodilyInjuryAccident: "$40,000",
      propertyDamage: "$5,000 + $8,000 PIP"
    },
    localRules: [
      {
        title: "Massachusetts Safe Driver Insurance Plan (SDIP)",
        description: "MA tracks driving merit points centrally through the Registry of Motor Vehicles; minor surchargeable incidents add points for up to 6 years unless forgiven."
      },
      {
        title: "Strict Ban on Credit Scoring in Auto Rating",
        description: "Massachusetts state law prohibits insurers from using credit-based insurance scores, age, or gender to price car insurance."
      },
      {
        title: "Ordinance or Law Coverage for Historic Homes",
        description: "Older triple-deckers and Victorian homes around Greater Boston need 25%+ Ordinance or Law endorsements to cover mandatory modern electrical and fire-code upgrades after a loss."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Strong Urban Direct Auto Rates", rateIndex: "$146/mo", amBest: "A++", rating: 4.3 },
      { name: "Liberty Mutual", tag: "Boston HQ & Strong Home Riders", rateIndex: "$162/mo", amBest: "A", rating: 4.1 },
      { name: "Progressive", tag: "Competitive Merit-Point Pricing", rateIndex: "$154/mo", amBest: "A+", rating: 4.2 },
      { name: "Travelers", tag: "Top MA Condo & Home Bundler", rateIndex: "$159/mo", amBest: "A++", rating: 4.4 }
    ],
    faqs: [
      {
        q: "Why does Massachusetts only require $5,000 in property damage liability?",
        a: "It is a legacy statutory floor—nearly every Boston driver and lender carries at least $50,000 to $100,000 in property damage liability to avoid personal liability after an accident."
      },
      {
        q: "Does Massachusetts allow Stated Value car insurance?",
        a: "Standard MA policies pay Actual Cash Value; collectors must secure an Agreed Value specialty endorsement to prevent depreciation deductions."
      }
    ]
  },
  {
    id: "detroit",
    name: "Detroit",
    state: "Michigan",
    stateCode: "MI",
    tagline: "Michigan No-Fault PIP Choice Reform, Mini-Tort Rules & Rate Relief",
    avgAutoAnnual: "$3,450",
    avgAutoMonthly: "$288",
    avgHomeAnnual: "$1,820",
    avgHomeMonthly: "$152",
    uninsuredMotoristPct: "25.5%",
    topRisk: "Historically High PIP Medical Costs, Uninsured Drivers & Vehicle Theft",
    statutoryMinimums: {
      bodilyInjuryPerson: "$50,000 (Default $250k/$500k)",
      bodilyInjuryAccident: "$100,000",
      propertyDamage: "$10,000 + Choice PIP Medical"
    },
    localRules: [
      {
        title: "Michigan PIP Medical Tier Selection (Post-Reform)",
        description: "Under Michigan's No-Fault reform, Detroit drivers with qualified health insurance (like Medicare or employer plans) can drop Unlimited PIP to $250k, $50k (Medicaid), or Opt-Out to slash auto bills 20%–45%."
      },
      {
        title: "Michigan Mini-Tort Law ($3,000 Cap)",
        description: "Because Michigan is a pure No-Fault property damage state, you file vehicle damage with your own collision policy and can only sue an at-fault driver in small claims for up to $3,000."
      },
      {
        title: "Broad Form vs. Standard vs. Limited Collision",
        description: "Choosing Broad Form Collision waives your collision deductible completely whenever you are less than 50% at fault in a crash."
      }
    ],
    recommendedCarriers: [
      { name: "Progressive", tag: "Best Direct Rates Post-PIP Reform", rateIndex: "$235/mo", amBest: "A+", rating: 4.2 },
      { name: "State Farm", tag: "Strong Local Michigan Agents", rateIndex: "$258/mo", amBest: "A++", rating: 4.4 },
      { name: "Auto-Owners", tag: "Michigan-Based Mutual Leader", rateIndex: "$224/mo", amBest: "A++", rating: 4.6 },
      { name: "Allstate", tag: "Broad Form Collision Options", rateIndex: "$269/mo", amBest: "A+", rating: 4.0 }
    ],
    faqs: [
      {
        q: "How can I lower Detroit car insurance legally?",
        a: "Verify whether your employer health plan covers auto accident injuries—if so, switching from Unlimited PIP to $250k PIP or a coordinated health exclusion yields immediate double-digit savings."
      },
      {
        q: "What is Broad Form Collision in Michigan?",
        a: "Broad Form Collision covers your vehicle repair with $0 out-of-pocket deductible if the accident was not your fault."
      }
    ]
  },
  {
    id: "charlotte",
    name: "Charlotte",
    state: "North Carolina",
    stateCode: "NC",
    tagline: "NC Rate Bureau Caps, Contributory Negligence & Clean Driver Savings",
    avgAutoAnnual: "$1,540",
    avgAutoMonthly: "$128",
    avgHomeAnnual: "$1,760",
    avgHomeMonthly: "$147",
    uninsuredMotoristPct: "7.4%",
    topRisk: "I-77/I-85 Corridor Accidents, Remnant Tropical Storms & Strict Negligence",
    statutoryMinimums: {
      bodilyInjuryPerson: "$30,000 (Rising to 50/100/50)",
      bodilyInjuryAccident: "$60,000",
      propertyDamage: "$25,000"
    },
    localRules: [
      {
        title: "North Carolina Pure Contributory Negligence",
        description: "NC is one of only four states enforcing pure contributory negligence: if you are found even 1% at fault in a crash, you can be legally barred from recovering damages from the other driver."
      },
      {
        title: "NC Rate Bureau Baseline Rate Stability",
        description: "North Carolina regulates personal auto base pricing through the NC Rate Bureau and Safe Driver Incentive Plan (SDIP), keeping Charlotte rates far below the US median."
      },
      {
        title: "2025/2026 Statutory Liability Limit Increase",
        description: "Under NC Senate Bill 452, statutory auto minimums are increasing from 30/60/25 to 50/100/50, requiring mandatory UM/UIM matching."
      }
    ],
    recommendedCarriers: [
      { name: "State Farm", tag: "Lowest Metro Charlotte Bundling", rateIndex: "$118/mo", amBest: "A++", rating: 4.6 },
      { name: "GEICO", tag: "Cheapest Clean Commuter Auto", rateIndex: "$114/mo", amBest: "A++", rating: 4.4 },
      { name: "Nationwide", tag: "Strong NC Home + Auto Ties", rateIndex: "$129/mo", amBest: "A+", rating: 4.2 },
      { name: "Erie Insurance", tag: "Top Customer Satisfaction in NC", rateIndex: "$112/mo", amBest: "A+", rating: 4.7 }
    ],
    faqs: [
      {
        q: "Why is car insurance so cheap in Charlotte compared to Atlanta?",
        a: "North Carolina's state-regulated Rate Bureau caps base loss costs and limits speculative third-party lawsuits through pure contributory negligence."
      },
      {
        q: "What happens if I get a speeding ticket in Charlotte?",
        a: "Under NC's Safe Driver Incentive Plan (SDIP), a single 10+ mph speeding conviction can add insurance points that raise premiums 25% to 45% for three years unless a Prayer for Judgment Continued (PJC) applies."
      }
    ]
  },
  {
    id: "austin",
    name: "Austin",
    state: "Texas",
    stateCode: "TX",
    tagline: "I-35 Commuter Growth, Central Texas Hailstorms & EV Repair Costs",
    avgAutoAnnual: "$2,210",
    avgAutoMonthly: "$184",
    avgHomeAnnual: "$3,150",
    avgHomeMonthly: "$263",
    uninsuredMotoristPct: "14.5%",
    topRisk: "I-35 Congestion, Spring Hailstorms & High EV Adoption Rates",
    statutoryMinimums: {
      bodilyInjuryPerson: "$30,000",
      bodilyInjuryAccident: "$60,000",
      propertyDamage: "$25,000 (30/60/25 Rule)"
    },
    localRules: [
      {
        title: "High Tesla & EV Collision Repair Costs",
        description: "Austin has one of the highest EV ownership densities in the US. EVs carry ~22% higher comprehensive/collision premiums due to specialized aluminum and battery diagnostics."
      },
      {
        title: "Hill Country Brush Fire & Hail Deductibles",
        description: "Western Travis County neighborhoods face dual wildfire brush clearance requirements and mandatory 1%–2% wind/hail deductibles."
      },
      {
        title: "Texas PIP Mandatory Offer Rule",
        description: "Every Austin auto insurer must include $2,500 in Personal Injury Protection (PIP) by default unless you sign a written rejection form."
      }
    ],
    recommendedCarriers: [
      { name: "GEICO", tag: "Competitive Clean & Tech Commuter", rateIndex: "$156/mo", amBest: "A++", rating: 4.3 },
      { name: "State Farm", tag: "Top Travis County Home Bundles", rateIndex: "$168/mo", amBest: "A++", rating: 4.5 },
      { name: "Progressive", tag: "Strong EV & Multi-Policy Options", rateIndex: "$174/mo", amBest: "A+", rating: 4.1 },
      { name: "USAA", tag: "Best Value for Eligible Texans", rateIndex: "$136/mo", amBest: "A++", rating: 4.9 }
    ],
    faqs: [
      {
        q: "Should I keep PIP on my Austin auto policy?",
        a: "Yes. Texas PIP pays for medical bills and 80% of lost wages regardless of fault and cannot be subrogated by your health insurer—keeping $2,500 to $10,000 PIP is highly cost-effective."
      },
      {
        q: "How can Austin homeowners reduce rising hail premiums?",
        a: "Upgrading to Class 4 impact-resistant shingles and bundling auto + home + umbrella coverage with one carrier routinely cuts total household premiums by 18%–25%."
      }
    ]
  }
];
