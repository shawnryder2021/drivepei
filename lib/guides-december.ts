import type { Guide } from './guides';

const published = '2026-12-05';
const consumerSource = { label: 'Office of Consumer Affairs: buying or leasing a vehicle', href: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/buying-or-leasing-vehicle' };

export const decemberGuides: Guide[] = [
  {
    slug: 'buying-used-electric-car-pei',
    title: 'Buying a used electric car in PEI: battery, charging and winter range',
    description: 'A PEI used-EV checklist covering battery evidence, home charging, winter trips, public charger compatibility and the full cost of ownership.',
    category: 'Vehicle choice', published, updated: published, readMinutes: 6,
    lead: 'A used electric vehicle needs to fit both your driving and your charging routine. Before choosing one for Prince Edward Island, check the exact battery version, the evidence available about its condition and where you can reliably recharge.',
    sections: [
      { heading: 'Start with the trips you need to complete', paragraphs: [
        'Write down a normal week of driving and your longest regular day. Include a Charlottetown commute, school pickups, a trip to Summerside or a visit to family in eastern PEI where those apply. Add the distance to a charger you could actually use if your usual charging arrangement is unavailable. A short daily commute and frequent longer trips create different requirements.',
        'Keep battery-electric vehicles, plug-in hybrids and conventional hybrids separate in your comparison. PEI’s EV information explains that a battery-electric vehicle runs on stored electricity, a plug-in hybrid combines charging with a gasoline engine, and a conventional hybrid does not plug in. Verify the exact powertrain rather than relying on an advertisement’s use of the word electric.'
      ], links: [{ label: 'Compare used hybrids in PEI', href: '/guides/buying-a-used-hybrid-in-pei' }] },
      { heading: 'Make charging access part of the purchase decision', paragraphs: [
        'If you have a driveway, ask a qualified electrician to assess the proposed charging installation and provide a written quote. Confirm the parking position, cable reach, electrical capacity and the equipment appropriate for the vehicle. If you rent or share parking, obtain permission and a workable installation or charging agreement before counting on charging at home.',
        'PEI publishes information about charging locations across the Island. Use it to start planning, then confirm the current connector, access hours, operator, payment method and availability of the stations you would depend on. A charger near your destination is useful only if the vehicle can use it and the stop works for your schedule. A map pin does not guarantee an available working charger when you arrive.',
        'If public charging will be your main arrangement, try the routine before committing: where would you wait, what would a normal session cost, and what would you do if the charger were occupied? Include that time and any detour in your comparison with another vehicle.'
      ], links: [{ label: 'PEI government EV and charging information', href: 'https://www.princeedwardisland.ca/en/information/transportation-infrastructure-and-energy/electric-vehicles' }] },
      { heading: 'Ask for battery evidence for this VIN', paragraphs: [
        'Request the battery capacity or version, available diagnostic or battery-health information, and the date and method of any assessment. Ask a qualified EV technician to explain what the result establishes and what it cannot show. A dashboard range estimate changes with use and conditions; treat it as a planning display rather than a complete battery-health report.',
        'Ask about service records, battery or charging repairs, software work and outstanding recalls. Confirm any remaining battery warranty using the VIN, original in-service date, odometer and written terms. Capacity coverage, component coverage and the process for making a claim may differ. Do not assume a used EV has a particular remaining warranty because another vehicle of the same model did.'
      ], links: [{ label: 'Questions to ask about used-car warranty coverage', href: '/guides/used-car-warranty-pei' }] },
      { heading: 'Plan PEI winter trips with a reserve', paragraphs: [
        'Cold weather and cabin heating can reduce the distance available from a charge. Ask about the particular vehicle’s winter behaviour and charging preparation, then plan your longest regular trip with room for weather, a detour and an unavailable charger. Avoid applying a single percentage reduction to every model, battery and journey.',
        'During a viewing, try the heating and defrost controls and ask the team to demonstrate any supported departure scheduling or preconditioning. Follow the manufacturer’s instructions for charging and temperature preparation. Suitable tires, visibility and a sound mechanical condition remain separate questions from battery range. A vehicle that fits your summer errands still needs to fit your winter routine.'
      ], links: [{ label: 'Plan winter tires for a used vehicle on PEI', href: '/guides/winter-tires-pei-used-car' }] },
      { heading: 'Bring this checklist to an EV viewing', paragraphs: [
        'Arrange for the vehicle to have enough charge for an agreed test drive and a demonstration of its charging connection. Check which cables, portable charging equipment, keys and adapters are included in the written sale. Ask a technician about compatibility rather than buying an adapter based only on its appearance.'
      ], table: { caption: 'Used-EV viewing: evidence to collect before deciding', columns: ['Question', 'What to record'], rows: [
        ['Battery', 'Exact version; diagnostic findings, assessment date and limitations.'],
        ['Charging', 'Vehicle connector, supported charging, included equipment and local charging plan.'],
        ['Winter use', 'Your longest regular trip, reserve plan and heating/defrost demonstration.'],
        ['Service and recalls', 'Available records and confirmation of completed or outstanding work.'],
        ['Coverage', 'VIN-specific dates, kilometres, exclusions and claim arrangements.'],
        ['Condition', 'Independent inspection findings, tires, brakes and any immediate work.']
      ] } },
      { heading: 'Compare the complete cost and arrange a local viewing', paragraphs: [
        'Price the car, insurance, charging installation where needed, energy, tires and any immediate work. Compare home and public charging using your own quoted rates and driving estimate. An EV still needs a maintenance and repair allowance. Confirm any incentive eligibility directly with the program before subtracting money from your purchase budget.',
        'Choose a current listing and send the stock number with your charging and battery questions. Vehicles offered through DrivePEI are sold by Brown’s Volkswagen at 190 Sherwood Road, Charlottetown, PE C1E 0E4. Confirm availability and the viewing before travelling. If no suitable EV is listed, request an inventory alert and describe your budget and charging needs.'
      ], links: [{ label: 'Use the vehicle comparison worksheet', href: '/resources/used-car-comparison-worksheet' }, { label: 'Request an EV inventory alert', href: '/alerts' }] }
    ],
    faq: [
      { question: 'Can I own a used EV in PEI without home charging?', answer: 'It depends on a dependable charging routine that works with the vehicle and your schedule. Confirm public or workplace access, compatibility, cost and a backup option before buying.' },
      { question: 'Does the displayed range prove the battery is healthy?', answer: 'No. Request available diagnostic evidence and have an EV-qualified technician explain it. Displayed range alone does not establish battery condition.' },
      { question: 'How much range will an EV lose in an Island winter?', answer: 'The effect varies with the vehicle, battery, temperature, route and heating use. Plan with a reserve and ask about the exact model instead of assuming one fixed reduction.' },
      { question: 'Are used EVs always available on DrivePEI?', answer: 'Inventory changes with the feed. Check the current electric listings, confirm the VIN with the team and use an alert if nothing fits.' }
    ],
    relatedPaths: [{ label: 'Current electric vehicles', href: '/used?q=Electric' }, { label: 'Compare hybrid listings', href: '/used?q=Hybrid' }, { label: 'Ask about a viewing', href: '/contact' }],
    sources: [{ label: 'Government of PEI: electric vehicles and charging', href: 'https://www.princeedwardisland.ca/en/information/transportation-infrastructure-and-energy/electric-vehicles' }, { label: 'Halifax / Next Ride: electric-vehicle questions, including cold-weather range', href: 'https://www.halifax.ca/sites/default/files/documents/about-the-city/energy-environment/halifact-and-next-ride-s-ev-q-a_0.pdf' }, { label: 'Transport Canada: vehicle defects and recalls', href: 'https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats' }]
  },
  {
    slug: 'first-used-car-pei', title: 'Buying your first used car in PEI: a practical shortlist and viewing plan',
    description: 'Plan a first used-car purchase in PEI with a realistic ownership budget, insurance quotes, a test-drive checklist and questions before signing.',
    category: 'Buying', published, updated: published, readMinutes: 6,
    lead: 'A useful first car is one you can afford to own, feel comfortable driving and keep ready for your normal Island trips. Build a small shortlist and use the same questions on every viewing.',
    sections: [
      { heading: 'Describe your normal week before choosing a model', paragraphs: [
        'Think about where the vehicle will take you and where it will be parked. A student travelling to classes in Charlottetown may need easy parking and space for a bag. Someone commuting from outside town may need to compare comfort on a longer drive, winter departure times and the cost of extra kilometres. Write down those requirements before browsing.',
        'Separate essential features from preferences. Examples of essentials might be a comfortable driving position, usable rear seats for regular passengers, and enough luggage room for work equipment. A colour preference or upgraded sound system can remain flexible. A short list of requirements helps you assess a vehicle without making every feature in an advertisement feel necessary.'
      ] },
      { heading: 'Set an ownership budget before a payment target', paragraphs: [
        'The asking price is only one part of the first year. Get an insurance quote using each shortlisted VIN and explain your circumstances to the insurer. Add fuel or charging, parking where relevant, routine maintenance, tires and a repair reserve. Request a written purchase breakdown showing applicable taxes, fees and any optional products.',
        'If financing, compare the actual annual rate, term, amount borrowed and total borrowing cost in the written offer. Do not let a longer repayment term turn an uncomfortable purchase into an apparently comfortable payment. Leave funds available for the work identified during the inspection. The site’s payment filter is a planning tool and does not establish an approval.'
      ], links: [{ label: 'Build a maintenance and ownership budget', href: '/guides/used-car-maintenance-budget-pei' }, { label: 'Compare written financing offers', href: '/guides/compare-used-car-financing-offers' }] },
      { heading: 'Compare two or three actual vehicles', paragraphs: [
        'Choose specific listings with VINs and stock numbers. Compare year, kilometres, condition evidence, insurance quotes and included items side by side. A lower-priced older car and a newer car with more kilometres may have different upcoming work; ask for records rather than deciding from one number.',
        'A sedan, hatchback or compact SUV may each fit a first-car role. Try the driving position and cargo access before choosing by body style. On a Jetta or similar sedan, check the trunk opening with the items you normally carry. In a Taos or another SUV, check rear visibility and parking fit. Decide whether the extra space is useful enough to justify its actual ownership costs.'
      ], links: [{ label: 'Compare current Jetta listings', href: '/used-volkswagen-jetta-pei' }, { label: 'Compare sedan and compact SUV needs', href: '/guides/used-sedan-vs-compact-suv-pei' }] },
      { heading: 'Prepare a viewing you can learn from', paragraphs: [
        'Confirm the exact vehicle is still available, ask which documents are required for the test drive, and agree on an appropriate route. Bring your licence and ask the seller about its test-drive arrangements. If you are bringing somebody for support, give them the checklist so they can help you record questions instead of choosing the car for you.',
        'While safely parked, adjust the seat and mirrors, identify the defrost controls and check how easily you can see around the vehicle. Try passenger access and the cargo you normally use. During the agreed drive, focus on comfort, visibility, parking and unfamiliar sounds. Write notes after stopping safely; ask a technician to assess a concern rather than trying to diagnose it yourself.'
      ], links: [{ label: 'Print a test-drive scorecard', href: '/resources/test-drive-scorecard' }] },
      { heading: 'Keep your checks in separate columns', paragraphs: [
        'A good-looking car, a smooth short drive and a reassuring payment answer different questions. Use a written record to keep the purchase evidence clear. If you cannot explain an entry, ask the seller to clarify it before deciding.'
      ], table: { caption: 'First-car decision sheet', columns: ['Check', 'What you need to know'], rows: [
        ['Everyday fit', 'Can you park, see, carry passengers and load your usual gear comfortably?'],
        ['Condition', 'What does an independent assessment say, and what work is needed?'],
        ['History and ownership', 'Do the VIN, seller documents, history and any lien checks line up?'],
        ['Winter preparation', 'Which tires are fitted and included; what needs replacing?'],
        ['Written deal', 'What is the complete cost and what promises are recorded?'],
        ['After purchase', 'How will insurance, transfer, maintenance and any warranty claims work?']
      ] }, links: [{ label: 'Understand MVI versus an independent inspection', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Check for a vehicle lien', href: '/guides/used-car-lien-check-pei' }] },
      { heading: 'Plan the PEI handover before signing', paragraphs: [
        'Review the sale and any financing documents with time to understand the terms. Ask what must be completed before pickup, including agreed repairs, included accessories and required paperwork. Have the insurer confirm the start of coverage. Use the PEI registration guide to prepare your transfer questions and confirm the requirements with Access PEI for your transaction.',
        'For DrivePEI inventory, send an inquiry from the exact vehicle page and explain that you are planning a first purchase. Vehicles are offered by Brown’s Volkswagen in Charlottetown. Confirm a viewing at 190 Sherwood Road, PE C1E 0E4 before travelling from Summerside or another Island community. If nothing meets your budget, an alert lets you keep looking without committing to the wrong fit.'
      ], links: [{ label: 'Prepare for PEI registration', href: '/guides/pei-used-car-registration-transfer' }, { label: 'Request a matching-vehicle alert', href: '/alerts' }] }
    ],
    faq: [
      { question: 'What is the best first used car for PEI?', answer: 'Start with your budget, routes, insurance quote and comfort behind the wheel. Compare actual vehicles and inspection findings; there is no single model that fits every first buyer.' },
      { question: 'Should I get insurance quotes before buying?', answer: 'Yes. Give the insurer the exact VIN and accurate driver information so you can include the quoted cost and coverage arrangements in your decision.' },
      { question: 'Can I ask for a test drive before travelling to Charlottetown?', answer: 'Yes. Send the stock number, preferred time and any questions through the listing inquiry form. Wait for the team to confirm availability and the appointment.' },
      { question: 'What if the current inventory is beyond my budget?', answer: 'Request an alert with a realistic price range and essential features. Continue comparing full ownership costs and avoid assuming future stock or financing approval is guaranteed.' }
    ],
    relatedPaths: [{ label: 'Vehicles under $25,000', href: '/used-cars-under-25000-pei' }, { label: 'Charlottetown used inventory', href: '/used-cars-charlottetown' }, { label: 'Free buyer worksheets', href: '/resources' }],
    sources: [consumerSource, { label: 'Government of PEI: ownership transfers', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers' }]
  },
  {
    slug: 'used-car-maintenance-budget-pei', title: 'Used-car maintenance costs in PEI: build a first-year ownership budget',
    description: 'Plan a PEI used-car budget beyond the payment: immediate repairs, scheduled servicing, tires, insurance, fuel and a reserve for unexpected work.',
    category: 'Buying', published, updated: published, readMinutes: 6,
    lead: 'Two used vehicles with the same price can need very different spending after purchase. Build your first-year budget from the exact vehicle’s records, inspection findings and written quotes instead of a generic monthly maintenance figure.',
    sections: [
      { heading: 'Start with four buckets of spending', paragraphs: [
        'Separate the purchase, immediate work, recurring ownership and an unexpected-repair reserve. The purchase includes the written selling price, applicable taxes, fees and optional products you choose. Immediate work covers items identified before you take the vehicle home. Recurring ownership includes service, tires, insurance and fuel or charging. Your repair reserve is money available for uncertainty, not a prediction that a particular part will fail.',
        'For PEI driving, estimate your real annual kilometres. Include commuting between your home and Charlottetown or Summerside, work travel, family trips and seasonal use. A car used for a short town commute and one covering long daily routes will reach distance-based service intervals at different times. Count the journeys you take rather than adopting somebody else’s annual estimate.'
      ] },
      { heading: 'Turn the inspection into a written immediate-work list', paragraphs: [
        'Ask for available inspection and reconditioning records and arrange an independent assessment where needed. Have the technician identify what requires attention now, what can be monitored and what should be planned next. Request a written estimate that identifies parts, labour and applicable tax so you can compare complete amounts.',
        'Clarify which work the seller will complete before pickup and record it in the purchase agreement. Do not subtract the cost from your budget until that commitment is clear. An MVI and a broader pre-purchase assessment have different purposes; a sticker alone does not give you a full first-year maintenance plan. Keep symptoms you noticed on the test drive in the questions for the technician.'
      ], links: [{ label: 'Read the PEI MVI and inspection guide', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Use the viewing checklist', href: '/resources/used-vehicle-viewing-checklist' }] },
      { heading: 'Match servicing to the engine and transmission', paragraphs: [
        'Obtain the maintenance schedule for the actual model year, engine, transmission and drivetrain, then compare it with dated service records. Ask which services are due by time as well as kilometres. If evidence of a required service is missing, have the technician explain the appropriate next step and price it before treating the vehicle as fully up to date.',
        'Compare two vehicles using the same ownership period. One may have recently completed documented scheduled work, while another is approaching it. That difference may matter more to your first year than a small difference in asking price. Do not assign a service interval or fluid specification from another model; the appropriate manufacturer schedule is the starting point.'
      ], links: [{ label: 'Evaluate a higher-kilometre vehicle', href: '/guides/high-kilometre-used-car-pei' }] },
      { heading: 'Price the actual tires and seasonal arrangements', paragraphs: [
        'Record the fitted tire size, condition, age and any second set included in the deal. Ask a tire professional about suitability and replacement timing. Get a quote for the correct tires and fitting, and include storage or seasonal changeover costs if those services are part of your plan. An attractive wheel package can have a different replacement cost from another trim.',
        'If winter wheels are offered, ask whether they fit the exact vehicle and what condition the wheels and tires are in. For a rural route or an early work departure, discuss your normal road conditions when seeking advice. Price the arrangement you need rather than assuming an AWD badge or a second set in the trunk settles winter preparation.'
      ], links: [{ label: 'Winter tire questions for PEI buyers', href: '/guides/winter-tires-pei-used-car' }] },
      { heading: 'Use a first-year comparison sheet', paragraphs: [
        'Fill in this sheet for each VIN. Mark missing quotes as unknown and follow up before deciding. If you set money aside monthly, add your estimated annual ownership costs and divide by 12, keeping any loan payment and upfront purchase cost clearly identified to avoid counting them twice.'
      ], table: { caption: 'First-year used-vehicle budget: use quotes for the actual VIN', columns: ['Line item', 'Evidence or calculation'], rows: [
        ['Upfront purchase', 'Written price breakdown, taxes, fees and chosen optional products.'],
        ['Immediate work', 'Technician’s findings, complete estimate and seller’s written commitments.'],
        ['Scheduled maintenance', 'Manufacturer schedule matched to documented work and your next year of use.'],
        ['Tires and seasonal costs', 'Correct-size quotes, fitting, changeovers and storage if required.'],
        ['Insurance and use', 'VIN-specific insurance quote, fuel or charging estimate, parking where relevant.'],
        ['Repair reserve', 'An amount you can retain for uncertainty; separate from confirmed repairs.'],
        ['Financing', 'Actual written payment schedule and total borrowing cost if you finance.']
      ] }, links: [{ label: 'Print the comparison worksheet', href: '/resources/used-car-comparison-worksheet' }] },
      { heading: 'Keep warranty coverage and maintenance separate', paragraphs: [
        'Ask what written coverage applies and read the exclusions, deductible, limits and maintenance obligations. A warranty or optional contract may cover specified failures; it does not mean every service or wear item is included. Keep receipts and follow the applicable requirements. Price routine maintenance even when some coverage remains.',
        'Use an illustrative comparison: two similarly priced SUVs both fit your family, but one needs tires immediately and the other has documented recent tires and service. Add the written estimates before comparing the two totals. This method helps you see the difference without assuming either vehicle is automatically the better purchase. The inspection and complete offer still matter.'
      ], links: [{ label: 'Compare used-car warranty terms', href: '/guides/used-car-warranty-pei' }] },
      { heading: 'Ask for the numbers before travelling', paragraphs: [
        'Send the stock number and a short list of the records and estimates you want to discuss. For a trip from Summerside or eastern PEI, confirm the vehicle remains available and that the relevant documents can be reviewed during your visit. A little preparation makes it easier to compare two cars on the same terms.',
        'DrivePEI lists vehicles offered by Brown’s Volkswagen at 190 Sherwood Road, Charlottetown, PE C1E 0E4. Use an individual listing to ask about current availability, service information and the written purchase price. If a vehicle exceeds your comfortable ownership budget, keep your search open or request an alert with a lower price ceiling.'
      ], links: [{ label: 'Ask about a current vehicle', href: '/contact' }, { label: 'Plan a first used-car purchase', href: '/guides/first-used-car-pei' }] }
    ],
    faq: [
      { question: 'How much should I allow monthly for used-car maintenance in PEI?', answer: 'Build the amount from your VIN’s inspection findings, service schedule, annual use and quotes. A generic monthly number can miss immediate work or upcoming time-based service.' },
      { question: 'Does a lower-kilometre vehicle always cost less to maintain?', answer: 'No. Compare age, documented work, condition and the appropriate schedule. Low kilometres alone do not establish that time-based servicing is current.' },
      { question: 'Are tires and routine service included with a warranty?', answer: 'Read the actual written terms. Keep routine ownership costs in your budget and ask which items, failures and services the specific coverage includes.' },
      { question: 'Can I request service information before a Charlottetown viewing?', answer: 'Yes. Include the stock number in your inquiry and ask what records and inspection information are available. Confirm the appointment and vehicle before travelling.' }
    ],
    relatedPaths: [{ label: 'Compare vehicles under $25,000', href: '/used-cars-under-25000-pei' }, { label: 'Browse current used SUVs', href: '/used-suvs-pei' }, { label: 'All current used vehicles', href: '/used' }],
    sources: [consumerSource, { label: 'Government of PEI: Motor Vehicle Inspection program', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspection-mvi-program' }]
  }
];
