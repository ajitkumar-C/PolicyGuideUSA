/**
 * Original, exam-style AINS 101, AINS 102, and AINS 103 Practice Questions
 * with explanations tailored for PAs, Underwriters, Claims Staff, and Insurance Developers.
 */

module.exports = {
  'ains-101': [
    {
      q: '1. Under the Principle of Indemnity, why does a standard property insurer cap payout at the pre-loss value of a destroyed asset?',
      options: [
        'To ensure the policyholder can upgrade to a larger building after a loss',
        'To restore the insured to their pre-loss financial position without allowing a profit',
        'To eliminate the need for policy deductibles on commercial property',
        'To allow the insured to collect twice if two policies overlap'
      ],
      ans: 1,
      exp: 'Indemnity prevents insurance from becoming a profit-making wager—payouts restore the insured back to whole, capped by actual loss sustained and policy limits.'
    },
    {
      q: '2. Leaving warehouse doors unlocked overnight because "insurance will cover any stolen inventory" is an example of which type of hazard?',
      options: ['Physical hazard', 'Moral hazard', 'Morale (attitudinal) hazard', 'Legal hazard'],
      ans: 2,
      exp: 'Morale hazard is carelessness or indifference to loss simply because insurance exists. Intentional fraud or arson is Moral hazard; faulty wiring is a Physical hazard.'
    },
    {
      q: '3. Which insurer financial ratio measures claims incurred plus loss adjustment expenses divided by earned premium?',
      options: ['Expense Ratio', 'Loss Ratio', 'Combined Ratio', 'Investment Yield Ratio'],
      ans: 1,
      exp: 'Loss Ratio = (Incurred Losses + LAE) / Earned Premium. Adding Expense Ratio (underwriting expenses / written premium) gives the Combined Ratio.'
    },
    {
      q: '4. An insurer earns $500M, records a 67% Loss Ratio, and has a 29% Expense Ratio. What is its Combined Ratio and underwriting result?',
      options: [
        '96% Combined Ratio — 4% underwriting profit before investment income',
        '96% Combined Ratio — 4% underwriting loss',
        '104% Combined Ratio — 4% underwriting profit',
        '38% Combined Ratio — 62% underwriting profit'
      ],
      ans: 0,
      exp: '67% + 29% = 96%. Any Combined Ratio below 100% means pure underwriting profit ($0.04 per earned premium dollar) even before investment float returns.'
    },
    {
      q: '5. A $1,200 annual policy takes effect July 1. On December 31 of that same year, how much is Earned Premium vs. Unearned Premium Reserve (UPR)?',
      options: [
        '$1,200 Earned / $0 UPR',
        '$0 Earned / $1,200 UPR',
        '$600 Earned / $600 UPR',
        '$900 Earned / $300 UPR'
      ],
      ans: 2,
      exp: 'Half the policy year (6 of 12 months) has elapsed by Dec 31, so $600 is Earned Premium and $600 remains a refundable liability in Unearned Premium Reserve (UPR).'
    },
    {
      q: '6. In an insurance software platform or rating manual, what is the purpose of an "Exposure Unit" (such as 1 car-year or $100 of payroll)?',
      options: [
        'To measure the exact dollar amount of claims already closed',
        'To standardize risk size so base rates scale fairly across small and large risks',
        'To calculate agent commission overrides only',
        'To replace the policy deductible during catastrophic storms'
      ],
      ans: 1,
      exp: 'Exposure units let actuaries multiply a standardized base rate by the true size of the risk (e.g., 10 vehicles or $500k payroll).'
    },
    {
      q: '7. Which underwriting problem occurs when disproportionately high-risk buyers purchase coverage at standard average rates?',
      options: ['Subrogation', 'Adverse selection', 'Mutualization', 'Coinsurance'],
      ans: 1,
      exp: 'Adverse selection happens when risky applicants flock to underpriced policies; underwriters counter it using inspections, classification tiers, and waiting periods.'
    },
    {
      q: '8. What does an IBNR (Incurred But Not Reported) loss reserve cover on an insurer balance sheet?',
      options: [
        'Future policies expected to be written next quarter',
        'Losses that already occurred before the valuation date but have not been reported yet (plus case reserve growth)',
        'Policyholder unearned premium refunds after cancellation',
        'Marketing commissions owed to independent agents'
      ],
      ans: 1,
      exp: 'IBNR captures actuarial estimates for claims arising from incidents that happened during the policy period (e.g., Dec slip-and-fall) not reported until months later.'
    },
    {
      q: '9. When an auto insurer pays your $27,000 Collision repair fast and then recovers $28,000 from the negligent driver\'s insurer to refund your $1,000 deductible, that legal process is:',
      options: ['Contribution', 'Subrogation', 'Arbitration', 'Endorsement'],
      ans: 1,
      exp: 'Subrogation transfers your right of recovery against a negligent third party to your insurer after it pays your claim.'
    },
    {
      q: '10. Which type of insurance distributor represents multiple competing insurance carriers and retains legal ownership of client renewal lists ("expirations")?',
      options: [
        'Exclusive / Captive Agent',
        'Direct Writer Call Center',
        'Independent Agent / Broker',
        'Staff Claims Adjuster'
      ],
      ans: 2,
      exp: 'Independent agencies contract with multiple insurers and own their book of business ("expirations"), whereas captive/exclusive agents represent one insurer group.'
    },
    {
      q: '11. Which section of a D-I-C-E insurance policy lists the specific Named Insured, policy dates, coverage limits, deductibles, and attached form numbers?',
      options: ['Insuring Agreement', 'Declarations Page ("Dec Page")', 'Conditions', 'Exclusions'],
      ans: 1,
      exp: 'The Declarations Page is the customized summary page identifying who, what, where, policy period, dollar limits, and schedule of forms.'
    },
    {
      q: '12. If a policy endorsement attached at the end of a contract conflicts with wording in the standard base ISO coverage form, which wording controls?',
      options: [
        'The base ISO form always controls',
        'The endorsement always supersedes and modifies the base form',
        'The Certificate of Insurance (ACORD 25) controls',
        'Neither controls until a Reservation of Rights is sent'
      ],
      ans: 1,
      exp: 'Endorsements and riders are specifically drafted to amend the preprinted base policy and legally supersede conflicting base text.'
    },
    {
      q: '13. When must Insurable Interest exist in Property & Casualty insurance (unlike Life insurance)?',
      options: [
        'Only when the quote is requested',
        'At the exact time of the loss',
        'Only after the claim check clears',
        'Insurable interest is not required in P&C'
      ],
      ans: 1,
      exp: 'In P&C insurance, you must hold a valid financial interest at the exact time the fire, crash, or loss occurs.'
    },
    {
      q: '14. Which document provides temporary legal evidence of coverage for 30–60 days at a home closing or auto purchase before the final policy is issued?',
      options: ['Reservation of Rights', 'Insurance Binder', 'CLUE Report', 'General Average Bond'],
      ans: 1,
      exp: 'An Insurance Binder grants immediate temporary coverage subject to standard policy terms while underwriting completes issuance.'
    },
    {
      q: '15. Who is a Public Adjuster (PA)?',
      options: [
        'A salaried employee of the insurance company',
        'An independent licensed advocate hired directly by the policyholder for a fee/percentage of the claim settlement',
        'A state Department of Insurance commissioner',
        'A corporate actuary who sets IBNR reserves'
      ],
      ans: 1,
      exp: 'Unlike Staff Adjusters and Independent Adjusters (who represent the insurer), a Public Adjuster is hired by the policyholder to document and negotiate claims.'
    }
  ],

  'ains-102': [
    {
      q: '1. On a Personal Auto Policy (PAP) Declarations Page showing Split Limits of 100/300/50, what is the maximum paid for one injured person\'s bodily injury?',
      options: ['$50,000', '$100,000', '$300,000', '$450,000'],
      ans: 1,
      exp: 'In 100/300/50 split limits: $100,000 is the per-person BI cap, $300,000 is the total per-accident BI cap, and $50,000 is the per-accident Property Damage cap.'
    },
    {
      q: '2. You swerve to avoid a deer in the road and smash into a steel guardrail. Which PAP Part D coverage pays for repairs to your vehicle?',
      options: [
        'Comprehensive (Other Than Collision) because a deer was nearby',
        'Collision coverage, because your car impacted a stationary object (guardrail)',
        'Part A Property Damage Liability',
        'Uninsured Motorist Bodily Injury'
      ],
      ans: 1,
      exp: 'Hitting a live deer directly is Comprehensive (animal peril), but swerving to miss it and hitting a guardrail, tree, or another car is Collision.'
    },
    {
      q: '3. Which PAP coverage pays your own hospital bills and 60%–85% of lost wages immediately after a crash regardless of fault in states like Florida or New York?',
      options: ['Collision', 'Personal Injury Protection (PIP)', 'Property Damage Liability', 'Gap Insurance'],
      ans: 1,
      exp: 'PIP (Personal Injury Protection) is mandatory first-party no-fault coverage in 12+ No-Fault states covering medical care and lost income without waiting to prove blame.'
    },
    {
      q: '4. Under standard ISO Personal Auto (PP 00 01), why is regular rideshare driving (Uber/Lyft Period 2–3) or commercial food delivery excluded without an endorsement?',
      options: [
        'Because personal policies require a 10-year driving record',
        'Because the Public or Livery Conveyance exclusion bars carrying passengers or property for a fee',
        'Because PAP only covers electric vehicles',
        'Because delivery drivers have no insurable interest'
      ],
      ans: 1,
      exp: 'Standard PAP excludes public/livery conveyance and commercial delivery unless a Rideshare/TNC endorsement or Commercial Auto policy is purchased.'
    },
    {
      q: '5. Which state group strictly prohibits insurers from using credit-based insurance scores when pricing Personal Auto policies?',
      options: [
        'Texas, Florida, Ohio, and Illinois',
        'California, Hawaii, Massachusetts, and Michigan',
        'New York, New Jersey, Georgia, and Arizona',
        'All 50 US states ban credit scoring'
      ],
      ans: 1,
      exp: 'California, Hawaii, Massachusetts, and Michigan strictly restrict or prohibit credit-based insurance scoring in auto rate setting.'
    },
    {
      q: '6. Which ISO Homeowners form provides Open Perils ("All-Risk") coverage on BOTH the building structure AND personal property (contents)?',
      options: ['HO-2 Broad Form', 'HO-3 Special Form', 'HO-4 Contents Broad Form', 'HO-5 Comprehensive Form'],
      ans: 3,
      exp: 'HO-3 covers the dwelling on Open Perils and contents on Named Perils; HO-5 upgrades BOTH dwelling and personal property to Open Perils.'
    },
    {
      q: '7. A condominium owner whose HOA Master Policy insures the exterior shell needs "walls-in" coverage for kitchen cabinets, flooring, and personal belongings. Which form applies?',
      options: ['HO-3', 'HO-4', 'HO-6', 'HO-8'],
      ans: 2,
      exp: 'HO-6 (Unit-Owners Form) protects condo interior walls-in improvements, contents, personal liability, and HOA Loss Assessments.'
    },
    {
      q: '8. On a standard HO-3 policy with Coverage A (Dwelling) set to $400,000, what is the typical default Coverage B limit for a detached garage or fence?',
      options: ['$10,000', '$40,000 (10% of Coverage A)', '$200,000 (50% of Coverage A)', '$400,000'],
      ans: 1,
      exp: 'Standard homeowners policies automatically set Coverage B (Other Structures) at 10% of Coverage A ($40,000 on a $400,000 dwelling).'
    },
    {
      q: '9. What is the key valuation trap when a 16-year-old shingle roof is covered by an ACV (Actual Cash Value) Roof Surfacing endorsement?',
      options: [
        'The insurer pays the full invoice price for a brand-new roof',
        'The insurer deducts age depreciation, paying far less than replacement cost out of pocket',
        'The roof is automatically covered for flood',
        'Your deductible drops to $0'
      ],
      ans: 1,
      exp: 'ACV = Replacement Cost minus Depreciation. On older roofs, an ACV schedule can leave homeowners paying 50%–70% of a hail replacement out of pocket.'
    },
    {
      q: '10. If thieves steal a $12,000 diamond engagement ring from a home carrying a standard unendorsed HO-3 policy ($200,000 Coverage C), how much will Coverage C typically pay?',
      options: [
        '$12,000 minus deductible',
        '$1,500 (the standard jewelry theft sublimit)',
        '$100,000',
        '$0 because jewelry is excluded from theft'
      ],
      ans: 1,
      exp: 'Standard HO-3 imposes a ~$1,500 special sublimit on jewelry theft unless the ring is scheduled on a Valuable Articles / Inland Marine floater.'
    },
    {
      q: '11. Why does a home rated ISO Public Protection Class (PPC) 9 or 10 cost significantly more to insure than an identical home rated PPC 2?',
      options: [
        'PPC 9–10 indicates rural distance (>5 miles from a fire station or >1,000 ft from a fire hydrant), raising total-loss fire severity',
        'PPC 9–10 means the homeowner has 9–10 prior claims',
        'PPC 9–10 measures the homeowner\'s credit score',
        'PPC 9–10 applies only to condo associations'
      ],
      ans: 0,
      exp: 'ISO PPC grades local municipal fire protection from 1 (best hydrant & station proximity) to 10 (no recognized fire suppression).'
    },
    {
      q: '12. A family carries 100/300/100 on Auto, yet their $1,000,000 Personal Umbrella policy requires 250/500/100 underlying Auto Liability. If they cause a $750,000 BI claim, what happens?',
      options: [
        'The Umbrella drops down to pay everything above $100,000 with no gap',
        'The Auto pays $100,000, the family pays an uninsured $150,000 gap corridor, and Umbrella pays $500,000 above $250,000',
        'The Auto policy doubles automatically to match the Umbrella',
        'Neither policy pays anything'
      ],
      ans: 1,
      exp: 'Falling below an Umbrella\'s required underlying limits creates an uninsured gap corridor between $100,000 (Auto cap) and $250,000 (Umbrella attachment point).'
    },
    {
      q: '13. Which water event is covered by a standard HO-3 Homeowners policy (subject to deductible) vs. requiring a separate NFIP Flood or Water Backup policy?',
      options: [
        'Surface river flooding entering through ground-floor doors',
        'Sudden accidental burst of an interior upstairs washing-machine supply hose',
        'Municipal sewer backup up through basement floor drains',
        'Long-term groundwater seepage over 6 months'
      ],
      ans: 1,
      exp: 'Sudden interior pipe/appliance discharge is covered on HO-3; sewer/sump backup requires a Water Backup rider, and outdoor surface flooding requires a separate Flood policy.'
    },
    {
      q: '14. When a buyer checks a home\'s 5-to-7-year property loss history before closing, which industry database are carriers querying?',
      options: ['NCCI', 'CLUE (Comprehensive Loss Underwriting Exchange)', 'MCS-90', 'SERFF'],
      ans: 1,
      exp: 'LexisNexis CLUE tracks 5–7 years of prior auto and property insurance claims tied to individuals and specific residential street addresses.'
    },
    {
      q: '15. On a coastal policy with a $450,000 Coverage A limit and a "2% Named Storm Deductible", how much must the homeowner pay out of pocket before hurricane wind coverage responds?',
      options: ['$1,000', '$2,000', '$9,000', '$45,000'],
      ans: 2,
      exp: 'Percentage CAT deductibles multiply by Coverage A: 2% × $450,000 = $9,000 out of pocket.'
    }
  ],

  'ains-103': [
    {
      q: '1. A warehouse valued at $1,000,000 carries an 80% Coinsurance clause, yet the owner only insures it for $400,000 (with a $10,000 deductible). A fire causes $200,000 in damage. What is the payout?',
      options: ['$200,000', '$190,000', '$90,000', '$150,000'],
      ans: 2,
      exp: 'Should Insure = 80% × $1M = $800k. Did/Should = $400k/$800k = 0.50. Payout = (0.50 × $200,000) - $10,000 deductible = $90,000!'
    },
    {
      q: '2. Which commercial property Causes of Loss form provides the broadest Open-Perils ("All-Risk") protection unless explicitly excluded?',
      options: ['Basic Form (CP 10 10)', 'Broad Form (CP 10 20)', 'Special Form (CP 10 30)', 'DP-1 Dwelling Fire'],
      ans: 2,
      exp: 'Causes of Loss — Special Form (CP 10 30) shifts the burden of proof to the insurer and covers theft and unforeseen perils unless specifically excluded.'
    },
    {
      q: '3. After a major commercial fire destroys 60% of an older building, city officials order the remaining 40% demolished and require modern sprinklers/ADA ramps. Which endorsement covers this?',
      options: [
        'Peak Season Endorsement',
        'Ordinance or Law (Coverages A, B, and C)',
        'Waiver of Subrogation',
        'MCS-90 Endorsement'
      ],
      ans: 1,
      exp: 'Ordinance or Law covers loss to the undamaged portion (Cov A), demolition cost (Cov B), and increased cost of code-compliant construction (Cov C).'
    },
    {
      q: '4. What triggers coverage under a standard Claims-Made Professional Liability (E&O) policy?',
      options: [
        'Only the date the mistake was made, even if reported 10 years after cancellation',
        'Wrongful act must occur on/after the Retroactive Date AND the claim must be first made & reported during the active policy (or ERP Tail)',
        'Any physical slip-and-fall in a client lobby',
        'Only claims exceeding the General Aggregate'
      ],
      ans: 1,
      exp: 'Claims-Made requires two gates: act on/after the Retroactive Date AND claim made & reported while active (or during an Extended Reporting Period).'
    },
    {
      q: '5. A general contractor requires an electrician\'s CGL to cover the GC BOTH during active construction AND for 3 years after project handoff. Which endorsements are needed?',
      options: [
        'CG 20 10 (Ongoing Operations) + CG 20 37 (Completed Operations)',
        'Symbol 7 + Symbol 19',
        'HO-4 + HO-6',
        'Only an ACORD 25 text description without policy endorsements'
      ],
      ans: 0,
      exp: 'CG 20 10 protects the Additional Insured during ongoing work; CG 20 37 extends Additional Insured protection to Completed Operations after handoff.'
    },
    {
      q: '6. On a Business Auto Policy (ISO CA 00 01), a startup owns zero company cars, yet staff drive personal sedans to bank/client visits. Which symbols/coverage protects the business?',
      options: [
        'Symbol 7 Scheduled Autos only',
        'HNOA — Hired & Non-Owned Auto (Symbols 8 & 9, or Symbol 1 Any Auto)',
        'HO-5 Personal Property',
        'Equipment Breakdown'
      ],
      ans: 1,
      exp: 'Hired & Non-Owned Auto (HNOA, Symbols 8 & 9) defends the business if an employee or rented auto causes an accident on company errands.'
    },
    {
      q: '7. In which four US states must employers purchase Part One Workers\' Compensation from a state-run Monopolistic Fund and obtain Part Two Employer\'s Liability via CGL Stop-Gap?',
      options: [
        'California, Texas, Florida, and New York',
        'Ohio, Washington, Wyoming, and North Dakota',
        'Illinois, Michigan, Pennsylvania, and Georgia',
        'Arizona, Nevada, Utah, and Colorado'
      ],
      ans: 1,
      exp: 'OH, WA, WY, and ND are the four monopolistic Workers\' Comp states; state funds omit Part Two Employer\'s Liability, requiring a Stop-Gap endorsement.'
    },
    {
      q: '8. What does an Experience Modification Rate (EMR) of 1.30 indicate for a commercial contractor\'s Workers\' Compensation renewal?',
      options: [
        'A 30% safety discount below industry average',
        'Loss experience 30% worse than industry peers—producing a 30% premium surcharge',
        'That payroll dropped by 30%',
        'That the employer is in a monopolistic state'
      ],
      ans: 1,
      exp: 'EMR = 1.00 is industry average; 0.75 is a 25% credit; 1.30 adds a 30% surcharge and can disqualify contractors from commercial bids.'
    },
    {
      q: '9. When a US ecommerce brand imports private-label appliances from an overseas factory and a unit injures a customer, who faces Strict Product Liability in US courts?',
      options: [
        'Only the overseas factory if reachable',
        'Every domestic entity in the commercial chain—including the US importer/brand—without needing to prove carelessness if a defect existed',
        'Only the freight forwarder under Ocean Cargo',
        'Nobody, unless the brand also manufactures locally'
      ],
      ans: 1,
      exp: 'US courts hold domestic importers and private-label sellers strictly liable as manufacturers when goods carry manufacturing, design, or warning defects.'
    },
    {
      q: '10. A restaurant loses $80,000/month in Net Profit + Continuing Rent after a covered kitchen fire closes it for 5 months. Which Time-Element coverage pays this?',
      options: [
        'Commercial General Liability Coverage B',
        'Business Interruption / Business Income (CP 00 30)',
        'Employee Dishonesty Crime Bond',
        'Motor Truck Cargo'
      ],
      ans: 1,
      exp: 'Business Income (CP 00 30) replaces Net Income plus continuing fixed operating expenses during the Period of Restoration after direct physical loss.'
    },
    {
      q: '11. Under Ocean Marine law, when a ship captain sacrifices cargo or pays salvage tugs to save the vessel and remaining containers, who pays General Average contributions?',
      options: [
        'Only the shipowner',
        'All surviving cargo owners and ship interests proportionally—even if your own container was completely untouched',
        'Only containers that fell overboard',
        'Only domestic Inland Marine shippers'
      ],
      ans: 1,
      exp: 'General Average shares voluntary salvage costs proportionally across all saved cargo interests; Ocean Cargo insurers post the required cash bond immediately.'
    },
    {
      q: '12. Why is a Businessowners Policy (BOP) usually favored over a separate Commercial Package Policy (CPP) for small low-hazard offices and retail shops?',
      options: [
        'BOP includes Ocean Hull and Aviation automatically',
        'BOP pre-bundles Special-Form Property, Business Income, and CGL at discounted package rates with simplified underwriting',
        'BOP waives all coinsurance and deductibles permanently',
        'BOP only covers businesses with over $50M in sales'
      ],
      ans: 1,
      exp: 'BOP (BP 00 03) gives qualifying small/midsize low-hazard firms broad bundled Property + Business Income + CGL below standalone CPP cost.'
    },
    {
      q: '13. Why do modern Cyber insurers deny ransomware quotes unless the business verifies MFA, EDR, and offline immutable backups?',
      options: [
        'Because cyber underwriters treat missing MFA/EDR as extreme physical/security hazards driving catastrophic loss ratios',
        'Because cyber policies are actually Workers\' Compensation forms',
        'Because MFA eliminates the need for policy limits',
        'Because state DOIs ban cyber policies without EDR'
      ],
      ans: 0,
      exp: 'MFA, Endpoint Detection & Response (EDR), and immutable backups dramatically cut ransomware blast radius and frequency—serving as mandatory binding controls.'
    },
    {
      q: '14. Why must commercial buyers verify an AM Best rating of "A-" or higher before binding with a Non-Admitted / E&S Surplus Lines carrier?',
      options: [
        'Because E&S policies have 100% coinsurance',
        'Because E&S surplus lines carriers are NOT backed by State Guaranty Funds in case of insurer insolvency',
        'Because E&S policies cannot cover property damage',
        'Because E&S carriers do not charge premiums'
      ],
      ans: 1,
      exp: 'Unlike Admitted insurers, Non-Admitted E&S carriers are outside State Guaranty Funds—making AM Best financial strength crucial.'
    },
    {
      q: '15. For an Insurance Software Developer or Business Analyst mapping AINS 103 data in Policy/Billing/Claims systems, how do Exposure Units and Premium Audits interact?',
      options: [
        'Written premium is estimated at bind using projected sales/payroll exposure units, then adjusted via an Audit transaction after policy expiration',
        'Exposure units are only calculated after an FNOL claim closes',
        'Premium audits replace the Declarations Page entirely',
        'UPR is billed only to claimants during subrogation'
      ],
      ans: 0,
      exp: 'Commercial CGL and Workers\' Comp policies bind on estimated payroll/sales exposure units and execute a final Premium Audit endorsement/invoice post-term.'
    }
  ]
};
