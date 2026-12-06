import { decemberGuides } from './guides-december.ts';
import { shoppingGuides } from './guides-shopping.ts';

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  table?: { caption: string; columns: string[]; rows: string[][] };
};
export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: 'Buying' | 'Vehicle choice' | 'Financing' | 'Trade-in';
  lead: string;
  published: string;
  updated: string;
  readMinutes: number;
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
  relatedPaths: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
};
const date = '2026-09-25';
export const guides: Guide[] = [
...shoppingGuides,
...decemberGuides,
{
  "slug": "used-taos-vs-tiguan-pei",
  "title": "Used Taos vs. Tiguan in PEI: which fits your drive?",
  "description": "Compare used Volkswagen Taos and Tiguan SUVs for PEI driving: year-specific equipment, cargo, winter preparation, ownership costs and current local listings.",
  "category": "Vehicle choice",
  "lead": "A useful Taos-versus-Tiguan comparison starts with two actual vehicles. Match their year, trim, drivetrain and condition to your everyday trips, then use a test drive to settle the questions that a specification sheet cannot answer.",
  "published": "2026-12-04",
  "updated": "2026-12-04",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Start with your daily route, passengers and parking",
      "paragraphs": [
        "For a Charlottetown commute, think about your parking space, sight lines at intersections and how often someone uses the rear seats. For trips from Summerside, Stratford or Cornwall, add seat comfort, road noise and the cargo you bring on a longer journey. Write down three requirements before looking at trim badges: for example, room for a rear-facing child seat, space for a stroller with the seats upright, and an affordable winter tire set.",
        "The Taos belongs on a shortlist when you want a compact SUV to test against those needs. Include the Tiguan when you want to compare another cabin layout or investigate seating configurations. Neither model name tells you whether a particular used example fits your family. Bring your regular cargo and try it with the driving seat adjusted for you."
      ]
    },
    {
      "heading": "A specific example: Canadian 2022 Taos and Tiguan",
      "paragraphs": [
        "The table uses Volkswagen Canada’s 2022 buyer’s guides. It illustrates why two similarly priced SUVs can have different mechanical equipment. These details do not apply automatically to other model years, imported vehicles or every vehicle advertised today. Confirm the VIN, build equipment and actual condition before making your choice."
      ],
      "links": [
        {
          "label": "Volkswagen Canada 2022 Taos specifications",
          "href": "https://www.vw.ca/idhub/content/dam/onehub_pkw/importers/ca/2021/en/showroom/taos/Taos_buyersguide_2022.pdf"
        },
        {
          "label": "Volkswagen Canada 2022 Tiguan specifications",
          "href": "https://www.volkswagen.de/idhub/content/dam/onehub_pkw/importers/ca/2021/en/showroom/tiguan-2022/VWC_Digital_BuyersGuide_2022_Tiguan_PDF_EN.pdf"
        }
      ],
      "table": {
        "caption": "Canadian 2022 model equipment: verify the exact used vehicle",
        "columns": [
          "Detail",
          "2022 Taos",
          "2022 Tiguan"
        ],
        "rows": [
          [
            "Engine",
            "1.5-litre turbo; 158 hp, 184 lb-ft",
            "2.0-litre turbo; 184 hp, 221 lb-ft"
          ],
          [
            "Drivetrain and transmission",
            "Trendline FWD: 8-speed automatic. Trendline 4MOTION: 7-speed DSG automatic.",
            "8-speed automatic with 4MOTION AWD."
          ],
          [
            "Seating decision",
            "Test rear-seat and cargo fit with your usual passengers.",
            "An optional third row was offered; check whether the actual vehicle has it."
          ],
          [
            "Equipment verification",
            "Use the matching Canadian year and trim guide, then confirm the VIN.",
            "Use the matching Canadian year and trim guide, then confirm the VIN."
          ]
        ]
      }
    },
    {
      "heading": "Test cargo space with the seats you will actually use",
      "paragraphs": [
        "A useful cargo test starts with the rear seats in their normal travelling position. Load a stroller, hockey bag or work case, close the hatch without forcing it, and check whether a passenger can still sit comfortably. If you regularly collect groceries after a school pickup, test that combination rather than measuring an empty cabin.",
        "For a Tiguan advertised with a third row, check access, passenger comfort and remaining luggage space with that row raised. A seat count is not the same as comfortable room for your particular passengers. If regular additional seating is essential, compare the exact Atlas-family configuration as well. Check child-seat fit using both the vehicle and child-seat instructions."
      ],
      "links": [
        {
          "label": "Compare Tiguan and Atlas-family SUVs",
          "href": "/guides/used-tiguan-vs-atlas-pei"
        }
      ]
    },
    {
      "heading": "Make winter preparation a separate comparison",
      "paragraphs": [
        "Ask which tires are included, their size, age and measured tread, and whether any additional wheel set fits the vehicle. Have a qualified technician assess tire suitability and condition. Compare the cost of replacing the actual fitted size before allowing a wheel upgrade to decide the purchase.",
        "On PEI, your trip may combine town streets, exposed roads and a driveway that is cleared later in the day. Discuss that use when choosing equipment, but do not treat an AWD badge as proof that a vehicle is ready for winter. Inspect the heating, defrost, lights, wipers and battery condition, and leave time for any needed work before relying on the vehicle for your commute."
      ],
      "links": [
        {
          "label": "Plan winter tires for a PEI used vehicle",
          "href": "/guides/winter-tires-pei-used-car"
        },
        {
          "label": "Compare AWD and FWD for your routes",
          "href": "/guides/awd-vs-fwd-pei"
        }
      ]
    },
    {
      "heading": "Compare ownership costs with the same assumptions",
      "paragraphs": [
        "Collect insurance quotes for both VINs and ask for the upcoming service requirements for each engine and transmission. Request records of completed work instead of assuming that low kilometres mean all time-based servicing is current. Have an inspection address unexplained noises, leaks or warning lights before you decide.",
        "For fuel budgeting, use the correct Canadian rating for the exact year and drivetrain as a starting point. The calculation is annual kilometres ÷ 100 × litres per 100 km × your assumed price per litre. Use the same annual distance and fuel-price assumption for both vehicles; the result is a planning estimate, not a guarantee of real consumption. Add tires, maintenance and financing to make the comparison meaningful."
      ],
      "links": [
        {
          "label": "Use the printable vehicle comparison worksheet",
          "href": "/resources/used-car-comparison-worksheet"
        },
        {
          "label": "Check written warranty coverage",
          "href": "/guides/used-car-warranty-pei"
        }
      ]
    },
    {
      "heading": "Arrange a useful side-by-side viewing in Charlottetown",
      "paragraphs": [
        "Open a current Taos and Tiguan listing and send the two stock numbers with your inquiry. Ask which vehicles are still available and whether they can be viewed during the same visit. Vehicles on DrivePEI are offered for sale by Brown’s Volkswagen at 190 Sherwood Road, Charlottetown, PE C1E 0E4. Confirm the appointment before travelling from another part of the Island.",
        "Use the same permitted test-drive route and scorecard for each SUV. Try normal parking, passenger access and controls while safely stopped. Record questions immediately after the drive, then compare the written price, included equipment and unresolved inspection items. If neither vehicle fits, request an inventory alert with your budget and essential features instead of stretching the budget for an unsuitable option."
      ],
      "links": [
        {
          "label": "Print a test-drive scorecard",
          "href": "/resources/test-drive-scorecard"
        },
        {
          "label": "Request a matching-vehicle alert",
          "href": "/alerts"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Is every used Taos AWD?",
      "answer": "No. The Canadian 2022 guide includes a front-wheel-drive Trendline and a 4MOTION version. Read the drivetrain on the exact listing and ask the seller to confirm it; do not extend one model year’s equipment to all Taos vehicles."
    },
    {
      "question": "Does every Tiguan have seven seats?",
      "answer": "No. The Canadian 2022 guide describes the third row as optional. Check the actual seating configuration and test access and luggage room with the seats in use."
    },
    {
      "question": "Which one is better for a PEI family?",
      "answer": "Choose by passenger fit, cargo, condition and total cost. Try your child seats and regular luggage in both vehicles. A detailed viewing is more useful than declaring one model the best for every family."
    },
    {
      "question": "Can I view both models on the same trip?",
      "answer": "Ask through a current listing or the Contact page and include both stock numbers. Availability and appointment timing must be confirmed. If one model is unavailable, an inventory alert provides a follow-up path."
    }
  ],
  "relatedPaths": [
    {
      "label": "Current Taos inventory",
      "href": "/used-volkswagen-taos-pei"
    },
    {
      "label": "Current Tiguan inventory",
      "href": "/used-volkswagen-tiguan-pei"
    },
    {
      "label": "Arrange a viewing",
      "href": "/contact"
    }
  ],
  "sources": [
    {
      "label": "Volkswagen Canada: 2022 Taos buyer’s guide",
      "href": "https://www.vw.ca/idhub/content/dam/onehub_pkw/importers/ca/2021/en/showroom/taos/Taos_buyersguide_2022.pdf"
    },
    {
      "label": "Volkswagen Canada: 2022 Tiguan buyer’s guide",
      "href": "https://www.volkswagen.de/idhub/content/dam/onehub_pkw/importers/ca/2021/en/showroom/tiguan-2022/VWC_Digital_BuyersGuide_2022_Tiguan_PDF_EN.pdf"
    }
  ]
},
{
  "slug": "used-car-lien-check-pei",
  "title": "How to check a used car for a lien in PEI",
  "description": "A practical PEI used-car lien checklist: verify the VIN, use the appropriate registry, understand report coverage and request evidence of discharge before paying.",
  "category": "Buying",
  "lead": "Before paying for a used vehicle in Prince Edward Island, establish whether a registered claim needs to be resolved. A vehicle’s appearance, inspection sticker and service records answer different questions from a lien search.",
  "published": "2026-12-04",
  "updated": "2026-12-04",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Understand what you are trying to verify",
      "paragraphs": [
        "The Financial Consumer Agency of Canada describes a lien as a registered claim against a vehicle. More than one claim can exist, and a vehicle’s history in other provinces matters when deciding where to search. Its guidance recommends checking for liens and getting written evidence when a debt and registration have been cleared.",
        "Treat this as a purchase-document check rather than a judgement about the seller. A financed vehicle can be offered for sale, but the transaction needs a clear process for addressing the existing claim. Keep your questions specific: which vehicle, which registration, which creditor and what written evidence will be provided before the purchase is completed?"
      ]
    },
    {
      "heading": "1. Match the VIN across the car and the paperwork",
      "paragraphs": [
        "Ask for the full vehicle identification number and compare it with the vehicle itself, ownership documents, listing and proposed bill of sale. A stock number is useful for contacting a dealer, but it is not a substitute for the VIN in a vehicle search. Take your time with similar-looking characters and retain the number exactly as recorded.",
        "Also confirm who is selling the vehicle and how that person or business is authorized to transfer it. If the documents identify somebody else, get that explained before paying a deposit. A rushed handover in a parking lot is a poor setting for resolving inconsistent paperwork. Arrange enough time to read the documents and verify unanswered details."
      ],
      "links": [
        {
          "label": "Prepare a PEI bill-of-sale checklist",
          "href": "/guides/pei-used-car-bill-of-sale-checklist"
        }
      ]
    },
    {
      "heading": "2. Choose the registry and search coverage deliberately",
      "paragraphs": [
        "ACOL provides access to Prince Edward Island’s Personal Property Registry. Its PEI access page describes account access, paid service providers and Lien Check for a serial-number search without an ACOL account. Review the current service instructions, search options and fees before proceeding.",
        "Write down the jurisdictions and identifiers covered by the search you order. If the vehicle has moved between provinces, ask the registry service or a qualified professional which additional searches are appropriate. A PEI address on today’s advertisement does not establish that the vehicle has always been registered here. Do not assume that one purchase searches every Canadian registry.",
        "Check your entries before submitting a paid search. Save the result with the search date, VIN, jurisdiction and reference number, and review any qualifications on the report. If a result is unclear, seek an explanation rather than treating an unfamiliar entry as harmless."
      ],
      "links": [
        {
          "label": "Open ACOL’s official PEI registry access page",
          "href": "https://www.acol.ca/en/pprs/jurisdictions/PE.html"
        }
      ]
    },
    {
      "heading": "3. Read the scope of a vehicle-history report",
      "paragraphs": [
        "A vehicle-history report may offer useful registration, damage or servicing information, but check the particular product before assuming it also includes a lien search. Ask which jurisdictions were searched, when the search ran, and whether the VIN matches the car in front of you. Keep the full report, including its terms and coverage notes, rather than relying on a screenshot of a summary.",
        "Use a simple three-column record: question, evidence received, and still to confirm. For example, record the history report separately from the registry search and the mechanical inspection. This avoids treating a reassuring result in one area as an answer to every other concern."
      ],
      "links": [
        {
          "label": "Read a vehicle-history report carefully",
          "href": "/guides/read-a-vehicle-history-report"
        }
      ]
    },
    {
      "heading": "4. Resolve a registered claim before completing the deal",
      "paragraphs": [
        "If a search identifies a claim, ask the seller for a documented resolution process. FCAC recommends having the seller pay the debt and obtaining written proof that the lien has been removed. Verify documents and contact details through reliable channels; a seller’s verbal promise to pay later does not supply that evidence.",
        "For an unresolved or complicated result, get help from the registry service, creditor or a qualified legal professional before committing funds. Do not try to design a payment or trust arrangement from a general buying guide. A payout estimate, a payment receipt and confirmation that a registration has been discharged are different documents; ask what each one actually establishes.",
        "As a hypothetical example, a seller may say that the sale proceeds will cover the loan. Your useful next question is how the registered claim will be resolved and independently documented before completion. The fact that the asking price exceeds the loan balance does not itself settle the paperwork."
      ]
    },
    {
      "heading": "Keep a before-payment file for the exact vehicle",
      "paragraphs": [
        "Bring your unresolved questions back to the seller in one message so the response can address them together. If you are travelling from Summerside or eastern PEI to view a car, request the available documents before arranging the trip. Keep financial and identity documents in a secure place and share them only with the people who need them for the transaction.",
        "For a DrivePEI listing, use its inquiry form and include the stock number when asking about the history and sale documents. Brown’s Volkswagen is the selling dealer. Request the written details for that vehicle rather than treating this general guide as a guarantee about an individual VIN."
      ],
      "bullets": [
        "Record the VIN, seller identity and document dates.",
        "Save the full search result and identify its geographic coverage.",
        "Resolve discrepancies and obtain any required discharge evidence.",
        "Retain the signed sale and transfer documents with your purchase records."
      ],
      "links": [
        {
          "label": "Compare dealer and private-sale purchases",
          "href": "/guides/dealer-vs-kijiji-used-car-pei"
        },
        {
          "label": "See the PEI registration checklist",
          "href": "/guides/pei-used-car-registration-transfer"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Can I search the PEI registry without opening an ACOL account?",
      "answer": "ACOL’s PEI page lists Lien Check as a credit-card option for serial-number searches without an account. Read the current instructions and coverage before ordering, or ask an authorized service provider for help."
    },
    {
      "question": "Does a valid MVI prove that a car has no lien?",
      "answer": "No. An inspection and a lien search address different issues. Keep inspection records and ownership or financing checks as separate parts of your purchase file."
    },
    {
      "question": "Is a vehicle-history report enough?",
      "answer": "Check the exact report’s coverage. Ask whether it includes a lien search, the jurisdictions included and the search date. An old or limited report may leave questions that need a separate search."
    },
    {
      "question": "What if the seller says the loan will be paid after I buy?",
      "answer": "Pause and ask for a documented resolution before completing the transaction. Obtain appropriate professional help if the claim or payment arrangement is unclear."
    }
  ],
  "relatedPaths": [
    {
      "label": "Browse current used vehicles",
      "href": "/used"
    },
    {
      "label": "Ask about a listed vehicle",
      "href": "/contact"
    },
    {
      "label": "Understand trade-in equity",
      "href": "/guides/trade-in-equity-explained"
    }
  ],
  "sources": [
    {
      "label": "ACOL: PEI Personal Property Registry access",
      "href": "https://www.acol.ca/en/pprs/jurisdictions/PE.html"
    },
    {
      "label": "Financial Consumer Agency of Canada: risks associated with car liens",
      "href": "https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks-car-liens.html"
    }
  ]
},
{
  "slug": "used-car-warranty-pei",
  "title": "Used-car warranties in PEI: what to ask before signing",
  "description": "Compare used-car warranty terms in PEI: remaining factory coverage, optional contracts, exclusions, deductibles, claim limits and local repair arrangements.",
  "category": "Buying",
  "lead": "The useful warranty question is not simply whether a used car has coverage. Ask what covers this VIN, when it ends, what you would pay for a claim and where the repair can be completed.",
  "published": "2026-12-04",
  "updated": "2026-12-04",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Separate the vehicle from the coverage being offered",
      "paragraphs": [
        "Ask the seller to identify each applicable warranty or service contract by provider and product name. Remaining manufacturer coverage, a dealer’s written undertaking and an optional mechanical breakdown contract can have different terms. Obtain the actual documents before deciding what protection is valuable to you.",
        "An inspection report, maintenance record or description such as “well maintained” does not state warranty coverage. Likewise, a used vehicle is not automatically manufacturer-certified because a franchised dealer sells it. Ask for any certification documents and the benefits specifically included in the written purchase offer."
      ],
      "links": [
        {
          "label": "Understand MVI versus a pre-purchase inspection",
          "href": "/guides/pei-mvi-vs-prepurchase-inspection"
        }
      ]
    },
    {
      "heading": "Check dates, kilometres and the exact vehicle",
      "paragraphs": [
        "Write down the original in-service date, current odometer reading, coverage expiry date and kilometre limit. Ask which limit ends coverage first and whether any transfer conditions apply. A model year alone cannot tell you how much coverage remains. Different components may also have different warranty terms.",
        "Volkswagen Canada publishes separate warranty categories and Certified Pre-Owned programs. Its current information distinguishes remaining new-vehicle coverage from additional coverage under its Premium Assurance program. Use those materials to frame questions, then have the dealer confirm the applicable terms for the VIN. This guide does not promise that any particular DrivePEI listing is certified or includes an extended warranty.",
        "Keep the confirmation with the sale documents. If a vehicle is close to an expiry threshold, estimate your normal annual kilometres so you can understand how much practical time may remain. Do not assume that a short remaining period will cover a repair discovered after that period ends."
      ],
      "links": [
        {
          "label": "Volkswagen Canada warranty information",
          "href": "https://www.vw.ca/en/owners-and-drivers/warranties-and-coverage.html"
        }
      ]
    },
    {
      "heading": "Use this checklist to compare written contracts",
      "paragraphs": [
        "Ask the same questions of each offer and record the answer or the contract section that supplies it. If a salesperson describes a benefit differently from the document, request clarification in writing before signing. A shorter list of understood benefits is more useful than a reassuring product name."
      ],
      "table": {
        "caption": "Warranty comparison: questions to answer for each offer",
        "columns": [
          "Term",
          "What to confirm in writing"
        ],
        "rows": [
          [
            "Provider and vehicle",
            "Who administers and pays claims? Is this VIN and odometer reading correct?"
          ],
          [
            "Coverage and exclusions",
            "Which components and failures qualify? What wear, prior conditions or other exclusions apply?"
          ],
          [
            "Start and end",
            "When does coverage begin? What date or odometer limit ends it?"
          ],
          [
            "Deductible and limits",
            "Is the deductible per visit or repair? Are there claim, labour-rate or total payout limits?"
          ],
          [
            "Repair process",
            "Which PEI shops can perform work? Is approval needed before diagnosis or repair?"
          ],
          [
            "Your obligations",
            "What servicing, records or reporting deadlines are required?"
          ],
          [
            "Other benefits",
            "Are towing, rental or roadside costs included, and under what limits?"
          ],
          [
            "Transfer and cancellation",
            "Can it transfer or be cancelled? What fees, deadlines and refund method apply?"
          ]
        ]
      }
    },
    {
      "heading": "Plan for repairs where you actually drive",
      "paragraphs": [
        "If you live near Summerside but purchase in Charlottetown, ask how you would start a claim without first driving to the seller. Find out who you call, whether a nearby repairer can obtain approval, and what happens if the vehicle cannot be driven safely. Ask similar questions if your work regularly takes you to New Brunswick or Nova Scotia.",
        "Before relying on rental, towing or accommodation benefits, read their conditions and dollar limits. Also ask who pays for diagnosis if the eventual finding is excluded. These questions are worth settling while choosing a product, rather than while the car is waiting for a repair. Do not assume that “Canada-wide” means every shop can bill the provider directly."
      ]
    },
    {
      "heading": "Compare the cash cost and the financed cost",
      "paragraphs": [
        "Request a purchase breakdown with the vehicle price, taxes, fees and each optional product shown separately. If coverage is financed, compare the amount financed and total borrowing cost with and without it using the same rate and term. A small payment difference can be hard to evaluate without the total dollar cost.",
        "For a hypothetical comparison, imagine two contracts with similar prices but different deductibles, covered components and repair-shop rules. The lower deductible does not automatically make one the better choice if the parts you are concerned about are excluded. Match the terms to the exact vehicle’s inspection findings, service history and your ability to manage an unexpected bill. This is a comparison method, not a quote or prediction of repairs."
      ],
      "links": [
        {
          "label": "Compare written financing offers",
          "href": "/guides/compare-used-car-financing-offers"
        },
        {
          "label": "Use the vehicle comparison worksheet",
          "href": "/resources/used-car-comparison-worksheet"
        }
      ]
    },
    {
      "heading": "Ask for the coverage details before your PEI viewing",
      "paragraphs": [
        "Use the inquiry form on the vehicle you are considering and ask for the available warranty information, service history and inspection records. Include the stock number and your main question, such as whether manufacturer coverage remains or whether an optional contract is available. The reply should address that vehicle rather than a general model advertisement.",
        "Vehicles listed on DrivePEI are offered for sale by Brown’s Volkswagen. Confirm availability and any viewing arrangements at 190 Sherwood Road, Charlottetown, PE C1E 0E4 before travelling. Once you have the inspection findings and written coverage, you can compare the complete purchase instead of choosing solely by price or payment."
      ],
      "links": [
        {
          "label": "Questions to send about a specific listing",
          "href": "/guides/questions-to-ask-about-used-car-listing-pei"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Does every used car on DrivePEI include a warranty?",
      "answer": "Coverage varies by vehicle and written offer. Ask about the exact VIN and obtain the terms. This page does not establish included coverage for any listing."
    },
    {
      "question": "Does a PEI inspection sticker replace a warranty?",
      "answer": "No. Inspection status and contractual repair coverage answer different questions. Review the inspection documents and any warranty separately."
    },
    {
      "question": "Can I use a repair shop near Summerside?",
      "answer": "Ask the provider which shops can perform an approved repair, who authorizes the work and how payment works. Local access depends on the actual contract."
    },
    {
      "question": "Should I buy optional coverage?",
      "answer": "Compare its full price, exclusions, limits and obligations with the vehicle’s condition and your budget. Request a quote with and without the optional product, then decide using the written terms."
    }
  ],
  "relatedPaths": [
    {
      "label": "Shop current used cars",
      "href": "/used"
    },
    {
      "label": "Browse used Volkswagens",
      "href": "/used-volkswagen-pei"
    },
    {
      "label": "Ask about a vehicle’s coverage",
      "href": "/contact"
    }
  ],
  "sources": [
    {
      "label": "Volkswagen Canada: warranties and coverage",
      "href": "https://www.vw.ca/en/owners-and-drivers/warranties-and-coverage.html"
    },
    {
      "label": "PEI: Motor Vehicle Inspection program",
      "href": "https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspection-mvi-program"
    }
  ]
},
{
  "slug": "buy-used-car-out-of-province-pei",
  "title": "Buying a used car in NB or NS and bringing it to PEI",
  "description": "Plan an out-of-province used-car purchase as a PEI resident: seller documents, lien checks, insurance, inspection, registration, taxes and travel costs.",
  "category": "Buying",
  "lead": "A lower advertised price in New Brunswick or Nova Scotia is only the start of the comparison. Before travelling, work out how you will verify the vehicle, bring it home legally and register it on Prince Edward Island.",
  "published": "2026-12-04",
  "updated": "2026-12-04",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Start with the right purchase scenario",
      "paragraphs": [
        "This checklist is for a PEI resident buying a used vehicle elsewhere in Canada. Moving to PEI with a vehicle you already own is a different scenario. Do not apply a relocation exemption or inspection provision to a newly purchased vehicle without confirming that you qualify.",
        "Write down the province of purchase, whether the seller is a dealer or private individual, the vehicle’s current registration and inspection status, and where delivery will occur. Those details make your questions to Access PEI, your insurer and the seller much easier to answer. For a purchase outside Canada, a separate import process is involved; this guide does not cover importing from another country."
      ]
    },
    {
      "heading": "Get the vehicle and seller documents before the trip",
      "paragraphs": [
        "Request the VIN, a written price breakdown, available history and service records, and the ownership and inspection documents the seller will supply. Confirm who can sign the transfer and whether any registered claim must be resolved. Arrange an independent inspection if you need a professional assessment beyond the listing and photographs.",
        "If a deposit is requested, read the written conditions before sending money. Clarify whether the agreement depends on inspection results, finance approval or any other condition you need, and how that condition will be recorded. Allow for the possibility of returning without the vehicle. Travel already paid for should not pressure you into accepting missing documents or unresolved problems."
      ],
      "links": [
        {
          "label": "Check for a registered vehicle lien",
          "href": "/guides/used-car-lien-check-pei"
        },
        {
          "label": "Prepare the bill-of-sale information",
          "href": "/guides/pei-used-car-bill-of-sale-checklist"
        }
      ]
    },
    {
      "heading": "Confirm insurance, plates and transportation in advance",
      "paragraphs": [
        "Ask your insurer what is required to cover this exact VIN from the intended pickup time. Confirm the seller’s province’s rules for any temporary permit or plate arrangement and whether it covers the proposed journey. Do not assume the seller’s plates or your existing policy automatically authorize the trip.",
        "If the vehicle will be transported, get the carrier’s written scope, pickup and delivery arrangements, insurance information and price. If you will drive it, plan for weather, daylight, fuel and a second driver or return transport. Confirm current bridge or ferry arrangements and costs when planning the journey; do not build a purchase decision around an old travel-price estimate."
      ]
    },
    {
      "heading": "Ask PEI about inspection and registration for this vehicle",
      "paragraphs": [
        "PEI’s MVI guidance distinguishes vehicles purchased elsewhere from vehicles brought by people moving to the province. Its provisions for former NB or NS residents should not be treated as a blanket exemption for a PEI resident buying there. Before paying, ask Highway Safety which inspection documents and timing apply to your used purchase and whether a PEI inspection must be arranged.",
        "PEI’s ownership-transfer guidance states a seven-day buyer transfer deadline and lists the signed vehicle permit, bill of sale, inspection form and valid insurance card. For out-of-province paperwork, confirm the equivalent documents Access PEI will accept before pickup. Plan the appointment and any inspection so you can complete the required steps on time."
      ],
      "links": [
        {
          "label": "Read the PEI registration and transfer checklist",
          "href": "/guides/pei-used-car-registration-transfer"
        },
        {
          "label": "Understand MVI and independent inspections",
          "href": "/guides/pei-mvi-vs-prepurchase-inspection"
        }
      ]
    },
    {
      "heading": "Confirm tax treatment instead of assuming a saving",
      "paragraphs": [
        "Private sales and dealer transactions can have different tax collection steps. PEI’s Retail Sales Tax page explains tax on transfers from sellers who are not HST-registered, including valuation rules. CRA’s motor-vehicle guidance explains that GST/HST treatment can depend on delivery and registration circumstances. Ask the seller and PEI tax officials what applies to your exact transaction, and retain the invoice and proof of any tax paid.",
        "PEI also says Environment Tax is collected when a new or used vehicle bought outside the province is first registered in PEI. Include this in your questions about the amount due. Do not assume that a lower bill-of-sale amount, tax paid elsewhere or a proposed refund eliminates the PEI amount. Get a confirmed calculation before comparing final totals."
      ]
    },
    {
      "heading": "Compare the landed cost with a local vehicle",
      "paragraphs": [
        "Build two complete written estimates using the same vehicle needs and ownership period. A distant vehicle may still be worth buying, but the saving should remain after the additional steps. Leave space for costs that are not yet known instead of entering zero. The worksheet below is a planning tool, not a tax calculation."
      ],
      "links": [
        {
          "label": "Print the vehicle comparison worksheet",
          "href": "/resources/used-car-comparison-worksheet"
        }
      ],
      "table": {
        "caption": "Local versus away: collect a written amount for each row",
        "columns": [
          "Cost or task",
          "PEI vehicle",
          "NB or NS vehicle"
        ],
        "rows": [
          [
            "Vehicle and mandatory charges",
            "Written seller quote",
            "Written seller quote"
          ],
          [
            "Tax and registration",
            "Confirm applicable amounts",
            "Confirm amounts, payment location and documents"
          ],
          [
            "Inspection and immediate work",
            "Review report and repair estimate",
            "Arrange inspection; allow for PEI requirements"
          ],
          [
            "Getting the vehicle home",
            "Local viewing and pickup travel",
            "Travel or carrier, route charges and return plan"
          ],
          [
            "Tires and service",
            "Price work needed on this VIN",
            "Price work needed on this VIN"
          ],
          [
            "Follow-up and coverage",
            "Confirm repair and claim arrangements",
            "Confirm arrangements after returning to PEI"
          ]
        ]
      }
    },
    {
      "heading": "Set a local benchmark before committing",
      "paragraphs": [
        "Compare current PEI listings with similar years, kilometres and equipment so your away option has a meaningful benchmark. Ask what is included in each written offer and which questions remain unanswered. A cheap vehicle needing tires or immediate work may compare differently once those items are priced.",
        "DrivePEI’s current vehicles are offered for sale by Brown’s Volkswagen in Charlottetown. Confirm the stock number and a viewing at 190 Sherwood Road, Charlottetown, PE C1E 0E4 before making the trip. If today’s stock does not fit, an inventory alert lets you describe your preferred vehicle, budget and timing while you continue comparing."
      ],
      "links": [
        {
          "label": "Request a matching inventory alert",
          "href": "/alerts"
        },
        {
          "label": "Compare warranty and repair arrangements",
          "href": "/guides/used-car-warranty-pei"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Can I automatically use an NB or NS inspection after buying there?",
      "answer": "Do not assume that. PEI’s guidance separates relocation from purchase scenarios. Give Highway Safety the registration, inspection and purchase details and confirm the requirement for your vehicle before payment."
    },
    {
      "question": "Will I pay tax twice?",
      "answer": "The answer depends on the transaction, delivery, tax already collected and any applicable adjustment or refund rules. Obtain a transaction-specific explanation from the seller and the relevant tax authorities before budgeting a refund."
    },
    {
      "question": "Can I drive home on the seller’s plates?",
      "answer": "Do not assume you can. Confirm the permit or plate requirements in the seller’s province and insurance for the trip before collecting the vehicle."
    },
    {
      "question": "Is buying outside PEI always cheaper?",
      "answer": "Compare complete written totals, including travel or shipping, inspection, immediate work, taxes and registration. Also consider how you would handle a later repair or warranty claim."
    }
  ],
  "relatedPaths": [
    {
      "label": "Compare current PEI inventory",
      "href": "/used"
    },
    {
      "label": "View cars under $25,000",
      "href": "/used-cars-under-25000-pei"
    },
    {
      "label": "Contact DrivePEI",
      "href": "/contact"
    }
  ],
  "sources": [
    {
      "label": "PEI: vehicle ownership transfers",
      "href": "https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers"
    },
    {
      "label": "PEI: MVI program and out-of-province vehicles",
      "href": "https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspection-mvi-program"
    },
    {
      "label": "PEI: Retail Sales Tax",
      "href": "https://www.princeedwardisland.ca/en/information/finance-and-affordability/retail-sales-tax"
    },
    {
      "label": "CRA: GST/HST and motor vehicles",
      "href": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-specific-situations/motor-vehicles.html"
    },
    {
      "label": "PEI: Environment Tax",
      "href": "https://www.princeedwardisland.ca/en/information/finance-and-affordability/environment-tax"
    }
  ]
},
{
  "slug": "pei-used-car-bill-of-sale-checklist",
  "title": "PEI used-car bill of sale: a buyer and seller checklist",
  "description": "Prepare a clear bill of sale for a used car in PEI: vehicle details, price, included items, signatures and the separate ownership-transfer documents.",
  "category": "Buying",
  "lead": "A bill of sale records the deal you agreed to. Before you pay for a used vehicle, make sure that record matches the car, the seller and the promises that influenced your decision.",
  "sections": [
    {
      "heading": "What does PEI ask you to bring?",
      "paragraphs": [
        "The Government of PEI lists a bill of sale or receipt among the documents a buyer presents when transferring vehicle registration. It also lists the signed vehicle permit, an MVI form in the present owner’s or buyer’s name, and a valid insurance card. A receipt alone does not complete the ownership transfer.",
        "The province says the buyer must transfer registration within seven days of the transfer date. The seller has a separate Notification of Transfer to complete and mail within seven days. Use our registration guide for that process; this checklist helps you review the record of the purchase itself."
      ]
    ,
      links: [{"label":"Check a used vehicle for a lien in PEI","href":"/guides/used-car-lien-check-pei"},{"label":"Buying in NB or NS and bringing a car to PEI","href":"/guides/buy-used-car-out-of-province-pei"}],
    },
    {
      "heading": "Details to record before money changes hands",
      "paragraphs": [
        "The following is a practical purchase-record checklist, rather than an official government form. Ask Access PEI whether additional information or a particular form is needed for your transaction, especially when ownership or paperwork is unusual."
      ],
      "bullets": [
        "Record the buyer and seller names and a way for each party to contact the other.",
        "Identify the vehicle by VIN, year, make and model; compare the VIN with both the vehicle and permit.",
        "Record the agreed price, sale date and odometer reading as observed at handover.",
        "Describe the payment arrangement, any deposit already paid and the balance remaining.",
        "List included keys, tires, wheels, accessories and any promised work or written coverage.",
        "Have both parties review and sign the completed record and keep a readable copy."
      ]
    },
    {
      "heading": "Make the written deal specific",
      "paragraphs": [
        "“Winter tires included” leaves questions unanswered. Identify the set you inspected, whether wheels are included and when you receive it. If the seller promises a repair before pickup, record the work and how completion will be confirmed. Avoid signing a document with blank price or vehicle fields.",
        "For a dealer purchase, ask for the full written purchase agreement and review the vehicle price, fees, taxes, trade allowance and any optional products. A deposit receipt may not contain the full agreement. Keep those documents together so you can follow how the final balance was calculated."
      ]
    },
    {
      "heading": "Check ownership and payment separately",
      "paragraphs": [
        "Matching names and VINs is a useful first check, but a bill of sale does not establish that the vehicle has no lien or that its condition is satisfactory. Review the history and ownership information available, ask about any financing interest, and clarify how an outstanding balance will be handled before paying.",
        "An inspection and test drive answer different questions from the paperwork. Arrange them before committing if condition is uncertain. Keep copies of the advertisement and written promises with your purchase records, and avoid sending financial or identity documents through an ordinary vehicle inquiry form."
      ]
    },
    {
      "heading": "Local questions before pickup",
      "paragraphs": [
        "Does the bill of sale replace the signed permit? No. PEI lists both the permit signed by the previous owner and the bill of sale or receipt for the buyer’s transfer.",
        "What if a document is missing? Contact Access PEI before travelling or completing the transaction. Explain whether it is a private sale, dealer purchase or an out-of-province vehicle so you can confirm the applicable requirements.",
        "Can DrivePEI confirm the documents for a listed vehicle? Send an inquiry from the exact vehicle page and ask what paperwork will be supplied and which registration steps the seller will handle. Confirm availability before arranging a viewing in Charlottetown."
      ]
    }
  ],
  "relatedPaths": [
    {
      "label": "Complete the PEI ownership transfer",
      "href": "/guides/pei-used-car-registration-transfer"
    },
    {
      "label": "Compare dealer and private purchases",
      "href": "/guides/dealer-vs-kijiji-used-car-pei"
    },
    {
      "label": "Browse current used vehicles",
      "href": "/used"
    },
    {
      "label": "Read a vehicle history report",
      "href": "/guides/read-a-vehicle-history-report"
    }
  ],
  "sources": [
    {
      "label": "Government of PEI: vehicle registration ownership transfers",
      "href": "https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers"
    }
  ],
  "published": "2026-11-03",
  "updated": '2026-12-04',
  "readMinutes": 5
},
{
  "slug": "used-truck-inspection-checklist-pei",
  "title": "Used truck inspection checklist for PEI buyers",
  "description": "Check a used pickup for your PEI routine: cab and bed fit, underbody condition, service history, tires, towing equipment and an independent inspection.",
  "category": "Buying",
  "lead": "A pickup can look suitable in a listing and still be wrong for your load, parking space or ownership budget. Use this checklist to turn a used-truck viewing into a useful comparison.",
  "sections": [
    {
      "heading": "Describe the job before choosing a truck",
      "paragraphs": [
        "Write down your regular passengers, cargo, parking space and any trailer you plan to use. A truck for commuting between Summerside and Charlottetown has different daily priorities from one carrying tools or launching a boat. Measure bulky equipment and your parking space before comparing photographs.",
        "Separate what you need every day from occasional tasks. Try the rear-seat access with your passengers, measure the usable bed and check how a cover or toolbox changes that space. A larger cab or different bed configuration can change the fit even within the same model."
      ]
    },
    {
      "heading": "Ask for a clear view of the underbody",
      "paragraphs": [
        "Look for visible corrosion, damage, leaks and evidence of repairs around accessible areas of the bed, chassis and suspension. Fresh coatings can make a surface harder to assess; ask what was applied, why and whether earlier inspection photos are available. Appearance alone cannot establish structural condition.",
        "Have a qualified mechanic inspect underneath using suitable lifting equipment. Do not crawl beneath an unsecured vehicle. Ask the inspector to explain which findings are cosmetic, which need attention and what further diagnosis is necessary. A repair estimate helps you compare the whole purchase cost with another truck."
      ]
    },
    {
      "heading": "Match equipment to the exact vehicle",
      "bullets": [
        "Check the VIN and ask for the owner manual and vehicle-specific payload and towing information.",
        "Confirm the engine, drivetrain, cab, bed and any towing package on that truck.",
        "Inspect the hitch and wiring condition; an installed hitch does not establish the vehicle’s towing rating.",
        "Ask about past towing, commercial use, modifications and available service records.",
        "Check tire size, condition and replacement cost, including any second set promised in the sale."
      ]
    },
    {
      "heading": "Use the test drive to collect questions",
      "paragraphs": [
        "Begin with the controls, seat adjustment, visibility and parking manoeuvres. On a safe agreed route, notice steering, braking, shifting, vibration and unusual sounds. Ask how any four-wheel-drive modes should be operated before trying them; follow the instructions for the specific vehicle.",
        "A short drive cannot reproduce every loaded or towing condition. Record anything that needs explanation and give those observations to the inspector. Review service records alongside kilometres: missing records do not prove a defect, but they leave maintenance questions to resolve before deciding."
      ]
    },
    {
      "heading": "Compare the complete ownership budget",
      "paragraphs": [
        "Allow for insurance, fuel, tires and maintenance as well as the price. If a truck needs a tire set or immediate work, add a written estimate to your comparison. Check which accessories are actually included and whether any coverage has exclusions relevant to the way you intend to use the truck.",
        "Transport Canada recommends checking recalls before buying a used vehicle. Use the manufacturer’s VIN lookup where available and ask for confirmation of any outstanding work. A general model recall search does not establish that a particular truck has already received the repair."
      ]
    },
    {
      "heading": "PEI truck-shopping questions",
      "paragraphs": [
        "Does a current MVI answer every condition question? Ask what the inspection covered and use our MVI guide to understand why a separate pre-purchase inspection can still be useful.",
        "What if no truck fits my towing or cab requirements? Use Car Finder with your budget, cab and bed needs, and the load you need to discuss. Confirm the exact vehicle’s ratings before choosing it.",
        "Can I book a test drive from outside Charlottetown? Send the listing link and preferred time, then wait for confirmation that the vehicle and appointment are available before travelling."
      ]
    }
  ],
  "relatedPaths": [
    {
      "label": "Shop current used pickups",
      "href": "/used-trucks-pei"
    },
    {
      "label": "MVI and independent inspections",
      "href": "/guides/pei-mvi-vs-prepurchase-inspection"
    },
    {
      "label": "Check PEI winter tires",
      "href": "/guides/winter-tires-pei-used-car"
    },
    {
      "label": "Request a truck through Car Finder",
      "href": "/car-finder"
    }
  ],
  "sources": [
    {
      "label": "Transport Canada: check recalls before buying a used vehicle",
      "href": "https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats/importance-having-recalled-vehicles-repaired"
    }
  ],
  "published": "2026-11-03",
  "updated": "2026-11-03",
  "readMinutes": 5
},
{
  "slug": "used-tiguan-vs-atlas-pei",
  "title": "Used Tiguan vs. Atlas in PEI: compare the actual SUVs",
  "description": "Compare used Volkswagen Tiguan, Atlas and Atlas Cross Sport listings in PEI by seating, cargo fit, condition, running costs and exact vehicle equipment.",
  "category": "Vehicle choice",
  "lead": "Start with the passengers and gear you need to carry, then compare two actual vehicles. Used Tiguan and Atlas-family listings can differ in model year, equipment, kilometres and condition.",
  "sections": [
    {
      "heading": "Build a shortlist around your daily routine",
      "paragraphs": [
        "Write down how many people travel with you regularly, which seats need to hold child restraints and what stays in the cargo area. A stroller, dog crate or hockey bag can be more useful at a viewing than a general claim about spaciousness. Bring your usual items and try the layout with the seats in the positions you will use.",
        "Compare the exact model name as well as the trim. Atlas and Atlas Cross Sport should be treated as separate candidates, with their own seating and cargo layouts verified at the vehicle. Do not assume that every Atlas-family listing meets a requirement for an extra row."
      ]
    ,
      links: [{"label":"Compare used Taos and Tiguan for PEI","href":"/guides/used-taos-vs-tiguan-pei"}],
    },
    {
      "heading": "Verify seats and equipment by year",
      "paragraphs": [
        "Used inventory spans different model years and option packages. Volkswagen’s Canadian 2023 Tiguan buyer guide, for example, lists a third-row package. That illustrates why a model name alone is not enough to confirm seating. Ask for the equipment details for the specific VIN and physically count the seating positions you intend to use.",
        "Check rear-door access, seat adjustment, cargo-floor height and room remaining when passengers are aboard. Try entry and exit rather than judging only from a photograph. If you use child seats, check the vehicle and restraint instructions and confirm that your intended arrangement works before committing."
      ]
    },
    {
      "heading": "Compare the commute and parking experience",
      "paragraphs": [
        "Use the same safe test route for both vehicles where practical. Include the town streets, parking manoeuvres and higher-speed driving relevant to your Island routine. Notice visibility, seat comfort, road noise, braking and how easily you can place the vehicle in a parking space.",
        "Try everyday controls while parked: climate settings, defrosting, phone connection and the cargo opening. Ask about equipment that is not shown clearly in the listing. Features available on a new model or a different trim do not establish what an older used example contains."
      ]
    },
    {
      "heading": "Put the purchase and running costs together",
      "bullets": [
        "Record the actual price, kilometres and model year for each VIN.",
        "Get insurance quotes for both shortlisted vehicles using their exact details.",
        "Check tire sizes and price a suitable replacement or winter set if needed.",
        "Review service history and ask which scheduled work is due next.",
        "Compare written financing quotes using the same down payment and term where possible.",
        "Include any immediate work identified by an independent inspection in your budget."
      ]
    },
    {
      "heading": "Let condition influence the decision",
      "paragraphs": [
        "A newer year or lower odometer reading is only one part of the comparison. Look at the available maintenance history, condition, inspection findings and written coverage. Ask about unfamiliar warning lights or noises before you decide that one SUV offers better value.",
        "Check recalls using the VIN and ask for evidence that applicable work was completed. Transport Canada recommends recall checks when buying used vehicles. Keep that question separate from accident history and routine servicing, since those records answer different concerns."
      ]
    },
    {
      "heading": "Questions PEI shoppers can resolve at a viewing",
      "paragraphs": [
        "Which is better for my family? Choose the example that passes your passenger, cargo, budget and condition checks. This guide does not assign a universal winner because the actual used vehicles differ.",
        "Does the listing guarantee all-wheel drive or a particular seat layout? Confirm the displayed drivetrain and requested equipment on the exact VIN with the seller. Ask about the tires supplied for your winter use as well.",
        "What if the model I want is missing? The Tiguan and Atlas category pages show current matching stock. Use Car Finder for a specific year, budget or seating requirement, and confirm a vehicle is available before travelling from elsewhere on PEI."
      ]
    }
  ],
  "relatedPaths": [
    {
      "label": "Compare current Tiguans",
      "href": "/used-volkswagen-tiguan-pei"
    },
    {
      "label": "Compare current Atlas-family SUVs",
      "href": "/used-volkswagen-atlas-pei"
    },
    {
      "label": "Check a used Volkswagen",
      "href": "/guides/used-volkswagen-checklist-pei"
    },
    {
      "label": "Compare AWD and FWD",
      "href": "/guides/awd-vs-fwd-pei"
    }
  ],
  "sources": [
    {
      "label": "Volkswagen Canada: 2023 Tiguan buyer guide",
      "href": "https://www.vw.ca/idhub/content/dam/onehub_pkw/importers/ca/2022/en/showroom/tiguan-2023/Sep22_MY23%20Tiguan%20Buyers%20Guide.pdf"
    },
    {
      "label": "Transport Canada: check recalls before buying a used vehicle",
      "href": "https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats/importance-having-recalled-vehicles-repaired"
    }
  ],
  "published": "2026-11-03",
  "updated": '2026-12-04',
  "readMinutes": 5
},
  {
    slug: 'buying-a-used-car-in-pei',
    title: 'How to buy a used car in PEI: a practical checklist',
    description: 'A PEI used-car checklist covering budget, vehicle history, inspection, test drive, financing and ownership paperwork.',
    category: 'Buying',
    lead: 'A good used-car search starts before the test drive. Use this checklist to compare vehicles on total cost, condition and fit for Island driving.',
    published: date, updated: date, readMinutes: 3,
    sections: [
      { heading: 'Start with the whole budget', paragraphs: ['Set a comfortable amount for the vehicle, then leave room for sales tax, registration, insurance, fuel, maintenance and possible repairs. If you plan to finance, compare the total amount paid over the loan with the payment amount. A lower payment can come from a longer term and cost more overall.', 'Decide which features are essential. For many Island drivers, that means enough room for daily passengers and gear, a reasonable commute fuel cost and tires suited to the season. An expensive feature that you rarely use can narrow the vehicles available within your budget.'] },
      { heading: 'Compare the listing with the actual vehicle', bullets: ['Confirm the year, trim, kilometres, VIN, price and included equipment.', 'Ask for service records and a vehicle history report when available; check for past damage, claims and ownership changes.', 'Look at tire condition, brake feel, lights, windows, climate controls, warning lights and visible rust.', 'Ask what inspection, reconditioning or warranty coverage comes with the sale, and get promises in writing.'] },
      { heading: 'Take a useful test drive', paragraphs: ['Drive on a route similar to your daily use: town streets, a higher-speed road and rougher pavement where safe. Try parking, acceleration, braking and turning. Listen for unusual sounds and check whether the seating position and visibility work for you.', 'A pre-purchase inspection by an independent mechanic can add useful information, particularly for an older or higher-kilometre vehicle. Ask before committing, and review any findings alongside the price.'] },
      { heading: 'Check paperwork before you sign', paragraphs: ['Confirm the written sale price, fees, financing terms and any trade allowance. If financing is involved, review the rate, term, amount financed and total cost of borrowing. Do not rely on a verbal payment quote alone.', 'PEI’s ownership-transfer guidance lists the signed vehicle permit, bill of sale, motor vehicle inspection form and proof of insurance for the buyer’s transfer. It says the buyer must transfer registration within seven days. Confirm the current requirements with Access PEI for your transaction.'] },
      { heading: 'Choose the next step', paragraphs: ['Shortlist two or three vehicles and compare them side by side. If none fit, tell us your budget, preferred body style and must-have features so we can watch for a suitable arrival. Inventory changes, and a focused request is more useful than settling for the first close match.'] },
    ],
    relatedPaths: [{ label: 'Shop all used vehicles', href: '/used' }, { label: 'Register a used car in PEI', href: '/guides/pei-used-car-registration-transfer' }, { label: 'Dealer versus Kijiji private sale', href: '/guides/dealer-vs-kijiji-used-car-pei' }, { label: 'Understand PEI MVI and pre-purchase inspections', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Tell us what you need', href: '/car-finder' }],
    sources: [{ label: 'PEI vehicle registration ownership transfers', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers' }, { label: 'FCAC: financing a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car.html' }],
  },
  {
    slug: 'used-suv-buying-guide-pei',
    title: 'Choosing a used SUV in PEI: space, cost and capability',
    description: 'Compare compact and larger used SUVs for PEI life, including cargo space, drivetrain, tires, fuel costs and test-drive checks.',
    category: 'Vehicle choice',
    lead: 'An SUV can work well for family trips, gear and changing weather, but the best size and drivetrain depend on how you actually drive.',
    published: date, updated: '2026-12-04', readMinutes: 2,
    sections: [
      { heading: 'Measure the space you need', paragraphs: ['Bring the things that are hard to judge from photos: a child seat, stroller, hockey bag, dog crate or the gear you carry most. Check rear-seat access, cargo-floor height and room behind the seats with passengers aboard. A larger SUV may add space but also bring higher purchase, fuel and tire costs.'] ,
      links: [{"label":"Compare used Taos and Tiguan for PEI","href":"/guides/used-taos-vs-tiguan-pei"},{"label":"Browse current Taos inventory","href":"/used-volkswagen-taos-pei"}],
    },
      { heading: 'Choose drivetrain for your routes', paragraphs: ['Front-wheel drive can suit many paved-road commutes. All-wheel drive may help with traction when surfaces are slippery, especially on rural routes and unplowed driveways. AWD does not shorten stopping distance; tire condition and careful driving remain important. Compare the actual tires fitted to each vehicle, not only the drivetrain badge.'] },
      { heading: 'Compare ownership costs', bullets: ['Compare price and kilometres against similarly equipped vehicles, not just the model name.', 'Check tire sizes and replacement cost; larger wheels can change the running budget.', 'Review service history, recalls and any remaining warranty terms.', 'Ask what comes with the vehicle: second tire set, keys, mats and cargo accessories.'] },
      { heading: 'Test the practical details', paragraphs: ['Check visibility from the driver’s seat, the height of the cargo opening and how easily the rear seats fold. On the road, notice ride comfort, noise and braking. If you regularly drive outside Charlottetown, include a stretch of highway in the test drive.', 'Our SUV inventory changes. Use the current listings below to compare actual vehicles, then ask about any feature that is not confirmed in the listing.'] },
    ],
    relatedPaths: [{ label: 'Browse used SUVs in PEI', href: '/used-suvs-pei' }, { label: 'Compare a sedan with a compact SUV', href: '/guides/used-sedan-vs-compact-suv-pei' }, { label: 'Compare AWD vehicles', href: '/used-awd-pei' }],
  },
  {
    slug: 'awd-vs-fwd-pei',
    title: 'AWD vs. FWD for PEI driving: what matters most?',
    description: 'A plain-language PEI guide to comparing all-wheel drive and front-wheel drive in a used vehicle, with tire and budget considerations.',
    category: 'Vehicle choice',
    lead: 'AWD is a useful feature for some Island drivers, but it is only one part of a winter-ready vehicle. Start with your roads, tires and budget.',
    published: date, updated: date, readMinutes: 2,
    sections: [
      { heading: 'What each system does', paragraphs: ['Front-wheel drive sends power to the front wheels. All-wheel drive can send power to more than one axle when the system calls for it. The behaviour varies by model, so check the specific vehicle and its owner’s manual rather than assuming every AWD badge works the same way.'] },
      { heading: 'Where AWD may help', paragraphs: ['Extra traction can help a vehicle get moving on loose or slippery surfaces. That can matter if your regular route includes a steep driveway, rural roads or frequent early-morning trips before roads are cleared. AWD does not replace appropriate tires or careful speed choices, and it does not guarantee better braking on ice.'] },
      { heading: 'Where FWD can make sense', paragraphs: ['If most of your driving is on maintained roads, a front-wheel-drive vehicle with suitable tires may meet your needs. It may also offer a wider selection at your price point. Compare the specific vehicles available rather than choosing by drivetrain alone.'] },
      { heading: 'Check the vehicle, not just the badge', bullets: ['Inspect tire type, tread condition and whether all four tires match the vehicle’s requirements.', 'Review maintenance records and ask whether drivetrain components have been serviced as recommended.', 'Price insurance, fuel and tires along with the purchase price.', 'Test drive on ordinary roads and ask how the vehicle behaves in the conditions you face.'] },
      { heading: 'A simple decision rule', paragraphs: ['Write down the conditions you drive through most often and the features you will use every week. Choose the vehicle that fits those needs and the full ownership budget. When in doubt, compare an AWD and FWD option in person and discuss tire choices before deciding.'] },
    ],
    relatedPaths: [{ label: 'Shop current AWD and 4WD', href: '/used-awd-pei' }, { label: 'Check a used car for PEI winter', href: '/guides/used-car-winter-readiness-pei' }, { label: 'Shop all used vehicles', href: '/used' }],
  },
  {
    slug: 'understanding-used-car-payments',
    title: 'Used-car payments in PEI: look beyond the biweekly number',
    description: 'Understand how price, down payment, interest rate and loan term affect a used-car payment and total borrowing cost in PEI.',
    category: 'Financing',
    lead: 'A payment only tells part of the story. Compare the vehicle price, amount financed, rate, term and total paid before you choose a loan.',
    published: date, updated: date, readMinutes: 2,
    sections: [
      { heading: 'What changes the payment?', paragraphs: ['The vehicle price, taxes and fees, down payment, trade equity, interest rate and loan length all affect your payment. Two offers with the same biweekly payment can have very different total costs if their loan terms differ.', 'Use the payment filter on our inventory page as a planning tool: enter an annual rate you want to model and a term. The estimate uses the vehicle price before taxes and fees, so it is not a financing offer or an approval.'] },
      { heading: 'Compare the total cost', paragraphs: ['Ask for the amount financed, annual percentage rate, payment schedule, term and total cost of borrowing in writing. If a longer term makes a vehicle appear affordable, check how much more interest you would pay. The Financial Consumer Agency of Canada warns that long terms can raise total cost and keep borrowers in negative equity longer.'] },
      { heading: 'Leave room in the monthly budget', bullets: ['Get an insurance quote for the specific vehicle.', 'Estimate fuel or charging, maintenance and tire costs.', 'Keep a repair buffer, especially for older vehicles.', 'Check whether optional products or warranties are included in the amount financed.'] },
      { heading: 'Before you apply', paragraphs: ['Know your preferred vehicle or price range, your realistic payment ceiling and the down payment you can use. Compare a few term lengths, and ask questions about anything unclear in the offer. Approval, rate and terms depend on the lender and your circumstances.', 'If you want to discuss options, send a financing inquiry. A team member can explain the next step without promising a rate or approval before a lender reviews an application.'] },
    ],
    relatedPaths: [{ label: 'Explore financing', href: '/finance' }, { label: 'Understand a financing-rate quote', href: '/guides/used-car-financing-rates-pei' }, { label: 'Shop by payment', href: '/used?payment=1' }],
    sources: [{ label: 'FCAC: financing a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car.html' }, { label: 'FCAC: financial risks when buying a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html' }],
  },
  {
    slug: 'financing-a-used-car-with-credit-challenges',
    title: 'Financing a used car with credit challenges in PEI',
    description: 'Practical steps for PEI drivers exploring used-car financing after credit setbacks, without promises of approval or a specific rate.',
    category: 'Financing',
    lead: 'A past credit setback does not define what you need from your next vehicle. A clear budget and complete information make the financing conversation more useful.',
    published: date, updated: date, readMinutes: 2,
    sections: [
      { heading: 'Start with a payment you can sustain', paragraphs: ['Work backward from your real household budget. Include insurance, fuel, maintenance and room for unexpected expenses. Decide on a payment ceiling before choosing a vehicle so the shopping process stays grounded in what you can manage.'] },
      { heading: 'Have the facts ready', bullets: ['Your current income and employment details.', 'Your housing and regular monthly expenses.', 'Any down payment or trade-in you plan to use.', 'The vehicle or price range you want to explore.'] },
      { heading: 'Ask to see the full terms', paragraphs: ['A lender may evaluate credit history, income, existing obligations, the vehicle and other factors. The result can vary, so avoid assuming an advertised payment or rate applies to you. Review the amount financed, rate, term, fees and total cost before signing.', 'A longer loan may reduce the regular payment while increasing total interest and the time you owe more than the vehicle is worth. Compare options and ask what changes if you choose a less expensive vehicle or a larger down payment.'] },
      { heading: 'Take the next step at your pace', paragraphs: ['Our financing page explains the current inquiry process. If a secure credit application is available there, use that dedicated form for sensitive financial details. General contact forms are for a conversation about your needs and should not include a social insurance number or banking information. Financing remains subject to lender approval.'] },
    ],
    relatedPaths: [{ label: 'Explore financing', href: '/finance' }, { label: 'Understand a financing-rate quote', href: '/guides/used-car-financing-rates-pei' }, { label: 'Find a vehicle', href: '/used' }],
    sources: [{ label: 'FCAC: car financing options', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/financing-options.html' }, { label: 'FCAC: financial risks when buying a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html' }],
  },
  {
    slug: 'trade-in-equity-explained',
    title: 'Trading in a car in PEI: understand your equity first',
    description: 'Learn how to compare a PEI trade-in offer with your loan payout and what positive or negative equity means for your next vehicle.',
    category: 'Trade-in',
    lead: 'Before using your current vehicle toward the next one, compare its trade value with what you still owe. That difference can change your next loan.',
    published: date, updated: '2026-12-04', readMinutes: 2,
    sections: [
      { heading: 'Find your current loan payout', paragraphs: ['Ask your lender for a current payout amount, including the date through which it is valid. A regular account balance may not be the final payout figure. If you own the vehicle outright, you can skip this step.'] ,
      links: [{"label":"Check a used vehicle for a lien in PEI","href":"/guides/used-car-lien-check-pei"}],
    },
      { heading: 'Compare payout with trade value', paragraphs: ['If the trade allowance is higher than the payout, the difference is positive equity that may help with the next purchase. If the payout is higher, the difference is negative equity. For example, a $16,000 payout against a $13,000 trade allowance leaves a $3,000 shortfall before any other costs.', 'Rolling that shortfall into a new loan can increase the amount financed and interest paid. The Financial Consumer Agency of Canada recommends understanding this risk before trading.'] },
      { heading: 'Get a useful appraisal', bullets: ['Share the year, make, model, trim, kilometres and VIN.', 'Describe condition honestly, including damage, warning lights and tire wear.', 'Gather service history, keys and information on accessories.', 'Ask for the written trade allowance and the complete price of the next vehicle separately.'] },
      { heading: 'Compare the whole deal', paragraphs: ['Look at the next vehicle’s price, any trade allowance, loan payout, taxes and fees, amount financed and total borrowing cost together. A high trade number alone does not tell you whether the overall deal fits your budget. If you want an appraisal, send the vehicle details and we can begin the conversation.'] },
    ],
    relatedPaths: [{ label: 'Start a trade-in inquiry', href: '/trade' }, { label: 'Browse current inventory', href: '/used' }],
    sources: [{ label: 'FCAC: financial risks when buying a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html' }],
  },
  {
    slug: 'high-kilometre-used-car-pei',
    title: 'Buying a high-kilometre used car in PEI: what to check',
    description: 'A practical PEI checklist for evaluating higher-kilometre used cars, including service records, inspection, test drive and ownership costs.',
    category: 'Buying',
    lead: 'Kilometres are one clue about a used vehicle, not a verdict. Condition, maintenance and the way you will use the car deserve a closer look.',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Compare age, kilometres and maintenance together', paragraphs: ['A high odometer reading can reflect long highway trips, frequent short trips or a mix of both. The number alone does not show how the vehicle was maintained. Compare the kilometres with the vehicle’s age, service records, condition and asking price. A newer high-kilometre vehicle and an older low-kilometre vehicle can present different costs and risks.', 'Ask for dated maintenance records and check whether major services recommended for that model have been completed. An oil-change history is useful, but also look for records for brakes, tires, fluids and repairs. Gaps are a reason to ask questions rather than assume work was done.'] ,
      links: [{"label":"Compare used-car warranty terms","href":"/guides/used-car-warranty-pei"}],
    },
      { heading: 'Inspect the systems you will rely on', paragraphs: ['Look at tires, brakes, steering feel, suspension noise, fluid leaks, warning lights and visible corrosion. On PEI, ask about the current motor vehicle inspection and request the report when available. A provincial inspection checks safety items; it does not replace an independent pre-purchase inspection focused on the vehicle’s overall mechanical condition.'], bullets: ['Check the tire date, tread and whether all four tires match the vehicle’s needs.', 'Test every seat belt, light, window, climate control and feature you expect to use.', 'Compare the VIN on the vehicle with its paperwork and any history report.', 'Ask a mechanic to explain which findings need immediate work and which can be planned.'] },
      { heading: 'Make the test drive count', paragraphs: ['Drive long enough for the vehicle to reach normal operating temperature. Try gentle and firm braking in a safe place, turning at low speed, parking and a stretch of highway if that reflects your normal route. Pay attention to vibrations, pulling, unexpected noises and how the transmission behaves. Do not diagnose a problem from a sound alone; write it down for a qualified mechanic to assess.', 'The federal Office of Consumer Affairs recommends checking vehicle history, recalls, an independent inspection and a test drive before buying a used vehicle.'] },
      { heading: 'Budget for the next year, not only purchase day', paragraphs: ['Ask what maintenance is coming due and get estimates for any visible wear. Insurance, tires and repairs can change the true affordability of a low asking price. If financing, consider whether the loan term makes sense for the vehicle’s age and your expected ownership period.', 'A useful comparison is the amount you would spend over the first year: purchase costs plus expected maintenance, insurance and fuel. The cheapest listing may not be the least expensive vehicle to own.'] },
      { heading: 'When to walk away or ask for more detail', paragraphs: ['If the seller cannot answer important questions, the paperwork does not match, or an inspection finds costs beyond your budget, keep looking. If the vehicle passes your checks, document any agreed repairs or included coverage in the written sale terms. Use the current DrivePEI listings as a starting point and ask about the exact vehicle you are considering.'] },
    ],
    relatedPaths: [{ label: 'Shop current used vehicles', href: '/used' }, { label: 'PEI buying checklist', href: '/guides/buying-a-used-car-in-pei' }, { label: 'MVI versus a pre-purchase inspection', href: '/guides/pei-mvi-vs-prepurchase-inspection' }],
    sources: [{ label: 'Government of Canada: buying or leasing a vehicle', href: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/buying-or-leasing-vehicle' }, { label: 'PEI motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }],
  },
  {
    slug: 'read-a-vehicle-history-report',
    title: 'How to read a used-car history report in PEI',
    description: 'Learn what to compare in a vehicle history report: VIN, registration, damage, service, odometer, recalls and liens.',
    category: 'Buying',
    lead: 'A history report helps you ask better questions. Read it alongside service records, the vehicle itself and an inspection; no single report tells the whole story.',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Start by matching the VIN', paragraphs: ['Check that the 17-character VIN on the report matches the vehicle and sale paperwork. Then confirm the year, make, model and trim. If anything differs, stop and resolve it before relying on the report. The report is only useful if it describes the vehicle you are actually buying.'] ,
      links: [{"label":"Check a used vehicle for a lien in PEI","href":"/guides/used-car-lien-check-pei"}],
    },
      { heading: 'Read the timeline, not just a summary badge', paragraphs: ['Look at registration locations and dates, reported odometer readings, service entries and damage events in order. A steady progression of recorded kilometres can be reassuring, while a large gap simply tells you to ask for more records. A damage entry calls for details about what happened, what was repaired and whether documentation is available; it does not automatically settle the purchase decision.', 'Compare service entries with invoices or the maintenance booklet. Some work may be absent from a report because the repairer did not provide data to that report provider. A blank history should not be described as proof that the car has never been damaged.'] },
      { heading: 'Check recalls and liens separately', paragraphs: ['Use Transport Canada’s recall information and ask whether outstanding safety work has been completed for the vehicle. Also find out whether a lien search is included in the particular report you received. CARFAX Canada distinguishes between its history-only report and its history-plus-lien-check product. The federal consumer agency advises checking for liens before buying a used car.', 'If the vehicle has an outstanding loan, ask how the payout and lien discharge will be handled in writing. Do not assume a history report alone has resolved that question.'] },
      { heading: 'Pair the report with a physical inspection', paragraphs: ['Bring any concerning entries to a qualified independent mechanic. Ask the mechanic to inspect the areas tied to reported repairs as well as ordinary wear items. PEI’s motor vehicle inspection is a safety assessment with defined items; an independent pre-purchase assessment can address your broader questions about condition and likely maintenance.', 'For example, if a report shows front-end damage, ask for repair documentation and have the relevant structure, alignment and parts inspected. This is an illustrative question to ask, not a diagnosis of any listed vehicle.'] },
      { heading: 'Questions to send before viewing', bullets: ['May I see the full report and its issue date?', 'Are service invoices or inspection reports available?', 'Was any reported damage repaired, and can I see the records?', 'Does this report include a current lien check?', 'Are there open recalls or upcoming maintenance items?'] },
    ],
    relatedPaths: [{ label: 'Shop used vehicles', href: '/used' }, { label: 'Ask us to find a vehicle', href: '/car-finder' }],
    sources: [{ label: 'Government of Canada: buying a used vehicle', href: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/buying-or-leasing-vehicle' }, { label: 'FCAC: risks associated with car liens', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks-car-liens.html' }, { label: 'Transport Canada vehicle recalls', href: 'https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats' }, { label: 'CARFAX Canada report types', href: 'https://support.carfax.ca/en/support/solutions/articles/17000107576' }],
  },
  {
    slug: 'used-car-test-drive-checklist-pei',
    title: 'A useful used-car test drive on PEI: what to bring and try',
    description: 'Plan a used-car test drive in PEI with a route, checklist and questions about fit, condition, inspection and paperwork.',
    category: 'Buying',
    lead: 'A short loop around the block may not tell you whether a vehicle fits your daily routine. Plan a route and bring the things you will actually carry.',
    published: '2026-09-26', updated: '2026-09-26', readMinutes: 4,
    sections: [
      { heading: 'Before you leave home', paragraphs: ['Book a viewing and confirm the vehicle is still available. Bring your driver’s licence, a written shortlist of must-have features, a phone to note questions and any gear that affects the fit: a child seat, stroller, mobility aid, sports bag or dog crate. If another regular driver will use the vehicle, ask whether they can try the seating and controls too.', 'Ask whether the vehicle can be driven on a route with town streets and a higher-speed road. The route should reflect how you will use it and follow the seller’s instructions. Do not test hazardous conditions or put anyone at risk to evaluate traction.'] },
      { heading: 'Do a walkaround before starting', paragraphs: ['Look for differences in tire wear, visible rust, glass damage and body-panel alignment. Check lights, windows, mirrors, seat belts and the controls you care about. Note any warning lights at startup and ask when the vehicle was last inspected. These are observations to discuss, not a substitute for a mechanic’s assessment.', 'Try loading the cargo area and adjusting the seats. A vehicle can look spacious in photos but be awkward for your particular gear or passengers.'] },
      { heading: 'Drive the routes that matter to you', paragraphs: ['On a safe route, notice steering response, ride comfort, brake feel, visibility, noise and how the transmission changes gears. Include a few turns, parking and, if appropriate, a higher-speed stretch. Pay attention after the vehicle warms up as well as at the beginning. If you hear or feel something unusual, describe it plainly and ask a qualified technician to investigate.', 'For an SUV or AWD vehicle, compare the cabin, tires and driving position with a front-wheel-drive alternative if both are on your shortlist. The badge alone cannot tell you whether the vehicle is the best fit.'] },
      { heading: 'After the drive', bullets: ['Write down what you liked, what felt awkward and every unanswered question.', 'Compare the VIN, kilometres, price and equipment with the listing.', 'Ask for the history and service information available for that specific vehicle.', 'Arrange an independent pre-purchase inspection if you need more confidence about condition.', 'Review written sale and financing terms before deciding.'] },
      { heading: 'A simple way to compare two vehicles', paragraphs: ['Score each on fit for your passengers and gear, comfort on your normal route, visible condition, total cost and any inspection findings. Do the comparison soon after both drives while the details are fresh. The federal Office of Consumer Affairs recommends a test drive and independent inspection as part of used-vehicle research.'] },
    ],
    relatedPaths: [{ label: 'Browse current inventory', href: '/used' }, { label: 'Used SUV buying guide', href: '/guides/used-suv-buying-guide-pei' }],
    sources: [{ label: 'Government of Canada: buying a used vehicle', href: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/buying-or-leasing-vehicle' }, { label: 'PEI motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }],
  },
  {
    slug: 'compare-used-car-financing-offers',
    title: 'How to compare two used-car financing offers in PEI',
    description: 'Compare used-car loan offers by amount financed, annual rate, term, total cost and optional products instead of payment alone.',
    category: 'Financing',
    lead: 'Two loan offers can have similar payments but very different total costs. Put the written numbers side by side before deciding.',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Make sure the vehicle deal is the same', paragraphs: ['Start with the same vehicle price, taxes and fees, trade allowance and down payment. If one offer includes optional products and the other does not, separate those amounts first. Otherwise you are comparing two different purchases rather than two ways to finance the same one.', 'Write down the amount financed for each offer. This is the principal on which borrowing costs are based. Ask for a breakdown if the number is higher than you expected.'] ,
      links: [{"label":"Compare used-car warranty terms","href":"/guides/used-car-warranty-pei"}],
    },
      { heading: 'Put the borrowing terms in one table', bullets: ['Amount financed and any down payment or trade equity.', 'Annual percentage rate and whether the rate can change.', 'Term in months and payment frequency.', 'Total of all payments and total cost of borrowing.', 'Fees, optional products and any conditions about early repayment.'] },
      { heading: 'Why payment alone can mislead', paragraphs: ['For an illustration, imagine the same $20,000 amount financed at a hypothetical 8% annual rate. A 48-month term has a higher regular payment than a 72-month term, but fewer months of interest. The exact payments depend on the loan calculation and contract, so use the written disclosure or a calculator for real offers. The point is to compare the total paid, not choose by the smallest periodic number.', 'The Financial Consumer Agency of Canada warns that longer terms can increase total interest and extend the period of negative equity. That matters if you may need to sell or trade the vehicle before the loan is paid off.'] },
      { heading: 'Ask about what is optional', paragraphs: ['Extended warranties, protection plans and other add-ons can change the amount financed. Ask what each product costs, whether it is optional, what it covers and whether you can review the terms before agreeing. Compare the financing offer both with and without optional products so the underlying loan remains clear.', 'If the offers are from different lenders, check each lender’s written terms instead of assuming the same rules apply. Keep copies of the documents you review.'] },
      { heading: 'Choose a loan that fits the vehicle and your budget', paragraphs: ['Leave room for insurance, fuel, tires and maintenance after the loan payment. A shorter term may lower borrowing cost but only helps if its payment is comfortable. If neither offer works, consider a lower-priced vehicle, different down payment or more time to save. Approval and actual terms depend on the lender’s review.', 'DrivePEI’s payment filter is only an estimate based on a shopper-entered rate and vehicle price before taxes and fees. Request written financing terms for an actual decision.'] },
    ],
    relatedPaths: [{ label: 'How a rate changes a payment', href: '/guides/used-car-financing-rates-pei' }, { label: 'Explore financing', href: '/finance' }, { label: 'Shop by payment estimate', href: '/used?payment=1' }],
    sources: [{ label: 'FCAC: financing a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car.html' }, { label: 'FCAC: financial risks when buying a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html' }],
  },
  {
    slug: 'used-volkswagen-checklist-pei',
    title: 'Used Volkswagen in PEI: what to check before you buy',
    description: 'A model-neutral checklist for comparing used Volkswagen cars and SUVs in PEI, including trim, service history, tires and a practical test drive.',
    category: 'Vehicle choice',
    lead: 'There can be a big difference between two Volkswagens with the same model name. Start with the exact year, trim and condition of the vehicle in front of you.',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Confirm which vehicle you are comparing', paragraphs: ['Open the listing and note the VIN, stock number, year, model, trim, kilometres and asking price. Equipment can vary by year and trim, and a badge or photo may not prove a feature is installed. Ask about the specific vehicle if heated seats, driver assistance, towing equipment or a second tire set matters to you.', 'Compare several live listings with similar kilometres and equipment. A lower asking price can reflect different age, condition or features, so a quick price-only comparison can be misleading.'] ,
      links: [{"label":"Browse current Taos inventory","href":"/used-volkswagen-taos-pei"},{"label":"Browse current Jetta and GLI inventory","href":"/used-volkswagen-jetta-pei"}],
    },
      { heading: 'Review maintenance and condition', paragraphs: ['Ask for available service records and whether recommended maintenance for that model and year has been completed. Check tires, brakes, warning lights, visible corrosion and the condition of the interior. If an all-wheel-drive vehicle is on your list, ask about the maintenance history of its drivetrain and the tires fitted to it.', 'A vehicle history report can help you ask better questions about ownership, reported damage and recorded kilometres. It does not show every repair. An independent pre-purchase inspection can add a separate assessment of the actual vehicle.'] },
      { heading: 'Test it for your Island routine', paragraphs: ['Try the seating position, controls and visibility before driving. On a safe route similar to your commute, note how the vehicle accelerates, brakes, turns and rides over ordinary pavement. Bring the cargo or child seat you regularly use; a compact car and a larger SUV may suit very different routines.', 'If winter traction is a concern, compare the condition and type of tires as well as the drivetrain. AWD can help a vehicle get moving on slippery surfaces, but it does not replace appropriate tires or shorten stopping distance on ice.'] },
      { heading: 'Ask for the complete written deal', bullets: ['Confirm the current asking price, applicable taxes, fees and any optional products.', 'Ask what inspection, reconditioning or warranty information is available for this VIN.', 'If financing, compare the rate, term, amount financed and total cost of borrowing.', 'Confirm availability and book a viewing before travelling to see it.'] },
    ],
    relatedPaths: [{"label": "Compare a used Tiguan with Atlas-family SUVs", "href": "/guides/used-tiguan-vs-atlas-pei"}, { label: 'Shop used Volkswagen in PEI', href: '/used-volkswagen-pei' }, { label: 'Compare current Tiguans', href: '/used-volkswagen-tiguan-pei' }, { label: 'Compare Atlas-family SUVs', href: '/used-volkswagen-atlas-pei' }, { label: 'Read the vehicle-history guide', href: '/guides/read-a-vehicle-history-report' }],
  },
  {
    slug: 'questions-to-ask-about-used-car-listing-pei',
    title: 'Questions to ask about a used-car listing before visiting',
    description: 'A short list of specific questions to ask about a used car in PEI before you book a viewing or test drive.',
    category: 'Buying',
    lead: 'A useful first message can save you a trip and make the eventual test drive more productive. Ask about the exact car, then follow up on anything the listing cannot confirm.',
    published: '2026-09-26', updated: '2026-09-26', readMinutes: 3,
    sections: [
      { heading: 'Start with identity and availability', paragraphs: ['Copy the VIN or stock number from the listing and ask whether that specific vehicle is still available. Confirm the advertised year, trim, kilometres and asking price. Inventory moves quickly, and similar vehicles can have different equipment or condition.', 'If a must-have feature is not clearly listed, ask for a photo or a direct confirmation. A generic model description is not enough to verify equipment on one used vehicle.'] },
      { heading: 'Ask what is known about its history', bullets: ['Is a current vehicle history report available, and does it include a lien check?', 'Are maintenance records or recent repair invoices available?', 'When was the vehicle last inspected, and can I review the inspection information?', 'Are there any known issues or upcoming maintenance items I should budget for?', 'Which tires, keys and accessories come with this vehicle?'] },
      { heading: 'Plan the visit around your needs', paragraphs: ['Ask whether you can drive a route that reflects your normal use and whether an independent pre-purchase inspection can be arranged. If you need room for a child seat, sports gear or mobility equipment, mention it before the appointment so you can check the fit.', 'For a trade-in, bring its year, make, model, kilometres and any loan payout information. Ask for the trade allowance and the purchase price as separate written figures so you can compare the whole transaction.'] },
      { heading: 'A message you can adapt', paragraphs: ['“I am interested in the vehicle with VIN [VIN]. Is it available to view? Could you confirm the price, kilometres and included tires, and tell me what history and inspection information is available? I would like to book a test drive and ask about an independent inspection.” Replace the bracketed VIN with the one on the listing and add your own priorities.', 'Avoid putting a social insurance number, banking details or full credit history in a general inquiry. Use a dedicated secure application if you choose to apply for financing.'] },
    ],
    relatedPaths: [{ label: 'Browse current vehicles', href: '/used' }, { label: 'Read the test-drive checklist', href: '/guides/used-car-test-drive-checklist-pei' }, { label: 'Understand the PEI inspection options', href: '/guides/pei-mvi-vs-prepurchase-inspection' }],
  },
  {
    slug: 'used-sedan-vs-compact-suv-pei',
    title: 'Used sedan or compact SUV for PEI? Compare the real trade-offs',
    description: 'Choose between a used sedan and compact SUV in PEI by comparing space, parking, fuel use, tires and the cost of the specific vehicles on your shortlist.',
    category: 'Vehicle choice',
    lead: 'The better body style is the one that fits your passengers, gear and routes without stretching your ownership budget. Compare two actual vehicles before deciding that an SUV or sedan is automatically the answer.',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Start with a week of ordinary driving', paragraphs: ['Write down who rides with you most days, what you carry and where you park. A sedan may make town parking and a solo commute easy. A compact SUV may offer a higher cargo opening and more flexible space for a stroller, sports bag or dog crate. Those are possibilities, not guarantees: measure the particular vehicles you are considering.', 'Bring the largest item you regularly carry to a viewing. Check the opening as well as the stated cargo volume. Try the rear seat with the front seat set for your usual driver, then see how much cargo room remains with passengers aboard.'] ,
      links: [{"label":"Browse current Jetta and GLI inventory","href":"/used-volkswagen-jetta-pei"},{"label":"Browse current Taos inventory","href":"/used-volkswagen-taos-pei"}],
    },
      { heading: 'Compare fuel with a number you can use', paragraphs: ['Look up the exact model year and drivetrain in Natural Resources Canada’s fuel consumption ratings tool. Ratings are standardized comparisons, while your result will vary with weather, route and driving style. Do not compare a manufacturer’s best-case number for one vehicle with a real-world number for another.', 'As an example of the arithmetic, a 2 L/100 km difference over 15,000 km is 300 litres in a year. Multiply that difference by the fuel price you expect to pay, then weigh it against each vehicle’s purchase price and condition. The smaller car is not necessarily the cheaper purchase or the better maintained one.'] },
      { heading: 'Check tires, visibility and winter fit', paragraphs: ['Sit in both vehicles and check sightlines when turning, backing up and parking. A higher seating position can feel helpful, but mirror placement, window shape and cameras differ by model. Compare the tires fitted to each vehicle and the cost of a suitable winter set; an AWD badge is not a substitute for tires in good condition.', 'If your driveway or rural route is frequently difficult in winter, compare a suitable AWD option with the sedan you like. If most trips are on maintained roads, also consider a front-wheel-drive option with appropriate tires. Test both on the roads you use when conditions are safe.'] },
      { heading: 'Price the actual pair, not the category', bullets: ['Put asking price, kilometres, condition and available service records in the same comparison.', 'Get insurance quotes for the two VINs and check the cost and size of replacement tires.', 'Ask which keys, tire sets and accessories come with each vehicle.', 'Review the written total purchase and financing cost, including applicable taxes and fees.'] },
      { heading: 'Make a short list that can change', paragraphs: ['Start with one sedan and one compact SUV that are currently listed, then ask about anything the listing does not establish. If neither fits, send your budget, must-have features and timeline through Car Finder. A useful shortlist can change as vehicles arrive and sell.'] },
    ],
    relatedPaths: [{ label: 'Compare current used vehicles', href: '/used' }, { label: 'Browse used SUVs in PEI', href: '/used-suvs-pei' }, { label: 'Read the AWD versus FWD guide', href: '/guides/awd-vs-fwd-pei' }],
    sources: [{ label: 'Natural Resources Canada fuel consumption ratings search', href: 'https://fcr-ccc.nrcan-rncan.gc.ca/en/Search' }],
  },
  {
    slug: 'used-car-winter-readiness-pei',
    title: 'Is a used car ready for a PEI winter? What to check',
    description: 'A practical PEI winter-readiness check for a used vehicle: tires, visibility, heating, starting, underbody condition and inspection records.',
    category: 'Buying',
    lead: 'A drivetrain badge does not tell you whether a used vehicle is ready for a cold, wet Island commute. Check the equipment and condition of the exact vehicle you plan to buy.',
    published: '2026-09-26', updated: '2026-09-26', readMinutes: 4,
    sections: [
      { heading: 'Ask about the tires actually included', paragraphs: ['Confirm whether the vehicle comes with one tire set or two. Read the tire sidewall, check tread and visible wear, and ask about tire age and storage. The PEI government recommends four matching winter tires between November and April and points drivers to the mountain-and-snowflake symbol. That guidance is different from assuming every used car already includes winter tires.', 'If the listing mentions AWD, still inspect all four tires. Ask whether the tire sizes and types match the vehicle’s requirements. Budget for a suitable winter set if one is not part of the sale.'] },
      { heading: 'Try visibility and comfort controls', paragraphs: ['Turn on the heat, front and rear defrosters, fan speeds, wipers, washers, lights and heated mirrors or seats if advertised. Check that the windshield clears and that the wipers do not streak. Ask to confirm any feature that matters to you on the actual trim rather than assuming it from a model name.', 'PEI’s winter-driving guidance also recommends winter-rated washer fluid and a winter check by an authorized mechanic. A working cabin heater and clear glass matter on dark, wet commutes as much as on snowy days.'] },
      { heading: 'Look below the shiny paint', paragraphs: ['With safe access and adequate light, look for visible corrosion around wheel arches, door bottoms and the underbody. Ask a qualified mechanic to assess structural areas, brake lines, exhaust components and any areas you cannot inspect safely. Road salt and moisture can affect vehicles over time; surface marks and serious corrosion are different questions that require an in-person assessment.', 'Request available service and repair records. Ask what was done at the last motor vehicle inspection and whether any recommended work remains. An inspection sticker is useful information but does not tell you the future cost of every wear item.'] },
      { heading: 'Check starting and stopping', paragraphs: ['Ask how the vehicle starts after sitting, and have a mechanic assess the battery and charging system if there is any concern. On a safe test drive, notice braking, steering, warning lights and unusual sounds. Do not test traction by driving into unsafe weather or deliberately losing grip.', 'If you regularly leave before roads are cleared, describe that route when asking about vehicles. Your choice may depend on tires, ground clearance, visibility and your ability to delay a trip in poor conditions, as well as drivetrain.'] },
      { heading: 'Turn the check into a written question', paragraphs: ['For a vehicle you like, ask: “Which tires and wheels are included, when was it last inspected, and can I see the inspection and maintenance information?” Then arrange an independent pre-purchase inspection if you need a broader condition assessment. Use the results to compare the vehicle’s asking price with the work it may need.'] },
    ],
    relatedPaths: [{ label: 'See current AWD and 4WD vehicles', href: '/used-awd-pei' }, { label: 'Choose winter tires in PEI', href: '/guides/winter-tires-pei-used-car' }, { label: 'Understand PEI MVI versus a pre-purchase inspection', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Ask us to watch for a suitable vehicle', href: '/car-finder' }],
    sources: [{ label: 'PEI government winter driving guidance', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/winter-driving' }, { label: 'PEI government motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }, { label: 'PEI highway winter operations and road salt', href: 'https://www.princeedwardisland.ca/en/news/frequently-asked-questions-winter-operations-at-highway-maintenance' }],
  },
  {
    slug: 'pei-mvi-vs-prepurchase-inspection',
    title: 'PEI MVI versus a pre-purchase inspection: why ask for both?',
    description: 'Understand what PEI’s annual motor vehicle inspection checks and how an independent pre-purchase inspection can inform a used-car decision.',
    category: 'Buying',
    lead: 'An MVI answers a safety-standard question at a point in time. A pre-purchase inspection can help you ask a broader question: what is the condition of this particular used vehicle, and what work may be coming?',
    published: '2026-09-26', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'What PEI’s annual MVI covers', paragraphs: ['PEI says a vehicle must pass an annual inspection by a provincially licensed technician before registration renewal. For private passenger vehicles, the published checklist includes brakes, steering, suspension, tires and wheels, lights, glazing, body components, frame and cross members, seat belts and other safety-related systems. The technician records the result and places a sticker showing approval, rejection or unsafe status.', 'Ask for the current inspection report and check the sticker and date against the vehicle you are viewing. Confirm the VIN on the vehicle and paperwork match. A current pass is valuable evidence about the inspected items at that time; it is not a promise that every part will remain trouble-free.'] ,
      links: [{"label":"Compare used-car warranty terms","href":"/guides/used-car-warranty-pei"},{"label":"Buying in NB or NS and bringing a car to PEI","href":"/guides/buy-used-car-out-of-province-pei"}],
    },
      { heading: 'What a separate mechanic can add', paragraphs: ['Before committing to a used vehicle, you can ask an independent mechanic to review its condition with your buying questions in mind. The scope may include visible leaks, wear, corrosion, diagnostic codes, tires and brakes, past repairs and maintenance likely to be due soon. Discuss the scope and fee with the mechanic first; a pre-purchase assessment is not the same document as the provincial MVI.', 'Give the mechanic the listing, VIN, available history report and any concerns from the test drive. For example, a recorded collision can prompt a closer look at repair areas, and uneven tire wear can prompt questions about alignment or suspension. A report can identify questions and likely costs, but no inspection can guarantee future reliability.'] },
      { heading: 'Arrange it before making a final commitment', bullets: ['Ask whether the seller will allow an independent inspection and how the vehicle will get to the shop.', 'Choose a mechanic qualified for the type of vehicle, especially if it has a hybrid or other specialized system.', 'Ask for written findings that separate immediate safety concerns from routine future maintenance.', 'Request estimates for significant repairs and compare them with the asking price and your budget.'] },
      { heading: 'Use the findings in the whole decision', paragraphs: ['One minor maintenance item may be manageable; several expensive or unresolved findings may change the value of the vehicle for you. Ask what work the seller will complete and get any agreement in writing. If you are financing, remember that repairs, tires and insurance come out of the same household budget as the payment.', 'If the report raises a serious safety concern or the information you need is unavailable, pause the purchase and get a professional explanation. There are other used vehicles to compare.'] },
    ],
    relatedPaths: [{"label": "Inspect a used pickup before buying", "href": "/guides/used-truck-inspection-checklist-pei"}, { label: 'Browse vehicles with VIN-specific details', href: '/used' }, { label: 'Use the PEI test-drive checklist', href: '/guides/used-car-test-drive-checklist-pei' }, { label: 'Read about vehicle history reports', href: '/guides/read-a-vehicle-history-report' }],
    sources: [{ label: 'PEI government motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }],
  },
  {
    slug: 'buying-a-used-hybrid-in-pei',
    title: 'Buying a used hybrid in PEI: compare savings and condition',
    description: 'Compare a used hybrid with a gasoline vehicle in PEI using model-year fuel ratings, your annual driving, service history and a vehicle-specific inspection.',
    category: 'Vehicle choice',
    lead: 'A hybrid can be a good fit, but the badge alone cannot tell you its fuel cost or condition. Compare the exact model year with a gasoline alternative and inspect the vehicle you may buy.',
    published: '2026-09-26', updated: '2026-09-26', readMinutes: 4,
    sections: [
      { heading: 'Know which type of hybrid you are viewing', paragraphs: ['A conventional hybrid uses a gasoline engine and electric drive system without a charging plug. A plug-in hybrid has a charging port and can use electricity from an external source. Confirm the exact vehicle type, trim and equipment from its VIN and documentation; a model name or listing label may not answer every question.', 'Your routine matters. A driver who can charge a plug-in model regularly may have a different cost comparison from someone who cannot. For a conventional hybrid, compare its gasoline consumption with a similarly sized gasoline vehicle that also meets your space and route needs.'] },
      { heading: 'Use ratings as a comparison, then do your own arithmetic', paragraphs: ['Natural Resources Canada’s search tool lets you compare fuel consumption by model year and vehicle type. Use the exact drivetrain and year where possible. Published ratings are standardized estimates, and actual use changes with weather, trip length, speed and vehicle condition.', 'For example, a 2 L/100 km difference over 18,000 km equals 360 litres a year. Multiply that by an expected fuel price to estimate the annual difference, then compare purchase price, insurance, tires and maintenance. Do not treat a fuel saving as a guarantee that one used vehicle is the better buy.'] },
      { heading: 'Inspect the hybrid-specific questions', bullets: ['Ask for maintenance records and any documentation for the hybrid system and battery.', 'Ask whether any warning lights or diagnostic trouble codes are present or were recently cleared.', 'Have a qualified technician check the vehicle, including its hybrid system, before making a final decision.', 'Check the exact warranty terms and whether any coverage transfers to a later owner.', 'Use the VIN to check for applicable recalls and ask whether required work is complete.'] },
      { heading: 'Compare the whole vehicle', paragraphs: ['A hybrid still has tires, brakes, suspension, bodywork and interior wear to assess. Review the history report, try the seating and cargo space, and take a safe test drive that resembles your daily route. If you are looking at an AWD hybrid, check the tires and drivetrain details just as you would on any other AWD vehicle.', 'When a used hybrid and a gasoline alternative are close in price, condition may decide the better purchase. Ask for the written total price and the work each vehicle may need. If no current hybrid fits, use Car Finder to describe the body style, budget and timeline you want.'] },
    ],
    relatedPaths: [{ label: 'Shop all current used vehicles', href: '/used' }, { label: 'Compare sedan and compact SUV choices', href: '/guides/used-sedan-vs-compact-suv-pei' }, { label: 'Tell us the hybrid you want', href: '/car-finder' }],
    sources: [{ label: 'Natural Resources Canada fuel consumption ratings search', href: 'https://fcr-ccc.nrcan-rncan.gc.ca/en/Search' }, { label: 'Natural Resources Canada fuel consumption testing', href: 'https://natural-resources.canada.ca/energy-efficiency/transportation-energy-efficiency/fuel-consumption-testing' }, { label: 'Transport Canada recall lookup guidance', href: 'https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats/importance-having-recalled-vehicles-repaired' }],
  },
  {
    slug: 'used-subaru-buying-checklist-pei',
    title: 'Buying a used Subaru in PEI: a vehicle-by-vehicle checklist',
    description: 'Compare a used Subaru in PEI by model fit, year-specific maintenance, tires, history, inspection and the exact vehicle rather than the badge alone.',
    category: 'Vehicle choice',
    lead: 'Subaru searches can lead to very different cars. Use the exact year, model, trim and VIN to decide whether a particular vehicle fits your Island driving and budget.',
    published: '2026-10-04', updated: '2026-10-04', readMinutes: 5,
    sections: [
      { heading: 'Choose the job before the model', paragraphs: ['An Impreza, Forester and Outback can answer different passenger, cargo and parking needs. Write down what you regularly carry, the roads you use and the space you can park in. Then test the actual seating position, rear-seat access and cargo opening. Model names alone do not tell you how a specific used vehicle has been equipped or cared for.', 'If you are looking for a particular Subaru model in PEI, check the live inventory rather than assuming it is available. A vehicle page gives you a VIN and current listed details; a Car Finder request is a better route when the model or price range you want is absent. DrivePEI brings together changing used inventory across makes.'] },
      { heading: 'Verify drivetrain, tires and equipment on the VIN', paragraphs: ['Do not assume every Subaru has the same drivetrain or driver-assistance equipment. Confirm the year, trim and listed features against the vehicle and its documentation. If traction is important, check the tires installed now: their size, type, age, wear and whether the set meets the owner manual’s requirements. Ask a qualified technician about a mismatch or unusual wear rather than guessing from a photo.', 'For a PEI winter, compare tire condition and visibility alongside drivetrain. AWD may help a car get moving on a slippery surface, but it does not substitute for suitable tires or reduce the distance needed to stop on ice. Try the vehicle on a safe route similar to your ordinary driving.'] },
      { heading: 'Match service records to the correct model year', paragraphs: ['Ask for dated records showing the work performed and the kilometres at each visit. Look beyond oil changes to tires, brakes, fluids, warning-light repairs and any work recommended for that model and year. Subaru Canada provides a maintenance guide that can be filtered by year, model, trim and kilometres; use it to form questions, then compare the answers with the records for this VIN.', 'A missing record is a question to resolve, not proof that maintenance was skipped. If the vehicle has higher kilometres or incomplete history, an independent inspection can help you understand its present condition and likely near-term work.'] },
      { heading: 'Check history, recalls and the vehicle in person', paragraphs: ['Compare the VIN on the listing, vehicle and paperwork. Review the available history report for recorded claims, ownership and mileage; remember that a report may not contain every repair. Transport Canada offers recall searches, including a VIN lookup. Ask for documentation that any applicable recall work has been completed.', 'On a walkaround, note tire wear, glass, lights, body-panel alignment and visible underbody corrosion. Ask for the PEI motor vehicle inspection record and arrange a separate pre-purchase inspection if you need a fuller mechanical assessment. During a test drive, pay attention to steering, braking, noise and the controls you will use each day.'] },
      { heading: 'Compare the full deal', paragraphs: ['Two Subarus at a similar asking price can differ in kilometres, tires, repairs, features and financing cost. Ask for the current vehicle price, included items, applicable taxes and fees, and any written coverage. If financing, compare the amount financed, rate, term and total paid, and keep room in your budget for insurance and maintenance.', 'Before travelling to view a specific car, send the VIN and ask DrivePEI to confirm its current availability and price. Inventory and equipment can change; a useful conversation starts with the exact vehicle you found.'] },
    ],
    relatedPaths: [{ label: 'See current Subaru matches', href: '/used?q=Subaru' }, { label: 'Compare AWD and FWD for PEI', href: '/guides/awd-vs-fwd-pei' }, { label: 'Understand PEI MVI and independent inspections', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Tell us the Subaru you want', href: '/car-finder' }],
    sources: [{ label: 'Subaru Canada: model-specific maintenance guide', href: 'https://www.subaru.ca/WebPage.aspx?WebPageID=18541' }, { label: 'Transport Canada: recalls and VIN lookup', href: 'https://tc.canada.ca/en/road-transportation/defects-recalls-vehicles-tires-child-car-seats' }, { label: 'PEI government: motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }],
  },
  {
    slug: 'used-car-financing-rates-pei',
    title: 'Used-car financing rates in PEI: how to assess a quote',
    description: 'Learn what to ask about a used-car financing rate in PEI and compare the payment, term, fees and total cost with a worked example.',
    category: 'Financing',
    lead: 'A rate advertised elsewhere is not your loan offer. The useful number is the rate in a written quote for your vehicle and circumstances, alongside the full amount you would repay.',
    published: '2026-10-04', updated: '2026-10-04', readMinutes: 5,
    sections: [
      { heading: 'Why there is no single used-car rate', paragraphs: ['A lender assesses an application and presents terms for a particular purchase. The amount financed, vehicle, term, applicant information and lender can all affect the quote. An online payment example or another shopper’s approval does not establish the rate you will receive. Ask which lender made the offer and whether the rate and payments are fixed for the term.', 'The Financial Consumer Agency of Canada recommends comparing quotes from multiple lenders and looking at the full loan terms. A dealership may arrange financing with several lenders, and you can also ask your financial institution about its options. No rate or approval is guaranteed before lender review.'] },
      { heading: 'See what a rate difference does to the same loan', paragraphs: ['For illustration only, finance $20,000 over 60 months with equal monthly payments, a fixed annual interest rate compounded monthly and no taxes, fees or optional products added. At 8%, the calculated payment is about $406 a month and the total of payments is about $24,332. At 12%, it is about $445 a month and $26,693 in total. That is roughly $2,362 more over the term for the same principal and length.', 'This example is arithmetic, not a DrivePEI financing offer or a prediction of approval. A real quote may use a different payment schedule, include taxes or fees, and have different contract terms. Ask for the written total amount payable rather than relying on a rounded website estimate.'] },
      { heading: 'Compare the written terms, not just the rate', bullets: ['Confirm the vehicle selling price, taxes, fees, trade allowance and down payment before comparing loans.', 'Write down the amount financed, interest rate, payment frequency, loan length and total of all payments.', 'Ask what financing fees or optional products are included and what the deal looks like without optional add-ons.', 'Ask whether the rate can change, what happens if you pay early and which conditions appear in the agreement.', 'Keep the same vehicle price and amount financed when comparing two lenders; otherwise a lower rate may still produce a higher total cost.'] },
      { heading: 'Choose a payment that leaves room to own the car', paragraphs: ['A longer term may lower the regular payment but increase interest paid. The federal consumer agency warns that long terms can leave a borrower owing more than the vehicle is worth for longer. Add insurance, fuel, tires and a repair allowance to your monthly budget before choosing a vehicle on its payment alone.', 'If a quote strains the budget, compare a lower-priced car, a different down payment or another lender’s written terms. Use DrivePEI’s payment filter only to explore scenarios: it uses the rate and term you enter and the listed vehicle price before taxes and fees.'] },
      { heading: 'Apply and ask questions in the right place', paragraphs: ['Use the secure credit application on the finance page for financial details when it is available. The ordinary contact form is for questions and should not contain a SIN, banking details or income documents. If you already have two offers, use our guide to comparing written financing offers to line up their numbers before deciding.', 'Bring the exact vehicle link or price range when you ask for help. That gives the team a useful starting point, while leaving the decision about approval and actual loan terms to the lender.'] },
    ],
    relatedPaths: [{ label: 'Explore financing securely', href: '/finance' }, { label: 'Compare two written offers', href: '/guides/compare-used-car-financing-offers' }, { label: 'Try a payment scenario', href: '/used?payment=1' }, { label: 'Browse current used vehicles', href: '/used' }],
    sources: [{ label: 'FCAC: shopping around for auto-financing', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/shop-around.html' }, { label: 'FCAC: car financing options', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/financing-options.html' }, { label: 'FCAC: financial risks when buying a car', href: 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html' }],
  },
  {
    slug: 'pei-used-car-registration-transfer',
    title: 'How to transfer a used car in PEI: seven-day checklist',
    description: 'PEI ownership transfer: learn the buyer’s seven-day registration deadline, seller’s notice, and the permit, bill of sale, MVI and insurance documents.',
    category: 'Buying',
    lead: 'Before you collect a used vehicle, know which documents will transfer it into your name. PEI sets separate steps for the seller and buyer, so confirm who is doing what in your transaction.',
    published: '2026-10-04', updated: '2026-12-04', readMinutes: 4,
    sections: [
      { heading: 'Start with the permit and the real seller', paragraphs: ['PEI says the seller must complete and sign the back of the vehicle permit. The seller also completes the Notification of Transfer portion and mails it to the Registrar of Motor Vehicles within seven days of the transfer date. Check that the VIN on the permit matches the vehicle you inspected and the bill of sale.', 'When buying through a dealer, ask which transfer steps the dealership will handle and what documents you will receive. For a private sale, review the completed permit with the seller before money and keys change hands. A listing or text message is not a substitute for a properly completed ownership document.'] ,
      links: [{"label":"Buying in NB or NS and bringing a car to PEI","href":"/guides/buy-used-car-out-of-province-pei"}],
    },
      { heading: 'The buyer has a seven-day transfer step', paragraphs: ['PEI says the buyer must transfer registration into their name within seven days of the transfer date. Its published list asks the buyer to present the vehicle permit signed by the previous owner, a bill of sale or receipt, the motor vehicle inspection form in the present owner’s or buyer’s name, and a valid insurance card.', 'Contact Access PEI about your specific transaction before you travel, especially if a document is missing, the vehicle comes from outside PEI or a lender has an interest in it. Arrange insurance for the intended use and transfer date; do not assume the previous owner’s coverage follows the car.'] },
      { heading: 'Budget for tax and other costs', paragraphs: ['PEI’s ownership-transfer page says tax is collected on the Redbook value, bill of sale or appraisal, whichever is greater. The amount due and the way it is collected can depend on the transaction, so ask for a written total and verify the current rule with Access PEI rather than assuming that a low written sale price sets the tax basis.', 'Keep room in the budget for registration, insurance, inspection-related work and any near-term tires or maintenance. A cheap asking price can be less attractive after these costs are included.'] },
      { heading: 'A document check before pickup', bullets: ['Confirm the VIN, seller identity, agreed price and sale date on the paperwork.', 'Check that the permit is signed and the bill of sale identifies both parties and the vehicle.', 'Request the MVI form and ask whether any inspection-related work remains.', 'Have your valid insurance card ready for the transfer.', 'Ask who will submit each part of the transfer and keep copies of your records.'] },
      { heading: 'Use official guidance for unusual cases', paragraphs: ['An imported vehicle, estate sale, business-owned vehicle or missing permit may require extra steps. PEI prints instructions on the registration permit and publishes contact details for Access PEI. Use those channels for the current requirements rather than relying on a generic checklist.'] },
    ],
    relatedPaths: [{"label": "Review the PEI bill-of-sale checklist", "href": "/guides/pei-used-car-bill-of-sale-checklist"}, { label: 'Shop current used vehicles', href: '/used' }, { label: 'MVI versus pre-purchase inspection', href: '/guides/pei-mvi-vs-prepurchase-inspection' }, { label: 'Dealer versus private sale in PEI', href: '/guides/dealer-vs-kijiji-used-car-pei' }, { label: 'Shop from Summerside', href: '/used-cars-summerside-pei' }],
    sources: [{ label: 'Government of PEI: vehicle registration ownership transfers', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers' }, { label: 'Government of PEI: motor vehicle inspections', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/motor-vehicle-inspections-mvi' }],
  },
  {
    slug: 'winter-tires-pei-used-car',
    title: 'Winter tires in PEI: what used-car shoppers should check',
    description: 'PEI winter tire guidance, the studded-tire date window and the tire questions to ask before buying a used car, SUV or truck.',
    category: 'Buying',
    lead: 'A listing can say AWD, 4WD or “winter ready” without telling you what tires are on the vehicle. Inspect the actual set and price any replacement before you choose a used car.',
    published: '2026-10-04', updated: '2026-10-04', readMinutes: 4,
    sections: [
      { heading: 'Know the PEI guidance and studded-tire window', paragraphs: ['PEI’s winter-driving guidance recommends four matching winter tires between November and April. It tells drivers to look for the peaked mountain and snowflake symbol. This recommendation is separate from the provincial rule about when studded tires may be used: October 1 through May 31.', 'Ask whether the tire set included with a used vehicle is studded or unstudded and plan any seasonal changeover. Do not infer from the vehicle’s drivetrain that its tires are suitable for the weather you expect.'] },
      { heading: 'Inspect the tires you are buying', bullets: ['Read the sidewall markings and confirm the tire size fits the exact vehicle and wheel.', 'Check that all four tires are the intended matching set and look for uneven or damaged tread.', 'Ask for the tire age, remaining tread depth and whether a second set of wheels and tires is included.', 'If a vehicle uses different front and rear tire sizes, check the owner manual and ask a qualified tire shop what a suitable winter setup requires.', 'Get a written price for a replacement set if the included tires will not meet your needs.'] },
      { heading: 'Compare a real winter budget', paragraphs: ['The cost of a winter setup depends on the tire and wheel size of the specific vehicle. Compare the complete cost of four tires, mounting, possible wheels and changeovers alongside the vehicle price. A second set in the advertisement has value only if it fits, is in usable condition and is actually included in the agreement.', 'Check the vehicle’s brakes, wipers, defrosters, lights and washer fluid too. PEI recommends a winter check by an authorized mechanic. Our broader winter-readiness guide covers the rest of the car; this page helps you make the tire decision before you sign.'] },
      { heading: 'AWD, all-season and all-weather labels are different questions', paragraphs: ['AWD or 4WD may help a vehicle get moving on slippery ground, but tires also affect braking and turning. Read the actual tire markings rather than relying on an “all-season” or “all-weather” label in a listing. PEI points shoppers to the mountain-and-snowflake symbol for winter tires.', 'If you regularly leave before roads are cleared, describe your route and ask a tire professional about the correct size and type. Slow down and allow more stopping distance even with a suitable set; no tire makes icy roads safe at every speed.'] },
    ],
    relatedPaths: [{ label: 'Browse current AWD and 4WD vehicles', href: '/used-awd-pei' }, { label: 'Read the full winter-readiness checklist', href: '/guides/used-car-winter-readiness-pei' }, { label: 'Compare current used trucks', href: '/used-trucks-pei' }, { label: 'Shop from Summerside', href: '/used-cars-summerside-pei' }],
    sources: [{ label: 'Government of PEI: winter driving and winter tires', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/winter-driving' }, { label: 'Government of PEI: Winter Tires Regulations', href: 'https://www.princeedwardisland.ca/en/legislation/highway-traffic-act/winter-tires-regulations' }],
  },
  {
    slug: 'dealer-vs-kijiji-used-car-pei',
    title: 'Dealer or Kijiji private sale in PEI? Compare the whole deal',
    description: 'A practical PEI comparison of buying a used car from a dealer or a private seller found on Kijiji: price, records, inspection, liens and transfer paperwork.',
    category: 'Buying',
    lead: 'Kijiji is where you may find the ad; the real comparison is who is selling the vehicle and what evidence and written terms come with it. Use the same vehicle checks in either path.',
    published: '2026-10-04', updated: '2026-12-04', readMinutes: 5,
    sections: [
      { heading: 'Identify the seller before comparing prices', paragraphs: ['Ask whether the person advertising the vehicle is a licensed dealer or the private owner named on the permit. An online marketplace can contain both kinds of listing. If someone presents as a private seller but seems to have many vehicles for sale, verify who actually owns and sells the car before paying. Canada’s Office of Consumer Affairs warns about unlicensed sellers who pose as private owners.', 'Compare two actual vehicles of similar year, trim, kilometres and condition. A lower advertised price may still be a poor value if it brings expensive tires, repairs or missing paperwork. A dealer listing is not, by itself, proof that the vehicle has a warranty or is free of defects.'] ,
      links: [{"label":"Check a used vehicle for a lien in PEI","href":"/guides/used-car-lien-check-pei"},{"label":"Buying in NB or NS and bringing a car to PEI","href":"/guides/buy-used-car-out-of-province-pei"}],
    },
      { heading: 'Ask both sellers for the same evidence', bullets: ['Get the VIN and compare it with the vehicle, permit and written bill of sale.', 'Review available vehicle history, service and repair records, and ask about a lien.', 'Check current MVI information and arrange an independent pre-purchase inspection if you want a broader condition review.', 'Test drive the vehicle safely and try the features and space you need.', 'Ask which tires, keys, accessories and any written coverage are included.'] },
      { heading: 'Put the whole price on paper', paragraphs: ['For a dealer vehicle, ask for the written selling price, disclosed fees, applicable taxes, optional products and any financing terms. The federal Office of Consumer Affairs advises shoppers to compare the total they will pay and to read a contract carefully before signing. A payment quote alone does not show the whole deal.', 'For a private sale, confirm the bill of sale and how tax and registration will be handled. PEI’s ownership-transfer page explains the documents required and states that tax is collected on the Redbook value, bill of sale or appraisal, whichever is greater. Ask Access PEI for the current amount in your case.'] },
      { heading: 'Think about recourse before you sign', paragraphs: ['Dealer and private transactions may involve different obligations and paths for resolving a problem. Do not assume a particular refund, warranty or cooling-off right from the advertisement. Ask for every promise in writing and check the contract and any coverage terms before committing.', 'If something is unclear, contact PEI Consumer Affairs or Access PEI about the applicable rule. The federal consumer agency warns that a signed vehicle purchase contract is usually binding and that a cooling-off period may not apply.'] },
      { heading: 'Choose the vehicle and process you can verify', paragraphs: ['A good purchase is supported by a clear seller identity, consistent VIN and paperwork, useful inspection and service information, a test drive and a written total cost. If any of those pieces is missing, pause and ask for it. Use DrivePEI’s live listings to compare specific vehicles, then ask about the exact VIN rather than making a decision from a category label.'] },
    ],
    relatedPaths: [{"label": "Prepare a clear bill of sale", "href": "/guides/pei-used-car-bill-of-sale-checklist"}, { label: 'Browse current used vehicles', href: '/used' }, { label: 'PEI registration and transfer checklist', href: '/guides/pei-used-car-registration-transfer' }, { label: 'Read a vehicle history report', href: '/guides/read-a-vehicle-history-report' }, { label: 'Understand PEI MVI', href: '/guides/pei-mvi-vs-prepurchase-inspection' }],
    sources: [{ label: 'Government of Canada: buying or leasing a vehicle', href: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/buying-or-leasing-vehicle' }, { label: 'Government of PEI: vehicle registration ownership transfers', href: 'https://www.princeedwardisland.ca/en/information/transportation-and-infrastructure/vehicle-registration-ownership-transfers' }, { label: 'Government of PEI: vehicle dealer trade licence', href: 'https://www.princeedwardisland.ca/en/information/transportation-infrastructure-and-energy/vehicle-dealers-trade-license' }],
  },
];
export const guideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug);
