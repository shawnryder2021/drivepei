// In-article paths from each guide to relevant live inventory. Query links use
// the filters on /used; category pages keep their own canonical URLs.
export const guideFurtherReading: Record<string, { label: string; href: string }[]> = {
  'used-suv-buying-guide-pei': [{ label: 'Test child-seat, stroller and family fit', href: '/guides/family-used-suv-pei' }],
  'used-tiguan-vs-atlas-pei': [{ label: 'Bring a family SUV fit checklist', href: '/guides/family-used-suv-pei' }],
  'trade-in-equity-explained': [{ label: 'Prepare a financed trade and its documents', href: '/guides/trade-financed-car-pei' }],
  'used-car-test-drive-checklist-pei': [{ label: 'Resolve warning-light questions before buying', href: '/guides/used-car-warning-lights-pei' }],
  'first-used-car-pei': [{ label: 'Prepare your PEI insurance quote questions', href: '/guides/used-car-insurance-pei' }],
  'pei-used-car-registration-transfer': [{ label: 'Plan a purchase when you are new to PEI', href: '/guides/buying-car-new-to-pei' }],
  'buying-a-used-hybrid-in-pei': [{ label: 'Compare battery-electric ownership and charging on PEI', href: '/guides/buying-used-electric-car-pei' }],
  'used-car-winter-readiness-pei': [{ label: 'Plan used-EV winter trips and charging', href: '/guides/buying-used-electric-car-pei' }],
  'buying-a-used-car-in-pei': [{ label: 'Build a first-car shortlist and viewing plan', href: '/guides/first-used-car-pei' }],
  'understanding-used-car-payments': [{ label: 'Budget for maintenance beyond the payment', href: '/guides/used-car-maintenance-budget-pei' }],
  'high-kilometre-used-car-pei': [{ label: 'Build a first-year service and repair budget', href: '/guides/used-car-maintenance-budget-pei' }],
  'used-car-warranty-pei': [{ label: 'Separate covered repairs from routine maintenance costs', href: '/guides/used-car-maintenance-budget-pei' }],
};

export type GuideShoppingLinks = {
  afterSection: number;
  intro: string;
  links: [{ label: string; href: string }, { label: string; href: string }];
};

export const guideShoppingLinks: Record<string, GuideShoppingLinks> = {
  'family-used-suv-pei': { afterSection: 1, intro: 'Try your family equipment in', links: [{ label: 'current used SUVs', href: '/used-suvs-pei' }, { label: 'Atlas-family listings', href: '/used-volkswagen-atlas-pei' }] },
  'used-car-insurance-pei': { afterSection: 1, intro: 'Request VIN-specific quotes for', links: [{ label: 'Charlottetown used inventory', href: '/used-cars-charlottetown' }, { label: 'vehicles under $25,000', href: '/used-cars-under-25000-pei' }] },
  'trade-financed-car-pei': { afterSection: 1, intro: 'Compare the complete replacement deal for', links: [{ label: 'current used vehicles', href: '/used' }, { label: 'vehicles under $25,000', href: '/used-cars-under-25000-pei' }] },
  'used-car-warning-lights-pei': { afterSection: 1, intro: 'Ask about inspection and service records on', links: [{ label: 'current used SUVs', href: '/used-suvs-pei' }, { label: 'Charlottetown listings', href: '/used-cars-charlottetown' }] },
  'buying-car-new-to-pei': { afterSection: 1, intro: 'Build a local shortlist from', links: [{ label: 'Charlottetown listings', href: '/used-cars-charlottetown' }, { label: 'inventory for Summerside shoppers', href: '/used-cars-summerside-pei' }] },
  'buying-used-electric-car-pei': { afterSection: 1, intro: 'Compare charging needs and running costs against', links: [{ label: 'current electric listings', href: '/used?q=Electric' }, { label: 'hybrid inventory matches', href: '/used?q=Hybrid' }] },
  'first-used-car-pei': { afterSection: 1, intro: 'Build a realistic first-car shortlist from', links: [{ label: 'vehicles under $25,000', href: '/used-cars-under-25000-pei' }, { label: 'current Jetta listings', href: '/used-volkswagen-jetta-pei' }] },
  'used-car-maintenance-budget-pei': { afterSection: 1, intro: 'Request records and compare ownership costs for', links: [{ label: 'current used SUVs', href: '/used-suvs-pei' }, { label: 'vehicles under $25,000', href: '/used-cars-under-25000-pei' }] },
"used-taos-vs-tiguan-pei": {
  "afterSection": 1,
  "intro": "Start your side-by-side comparison with",
  "links": [
    {
      "label": "current Taos listings",
      "href": "/used-volkswagen-taos-pei"
    },
    {
      "label": "current Tiguan listings",
      "href": "/used-volkswagen-tiguan-pei"
    }
  ]
},
"used-car-lien-check-pei": {
  "afterSection": 1,
  "intro": "Choose a specific vehicle to ask about from",
  "links": [
    {
      "label": "current Charlottetown listings",
      "href": "/used-cars-charlottetown"
    },
    {
      "label": "vehicles under $25,000",
      "href": "/used-cars-under-25000-pei"
    }
  ]
},
"used-car-warranty-pei": {
  "afterSection": 1,
  "intro": "Request the written coverage for a vehicle in",
  "links": [
    {
      "label": "current Volkswagen inventory",
      "href": "/used-volkswagen-pei"
    },
    {
      "label": "the full used selection",
      "href": "/used"
    }
  ]
},
"buy-used-car-out-of-province-pei": {
  "afterSection": 1,
  "intro": "Set a local price and equipment benchmark using",
  "links": [
    {
      "label": "current PEI used inventory",
      "href": "/used"
    },
    {
      "label": "vehicles under $25,000",
      "href": "/used-cars-under-25000-pei"
    }
  ]
},

  "pei-used-car-bill-of-sale-checklist": {
    "afterSection": 1,
    "intro": "Use this purchase checklist when comparing",
    "links": [
      {
        "label": "Charlottetown used inventory",
        "href": "/used-cars-charlottetown"
      },
      {
        "label": "vehicles under $25,000",
        "href": "/used-cars-under-25000-pei"
      }
    ]
  },
  "used-truck-inspection-checklist-pei": {
    "afterSection": 1,
    "intro": "Apply these checks to",
    "links": [
      {
        "label": "current used trucks",
        "href": "/used-trucks-pei"
      },
      {
        "label": "other AWD and 4WD choices",
        "href": "/used-awd-pei"
      }
    ]
  },
  "used-tiguan-vs-atlas-pei": {
    "afterSection": 1,
    "intro": "Start your comparison with",
    "links": [
      {
        "label": "live Tiguan listings",
        "href": "/used-volkswagen-tiguan-pei"
      },
      {
        "label": "live Atlas-family listings",
        "href": "/used-volkswagen-atlas-pei"
      }
    ]
  },
  'buying-a-used-car-in-pei': {
    afterSection: 1,
    intro: 'Use the checklist against real prices and VINs in',
    links: [
      { label: 'current cars under $25,000', href: '/used-cars-under-25000-pei' },
      { label: 'Charlottetown used inventory', href: '/used-cars-charlottetown' },
    ],
  },
  'used-suv-buying-guide-pei': {
    afterSection: 1,
    intro: 'Bring your cargo and tire questions to',
    links: [
      { label: 'the used SUV selection', href: '/used-suvs-pei' },
      { label: 'current Tiguan listings', href: '/used-volkswagen-tiguan-pei' },
    ],
  },
  'awd-vs-fwd-pei': {
    afterSection: 2,
    intro: 'Compare drivetrain and tire details on',
    links: [
      { label: 'current AWD and 4WD vehicles', href: '/used-awd-pei' },
      { label: 'Subaru inventory matches', href: '/used?make=Subaru' },
    ],
  },
  'understanding-used-car-payments': {
    afterSection: 1,
    intro: 'Try your own rate and term with',
    links: [
      { label: 'the inventory payment filter', href: '/used?payment=1' },
      { label: 'used vehicles under $25,000', href: '/used-cars-under-25000-pei' },
    ],
  },
  'financing-a-used-car-with-credit-challenges': {
    afterSection: 2,
    intro: 'Once you have a comfortable ceiling, compare prices in',
    links: [
      { label: 'the under-$25,000 inventory', href: '/used-cars-under-25000-pei' },
      { label: 'the payment-planning filter', href: '/used?payment=1' },
    ],
  },
  'trade-in-equity-explained': {
    afterSection: 1,
    intro: 'After calculating usable equity, compare the next purchase against',
    links: [
      { label: 'current lower-priced vehicles', href: '/used-cars-under-25000-pei' },
      { label: 'the full used inventory', href: '/used' },
    ],
  },
  'high-kilometre-used-car-pei': {
    afterSection: 1,
    intro: 'Compare age, price and odometer readings in',
    links: [
      { label: 'the under-$25,000 selection', href: '/used-cars-under-25000-pei' },
      { label: 'vehicles filtered to 100,000 km or less', href: '/used?maxKm=100000' },
    ],
  },
  'read-a-vehicle-history-report': {
    afterSection: 1,
    intro: 'Choose a specific VIN to ask about from',
    links: [
      { label: 'current used SUVs', href: '/used-suvs-pei' },
      { label: 'vehicles under $25,000', href: '/used-cars-under-25000-pei' },
    ],
  },
  'used-car-test-drive-checklist-pei': {
    afterSection: 1,
    intro: 'Put this route and checklist to use with',
    links: [
      { label: 'Charlottetown used listings', href: '/used-cars-charlottetown' },
      { label: 'the Summerside shopper selection', href: '/used-cars-summerside-pei' },
    ],
  },
  'compare-used-car-financing-offers': {
    afterSection: 1,
    intro: 'Anchor the two written offers to real asking prices using',
    links: [
      { label: 'the payment-planning inventory', href: '/used?payment=1' },
      { label: 'current cars under $25,000', href: '/used-cars-under-25000-pei' },
    ],
  },
  'used-volkswagen-checklist-pei': {
    afterSection: 0,
    intro: 'Check the year, trim and VIN on',
    links: [
      { label: 'current used Volkswagens', href: '/used-volkswagen-pei' },
      { label: 'the Tiguan selection', href: '/used-volkswagen-tiguan-pei' },
    ],
  },
  'questions-to-ask-about-used-car-listing-pei': {
    afterSection: 0,
    intro: 'Copy a stock number or VIN from',
    links: [
      { label: 'Charlottetown listings', href: '/used-cars-charlottetown' },
      { label: 'the under-$25,000 selection', href: '/used-cars-under-25000-pei' },
    ],
  },
  'used-sedan-vs-compact-suv-pei': {
    afterSection: 0,
    intro: 'Build a two-vehicle shortlist from',
    links: [
      { label: 'current sedan-filtered listings', href: '/used?body=Sedan' },
      { label: 'used SUVs in PEI', href: '/used-suvs-pei' },
    ],
  },
  'used-car-winter-readiness-pei': {
    afterSection: 1,
    intro: 'Check the actual tires and drivetrain on',
    links: [
      { label: 'current AWD and 4WD vehicles', href: '/used-awd-pei' },
      { label: 'used trucks in PEI', href: '/used-trucks-pei' },
    ],
  },
  'pei-mvi-vs-prepurchase-inspection': {
    afterSection: 1,
    intro: 'Ask about inspection records on a specific vehicle in',
    links: [
      { label: 'Charlottetown used inventory', href: '/used-cars-charlottetown' },
      { label: 'the current SUV selection', href: '/used-suvs-pei' },
    ],
  },
  'buying-a-used-hybrid-in-pei': {
    afterSection: 1,
    intro: 'See whether there is a matching hybrid in',
    links: [
      { label: 'hybrid-filtered inventory', href: '/used?q=Hybrid' },
      { label: 'the broader SUV selection', href: '/used-suvs-pei' },
    ],
  },
  'used-subaru-buying-checklist-pei': {
    afterSection: 0,
    intro: 'Apply these checks to',
    links: [
      { label: 'current Subaru matches', href: '/used?make=Subaru' },
      { label: 'other AWD and 4WD vehicles', href: '/used-awd-pei' },
    ],
  },
  'used-car-financing-rates-pei': {
    afterSection: 1,
    intro: 'Compare your rate assumptions with prices in',
    links: [
      { label: 'the payment-planning inventory', href: '/used?payment=1' },
      { label: 'the under-$25,000 category', href: '/used-cars-under-25000-pei' },
    ],
  },
  'pei-used-car-registration-transfer': {
    afterSection: 1,
    intro: 'Use this paperwork checklist before viewing a vehicle in',
    links: [
      { label: 'Charlottetown inventory', href: '/used-cars-charlottetown' },
      { label: 'the Summerside shopper selection', href: '/used-cars-summerside-pei' },
    ],
  },
  'winter-tires-pei-used-car': {
    afterSection: 1,
    intro: 'Ask which tires come with each vehicle in',
    links: [
      { label: 'the AWD and 4WD selection', href: '/used-awd-pei' },
      { label: 'current used trucks', href: '/used-trucks-pei' },
    ],
  },
  'dealer-vs-kijiji-used-car-pei': {
    afterSection: 1,
    intro: 'Compare a real dealer listing and its written details in',
    links: [
      { label: 'Charlottetown used inventory', href: '/used-cars-charlottetown' },
      { label: 'the under-$25,000 selection', href: '/used-cars-under-25000-pei' },
    ],
  },
};
