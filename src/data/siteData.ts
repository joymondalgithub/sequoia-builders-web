export type ServiceSlug =
  | "adus"
  | "cabins"
  | "kitchen-bath-remodels"
  | "decks"
  | "new-construction";

export type ProjectCategory =
  | "ADUs"
  | "Cabins"
  | "Kitchen & Bath Remodels"
  | "Decks"
  | "New Construction";

export type ServiceLocation =
  | "Fresno, CA"
  | "Clovis, CA"
  | "Oakhurst, CA"
  | "Windsor, CA"
  | "Dunlap, CA";

export interface ManagedImage {
  /** High-resolution architectural fallback URL used automatically if localPath is not yet placed */
  url: string;
  /** Target local image asset path in public/images/ */
  localPath: string;
  alt: string;
  /** Optional Tailwind object-position class for edge-to-edge focal alignment */
  objectPosition?: string;
}

export interface FaqItem {
  id: string;
  category:
    | "General & Licensing"
    | "ADUs & Cabins"
    | "Remodels & Decks"
    | "Estimates & Permits";
  question: string;
  /** Direct, AEO-optimized concise answer shown immediately */
  leadAnswer: string;
  /** Supporting context and California-specific details */
  details: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  projectCategory: ProjectCategory;
  tagline: string;
  summary: string;
  description: string;
  timeline: string;
  priceRangeHint: string;
  estimatorBaseMin: number;
  estimatorBaseMax: number;
  image: ManagedImage;
  deliverables: string[];
  idealFor: string[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  serviceSlug: ServiceSlug;
  location: ServiceLocation;
  year: string;
  sqftOrScale: string;
  duration: string;
  scopeSummary: string;
  challenge: string;
  craftsmanshipSolution: string;
  highlights: string[];
  image: ManagedImage;
  galleryViews: ManagedImage[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  location: ServiceLocation;
  category: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  scopeHighlights: string[];
  beforeImage: ManagedImage;
  afterImage: ManagedImage;
}

export interface TestimonialItem {
  id: string;
  homeowner: string;
  location: ServiceLocation;
  projectType: string;
  quote: string;
}

export interface ServiceAreaItem {
  id: string;
  city: string;
  state: string;
  region: string;
  isHeadquarters?: boolean;
  headline: string;
  description: string;
  localFocus: string;
  popularProjects: string[];
  nearbyCommunities: string[];
  image: ManagedImage;
}

export const ADDRESS = {
  street: "35671 E Kings Canyon Rd",
  city: "Dunlap",
  state: "CA",
  postalCode: "93621",
  country: "United States",
  full: "35671 E Kings Canyon Rd, Dunlap, CA 93621, United States",
  short: "35671 E Kings Canyon Rd, Dunlap, CA 93621",
  googleMapsUrl:
    "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJYZrVDooPlYARXa69yu4Tn2U",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=35671+E+Kings+Canyon+Rd,+Dunlap,+CA+93621,+United+States",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=35671+E+Kings+Canyon+Rd,+Dunlap,+CA+93621&t=&z=12&ie=UTF8&iwloc=&output=embed",
} as const;

export const HOURS = {
  weekdaysLabel: "Monday – Friday",
  weekdaysHours: "8:00 AM – 5:00 PM",
  weekendLabel: "Saturday – Sunday",
  weekendHours: "Closed",
  summary: "Mon–Fri: 8:00 AM – 5:00 PM • Sat–Sun: Closed",
} as const;

export const GOOGLE_RATING = {
  ratingValue: "5.0",
  reviewCount: "2",
  label: "5.0 / 5 (2 reviews)",
} as const;

export const SITE_INFO = {
  name: "Sequoia Builders & Remodeled Inc",
  shortName: "Sequoia Builders",
  monogram: "SBR",
  // Official Sequoia Builders & Remodeled Inc logo stored at public/images/sbr-logo.png
  logoUrl: "/images/sbr-logo.png",
  leaderName: "Arely Fernandez",
  leaderTitle: "Vice President",
  phoneDisplay: "(559) 480-9933",
  phoneInternational: "+1 559-480-9933",
  phoneHref: "tel:+15594809933",
  phoneSchema: "+1-559-480-9933",
  whatsappNumber: "15594809933",
  primaryEmail: "sequoiabuilders@icloud.com",
  domainEmail: "info@sequoiabuildersandremodel.com",
  domain: "sequoiabuildersandremodel.com",
  websiteUrl: "https://sequoiabuildersandremodel.com/",
  licenseNumber: "1160042",
  licenseBadge: "LIC #1160042",
  caLicenseFull: "CA Contractor License #1160042",
  freeEstimatesOffer: "FREE ESTIMATES",
  bilingualTagline: "Hablamos Español",
  bilingualShort: "English & Español",
  serviceRegionSummary:
    "Dunlap, CA (HQ) • Fresno, CA • Clovis, CA • Oakhurst, CA • Windsor, CA",
  address: ADDRESS,
  hours: HOURS,
  googleRating: GOOGLE_RATING,
} as const;

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const LEGACY_SERVICE_SLUG_MAP: Record<string, ServiceSlug> = {
  "adus-custom-cabins": "adus",
  "kitchen-bath-remodeling": "kitchen-bath-remodels",
  "decks-pergolas-patios": "decks",
  "new-home-construction": "new-construction",
  "whole-home-renovations-roofing": "new-construction",
};

export const SITE_MEDIA = {
  hero: {
    url: "/images/hero-luxury-build.jpeg",
    localPath: "/images/hero-luxury-build.jpeg",
    alt: "Luxury custom California residence crafted by Sequoia Builders & Remodeled Inc",
  },
  aboutTeamBanner: {
    url: "/images/about-residential-craft.jpg",
    localPath: "/images/about-residential-craft.jpg",
    alt: "Custom California interior carpentry, exposed cedar ceiling beams, white-oak millwork, and architectural blueprints",
  },
} as const;

export const TRUST_HIGHLIGHTS = [
  {
    label: "California Licensed",
    value: "CA LIC #1160042",
    detail: "Active California General Building Contractor",
  },
  {
    label: "On-Site Consultations",
    value: "FREE ESTIMATES",
    detail: "Written line-item scope with zero obligation",
  },
  {
    label: "Bilingual Team",
    value: "Hablamos Español",
    detail: "English & Español from estimate to final handover",
  },
  {
    label: "California Coverage",
    value: "Fresno, Clovis, Oakhurst & Windsor",
    detail: "Headquartered at 35671 E Kings Canyon Rd, Dunlap, CA",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "adus",
    title: "ADUs",
    shortTitle: "ADUs",
    projectCategory: "ADUs",
    tagline:
      "Custom backyard Accessory Dwelling Units, detached guest houses, and turnkey permitted builds.",
    summary:
      "Turnkey backyard ADUs, detached guest houses, and garage conversions engineered for California Title 24 compliance, utility hookups, and lasting property value.",
    description:
      "Add private multigenerational living space or high-demand rental income across Fresno, Clovis, Windsor, and Dunlap with a custom Accessory Dwelling Unit built from foundation to finish. Sequoia Builders & Remodeled Inc handles concrete slabs, framing, utility trenching, Title 24 compliance, and architectural interior finishes.",
    timeline: "14 – 22 Weeks (Site & Permit Dependent)",
    priceRangeHint: "$145,000 – $325,000+",
    estimatorBaseMin: 145000,
    estimatorBaseMax: 310000,
    image: {
      url: "/images/services/adus.jpg",
      localPath: "/images/services/adus.jpg",
      alt: "Architectural detached cedar and matte-black backyard ADU guest house",
    },
    deliverables: [
      "Detached backyard ADUs & luxury guest houses (studio, 1-bed & 2-bed)",
      "Attached ADUs & permitted garage conversions (JADU & standard)",
      "Engineered concrete foundations, seismic framing & architectural roofing",
      "Complete water, sewer, gas & electrical sub-panel utility hookups",
      "Title 24 insulation, dual-pane low-E windows & mini-split HVAC",
      "Custom kitchen cabinetry, stone countertops, tiled baths & laundry",
    ],
    idealFor: [
      "Homeowners creating independent backyard housing for parents or family",
      "Property owners adding rental income in Fresno, Clovis, or Windsor",
      "Clients wanting one licensed builder from setback walk to final keys",
    ],
    processSteps: [
      {
        step: "01",
        title: "Lot Setback & Utility Walk",
        description:
          "Inspect yard access, property setbacks, electrical panel capacity, and sewer tie-in elevations on site.",
      },
      {
        step: "02",
        title: "Plans, Title 24 & CA Permits",
        description:
          "Coordinate architectural drawings, energy calculations, and California ministerial ADU permit submittals.",
      },
      {
        step: "03",
        title: "Foundation, Trenching & Framing",
        description:
          "Trench utility lines, pour engineered concrete footings, frame to code, and pass rough MEP inspections.",
      },
      {
        step: "04",
        title: "Architectural Finishes & Sign-Off",
        description:
          "Install cabinetry, countertops, tile, flooring, stucco/siding, and complete final municipal inspection.",
      },
    ],
    faqs: [
      {
        id: "adu-timeline",
        category: "ADUs & Cabins",
        question: "How long does it take to build a permitted backyard ADU?",
        leadAnswer:
          "Most detached backyard ADUs take 6–10 weeks for permitting and 14–20 weeks for construction once permits issue.",
        details:
          "California statewide ADU standards streamline ministerial approvals, while utility trenching, panel upgrades, and finish selections determine the final timeline.",
      },
      {
        id: "adu-utilities",
        category: "ADUs & Cabins",
        question: "Are water, sewer, and electrical utility hookups included?",
        leadAnswer:
          "Yes—we handle trenching, plumbing tie-ins, electrical sub-panel upgrades, and inspection testing as part of our turnkey ADU scope.",
        details:
          "Every utility connection is pressure-tested and city-inspected before walls are closed.",
      },
    ],
  },
  {
    slug: "cabins",
    title: "Cabins",
    shortTitle: "Cabins",
    projectCategory: "Cabins",
    tagline:
      "Custom timber & mountain cabins (Oakhurst & Sierra foothills), structural framing, and stone/wood exteriors.",
    summary:
      "Foothill and mountain timber cabins engineered for sloped terrain, seasonal weather, high-R insulation, stone and wood exteriors, and pitched roofing.",
    description:
      "From our headquarters in Dunlap along Kings Canyon Road to Oakhurst and Sierra foothill communities, Sequoia Builders & Remodeled Inc crafts ground-up custom cabins. We engineer hillside foundations, exposed timber framing, thermal envelopes, natural wood and stone exteriors, and pitched architectural or standing-seam metal roofs.",
    timeline: "16 – 26 Weeks (Terrain & Permit Dependent)",
    priceRangeHint: "$185,000 – $480,000+",
    estimatorBaseMin: 185000,
    estimatorBaseMax: 460000,
    image: {
      url: "/images/services/cabins.jpg",
      localPath: "/images/services/cabins.jpg",
      alt: "Custom Sierra Nevada cedar board-and-batten timber cabin with river-stone piers and standing-seam metal roof",
    },
    deliverables: [
      "Ground-up custom mountain & foothill cabins tailored to lot views",
      "Engineered hillside concrete piers, stem walls & seismic framing",
      "Heavy timber post-and-beam framing & vaulted tongue-and-groove ceilings",
      "High-R wall & roof insulation, dual-pane low-E glazing & air sealing",
      "Natural stone veneer, cedar & wildfire-resilient fiber-cement exteriors",
      "Pitched standing-seam metal & Class-A architectural roofing systems",
    ],
    idealFor: [
      "Landowners building mountain retreats in Oakhurst, Dunlap, Bass Lake, or Coarsegold",
      "Families replacing or upgrading legacy foothill cabins to modern code",
      "Property owners seeking snow-load framing and durable stone/wood exteriors",
    ],
    processSteps: [
      {
        step: "01",
        title: "Mountain Lot & Access Inspection",
        description:
          "Evaluate lot slope, soils, septic/well locations, and driveway staging on site.",
      },
      {
        step: "02",
        title: "Engineering & Snow-Load Permits",
        description:
          "Confirm snow-load roof framing, WUI wildfire exterior specs, and county permit approvals.",
      },
      {
        step: "03",
        title: "Foundation, Timber Framing & Roofing",
        description:
          "Pour deep footings, frame structural walls and vaulted rafters, and dry-in with pitched roofing and stone/wood siding.",
      },
      {
        step: "04",
        title: "Warm Interior Craft & Handover",
        description:
          "Complete insulation, wood ceilings, custom cabinetry, baths, and final county inspection.",
      },
    ],
    faqs: [
      {
        id: "cabin-slope",
        category: "ADUs & Cabins",
        question: "Do you build custom cabins on sloped foothill or mountain lots?",
        leadAnswer:
          "Yes—we regularly engineer stepped stem-wall and concrete pier foundations for sloped properties in Oakhurst, Dunlap, and the Sierra foothills.",
        details:
          "Proper drainage, retaining details, and elevated framing ensure long-term stability on mountain parcels.",
      },
      {
        id: "cabin-roofing",
        category: "ADUs & Cabins",
        question: "What exterior siding and roofing work best for California cabins?",
        leadAnswer:
          "Standing-seam metal or Class-A architectural roofing paired with stone accents, cedar, or fire-treated fiber-cement siding delivers superior weather protection.",
        details:
          "We tailor exterior assemblies to county snow-load and Wildland-Urban Interface (WUI) standards.",
      },
    ],
  },
  {
    slug: "kitchen-bath-remodels",
    title: "Kitchen & Bath Remodels",
    shortTitle: "Kitchen & Bath Remodels",
    projectCategory: "Kitchen & Bath Remodels",
    tagline:
      "Architectural kitchen transformations, custom cabinetry, quartz islands, and spa-grade bathrooms.",
    summary:
      "Architectural kitchen and bathroom remodels uniting structural wall openings, custom cabinetry, waterfall quartz islands, and waterproofed spa showers.",
    description:
      "Elevate the heart of your home with precision remodeling that balances architecture and durability. Sequoia Builders & Remodeled Inc handles load-bearing wall removals with flush structural beams, custom white-oak or painted cabinetry, waterfall quartz islands, curbless walk-in tiled showers, double vanities, heated flooring, and tailored architectural lighting.",
    timeline: "4 – 10 Weeks",
    priceRangeHint: "$28,000 – $125,000+",
    estimatorBaseMin: 28000,
    estimatorBaseMax: 118000,
    image: {
      url: "/images/services/kitchen-bath.jpg",
      localPath: "/images/services/kitchen-bath.jpg",
      alt: "Architectural white-oak kitchen remodel with flush structural beam and quartz waterfall island",
    },
    deliverables: [
      "Architectural kitchen transformations & oversized waterfall quartz islands",
      "Load-bearing wall removals & engineered flush structural beams",
      "Custom & semi-custom cabinetry, soft-close millwork & butler pantries",
      "Spa-grade curbless walk-in showers with continuous waterproofing membranes",
      "Custom floating or furniture vanities, soaking tubs & heated tile floors",
      "Dedicated appliance circuits, PEX/copper repiping & recessed lighting",
    ],
    idealFor: [
      "Homeowners opening enclosed kitchens in Fresno, Clovis, or Windsor",
      "Primary suite bath transformations with curbless tiled showers and stone slabs",
      "Families expecting dust-controlled, cleanly managed interior remodeling",
    ],
    processSteps: [
      {
        step: "01",
        title: "In-Home Measurement & Scope Design",
        description:
          "Measure existing walls, inspect electrical panel and plumbing lines, and align on layout and finishes.",
      },
      {
        step: "02",
        title: "Cabinet, Slab & Fixture Procurement",
        description:
          "Confirm cabinetry, quartz slabs, tile, and plumbing valves before demolition day to prevent delays.",
      },
      {
        step: "03",
        title: "Dust-Protected Demo & Rough-In",
        description:
          "Protect adjacent rooms with floor shields and containment barriers, complete framing/MEP updates, and flood-test showers.",
      },
      {
        step: "04",
        title: "Precision Finish & Walkthrough",
        description:
          "Set cabinets, template stone, install tile, fixtures, and lighting, and verify every detail together.",
      },
    ],
    faqs: [
      {
        id: "kitchen-live-in",
        category: "Remodels & Decks",
        question: "Can our family stay home during a kitchen or bathroom remodel?",
        leadAnswer:
          "Yes—we isolate work zones with dust containment and floor protection and clean up thoroughly at the end of every workday.",
        details:
          "We provide advance notice for brief planned water or electrical shutoffs so your household stays comfortable.",
      },
      {
        id: "shower-waterproofing",
        category: "Remodels & Decks",
        question: "What waterproofing standards do you use for spa-grade tiled showers?",
        leadAnswer:
          "Every tiled shower receives a continuous sheet or liquid waterproofing membrane, sloped mortar bed, and flood testing before tile installation.",
        details:
          "Proper behind-the-tile waterproofing prevents hidden moisture damage for decades.",
      },
    ],
  },
  {
    slug: "decks",
    title: "Decks",
    shortTitle: "Decks",
    projectCategory: "Decks",
    tagline:
      "Multi-level redwood/composite decks, modern pergolas, covered patios, and outdoor living structures.",
    summary:
      "Architectural redwood, cedar, and composite decks paired with multi-level stairs, modern pergolas, and insulated covered patio roofs.",
    description:
      "Extend your California residence seamlessly outdoors with engineered multi-level decks, modern timber pergolas, and solid covered patio structures. We pour deep concrete pier footings, flash house ledgers carefully against moisture, and build crisp staircases, steel-cable or wood railings, and integrated outdoor lighting and fans.",
    timeline: "2 – 6 Weeks",
    priceRangeHint: "$14,000 – $78,000+",
    estimatorBaseMin: 14000,
    estimatorBaseMax: 75000,
    image: {
      url: "/images/services/decks.jpg",
      localPath: "/images/services/decks.jpg",
      alt: "Custom heavy-timber gable covered patio deck with stairs and railing",
    },
    deliverables: [
      "Multi-level redwood, cedar & capped composite decks (Trex / TimberTech)",
      "Modern heavy-timber pergolas & solid insulated covered patio structures",
      "Custom exterior staircases, wide landings & architectural cable railings",
      "Engineered concrete pier footings, post anchors & flashed house ledgers",
      "Integrated recessed soffit lighting, ceiling fans & weatherproof outlets",
      "Sloped hillside view decks built for Oakhurst, Dunlap & Windsor terrain",
    ],
    idealFor: [
      "Fresno and Clovis backyards seeking architectural shade with covered patios",
      "Mountain and foothill homes in Oakhurst and Dunlap maximizing canyon views",
      "Homeowners upgrading dated wood patios into luxury outdoor living spaces",
    ],
    processSteps: [
      {
        step: "01",
        title: "Yard Elevation & Sun Exposure Study",
        description:
          "Measure patio grades, door thresholds, roof tie-in heights, and afternoon sun orientation.",
      },
      {
        step: "02",
        title: "Material Selection & Permit Prep",
        description:
          "Choose redwood, cedar, or composite boards, beam profiles, railings, and permit drawings if required.",
      },
      {
        step: "03",
        title: "Footings, Flashing & Structural Framing",
        description:
          "Pour concrete piers, protect home siding with flashing, and frame beams, joists, and pergola rafters.",
      },
      {
        step: "04",
        title: "Decking, Railings, Lighting & Seal",
        description:
          "Install hidden-fastener decking, plumb staircases, wire fans/lighting, and apply timber sealants.",
      },
    ],
    faqs: [
      {
        id: "deck-pergola-permits",
        category: "Remodels & Decks",
        question: "Do decks, pergolas, and covered patios require building permits?",
        leadAnswer:
          "Attached patio covers, elevated decks over 30 inches, and wired pergolas typically require permits—which Sequoia Builders handles for you.",
        details:
          "Permitted footings, joist spans, and ledger flashing protect your home against water intrusion and sag.",
      },
      {
        id: "deck-wood-composite",
        category: "Remodels & Decks",
        question: "Should we choose natural redwood/cedar or composite decking?",
        leadAnswer:
          "Redwood and cedar deliver classic timber warmth, while capped composite decking resists fading, splinters, and annual restaining.",
        details:
          "We walk you through heat retention, appearance, and maintenance during your free on-site consultation.",
      },
    ],
  },
  {
    slug: "new-construction",
    title: "New Construction",
    shortTitle: "New Construction",
    projectCategory: "New Construction",
    tagline:
      "Ground-up custom residential construction from foundation and framing to luxury interior finishes.",
    summary:
      "Ground-up custom residences and full-scale structural home transformations from engineered foundations and framing to luxury roofing, siding, and interiors.",
    description:
      "Whether breaking ground on a bespoke single-family residence or executing a complete whole-home structural transformation, Sequoia Builders & Remodeled Inc unites disciplined project management with elevated finish craft. From site prep, foundations, and seismic framing to architectural roofing, exterior stone/stucco, MEP rough-ins, and custom interiors, we deliver turnkey results.",
    timeline: "4 – 12 Months (Whole-Home Remodel vs. Ground-Up Build)",
    priceRangeHint: "$140,000 – $950,000+",
    estimatorBaseMin: 165000,
    estimatorBaseMax: 880000,
    image: {
      url: "/images/services/new-construction.jpg",
      localPath: "/images/services/new-construction.jpg",
      alt: "Newly built California modern Craftsman custom home with white board-and-batten siding and Douglas-fir timber entry gable",
    },
    deliverables: [
      "Ground-up custom single-family residences from graded pad to key handover",
      "Full-home renovations, structural additions & open-plan steel beams",
      "Engineered concrete foundations, stem walls & seismic shear framing",
      "Architectural roofing, stucco, fiber-cement siding, stone & dual-pane windows",
      "Complete electrical service upgrades, PEX/copper plumbing & zoned HVAC",
      "Luxury interior millwork, custom kitchens, primary baths & final inspections",
    ],
    idealFor: [
      "Families building a custom home on an owned lot in Fresno, Clovis, Dunlap, or Windsor",
      "Homeowners combining structural framing, new roofing, siding, and full interior luxury finishes",
      "Clients wanting direct Vice President accountability from first stake to final key",
    ],
    processSteps: [
      {
        step: "01",
        title: "Lot or Structure Feasibility Walk",
        description:
          "Assess soils, utilities, existing framing (for major renovations), and architectural plans to align budget.",
      },
      {
        step: "02",
        title: "Engineering, CA Permits & Schedule",
        description:
          "Coordinate stamped structural drawings, Title 24 compliance, municipal permits, and trade milestones.",
      },
      {
        step: "03",
        title: "Foundation, Framing, Roof & MEP",
        description:
          "Execute concrete footings, seismic framing, roof dry-in, exterior cladding, and inspected rough-ins.",
      },
      {
        step: "04",
        title: "Luxury Interiors & Final Handover",
        description:
          "Complete cabinetry, stonework, flooring, lighting, trim, and detailed final inspection.",
      },
    ],
    faqs: [
      {
        id: "new-construction-plans",
        category: "ADUs & Cabins",
        question: "Can you build from our architectural plans or handle whole-home remodels too?",
        leadAnswer:
          "Yes—we build ground-up custom residences from client or partner plans and also execute full-home structural renovations, roofing, and siding.",
        details:
          "Coordinating structure, exterior envelope, and luxury interiors under one general contractor keeps schedules tighter.",
      },
      {
        id: "new-construction-inspections",
        category: "Estimates & Permits",
        question: "Do you manage all city and county building inspections?",
        leadAnswer:
          "Yes—Sequoia Builders coordinates every required municipal inspection under LIC #1160042 from footing steel and shear nailing to final occupancy.",
        details:
          "Our site supervisors prepare every phase ahead of inspector visits.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gal-01",
    title: "Timber Gable Entry & Board-and-Batten Custom Residence",
    category: "New Construction",
    serviceSlug: "new-construction",
    location: "Clovis, CA",
    year: "2025",
    sqftOrScale: "2,820 Sq Ft • Custom Residence",
    duration: "9 Months",
    scopeSummary:
      "Symmetrical white board-and-batten residence featuring heavy Douglas-fir curved entry trusses, black standing-seam metal roofing, and double entry doors.",
    challenge:
      "Detailing clean structural gusset connections on sweeping Douglas-fir porch beams facing south sun.",
    craftsmanshipSolution:
      "Pre-finished custom steel truss plates in matte black and wrapped porch ceilings in tongue-and-groove fir.",
    highlights: ["Douglas-Fir Trusses", "Standing-Seam Roof", "Board & Batten"],
    image: {
      url: "/images/gallery/gal-01.jpg",
      localPath: "/images/gallery/gal-01.jpg",
      alt: "Custom board-and-batten home with exposed timber gable truss entry",
      objectPosition: "object-[50%_46%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-01.jpg",
        localPath: "/images/gallery/gal-01.jpg",
        alt: "Symmetrical timber truss porch gable elevation",
      },
    ],
  },
  {
    id: "gal-19",
    title: "Heavy-Timber King-Post Truss Covered Patio & Stairs",
    category: "Decks",
    serviceSlug: "decks",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "480 Sq Ft • Covered Gable Patio Deck",
    duration: "4 Weeks",
    scopeSummary:
      "Architectural rear covered deck uniting exposed heavy-timber king-post trusses, powder-coated steel gusset plates, clear balustrade, and outdoor lounge.",
    challenge:
      "Framing deep shade cover off a two-story stucco elevation without obstructing second-floor windows.",
    craftsmanshipSolution:
      "Set clean tie-in beam plates and dressed custom wood stair railings and balusters to match home trim.",
    highlights: ["King-Post Trusses", "Black Steel Gussets", "Elevated Deck Stairs"],
    image: {
      url: "/images/gallery/gal-19.jpg",
      localPath: "/images/gallery/gal-19.jpg",
      alt: "Heavy-timber gable truss covered patio deck with gusset plates and stairs",
      objectPosition: "object-[50%_46%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-19.jpg",
        localPath: "/images/gallery/gal-19.jpg",
        alt: "Completed covered gable patio deck and lounge",
      },
    ],
  },
  {
    id: "gal-18",
    title: "Two-Story Covered Timber Truss Deck & Center Staircase",
    category: "Decks",
    serviceSlug: "decks",
    location: "Oakhurst, CA",
    year: "2024",
    sqftOrScale: "640 Sq Ft • Two-Tier Covered Timber Deck",
    duration: "5 Weeks",
    scopeSummary:
      "Two-level covered redwood and Douglas-fir deck featuring arched timber gable trusses, tongue-and-groove soffit ceiling, center staircase, and matte-black balusters.",
    challenge:
      "An aging single-level porch lacked overhead weather protection and safe multi-level circulation overlooking wooded property.",
    craftsmanshipSolution:
      "Anchored deep concrete piers with 6x6 posts, framed arched king-post gable trusses with LED cans, and built symmetrical stairs.",
    highlights: ["Two-Story Timber Frame", "Arched Gable Trusses", "Black Metal Balusters"],
    image: {
      url: "/images/gallery/gal-18.jpg",
      localPath: "/images/gallery/gal-18.jpg",
      alt: "Two-story covered timber truss deck with center stairs in Oakhurst pines",
      objectPosition: "object-[50%_38%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-18.jpg",
        localPath: "/images/gallery/gal-18.jpg",
        alt: "Oakhurst two-tier covered timber deck and center stairs",
      },
    ],
  },
  {
    id: "gal-26",
    title: "Stone-Pillar Timber Gable Pavilion & Outdoor Kitchen",
    category: "Decks",
    serviceSlug: "decks",
    location: "Windsor, CA",
    year: "2025",
    sqftOrScale: "720 Sq Ft • Covered Timber Pavilion",
    duration: "6 Weeks",
    scopeSummary:
      "Expansive outdoor living pavilion featuring stacked stone structural columns, Douglas-fir king-post truss roof, masonry fireplace, and built-in stainless grill bar.",
    challenge:
      "Creating year-round wind-sheltered outdoor entertaining and cooking zones engineered for coastal exposure and concealed gas/electrical routing.",
    craftsmanshipSolution:
      "Poured reinforced column footings, framed an exposed heavy-timber gable roof with tongue-and-groove decking, and integrated gas, power, lighting, and stone masonry.",
    highlights: ["Stacked Stone Pillars", "Fireplace & BBQ Island", "Exposed Timber Truss"],
    image: {
      url: "/images/gallery/gal-26.jpg",
      localPath: "/images/gallery/gal-26.jpg",
      alt: "Stone-column timber gable outdoor pavilion with fireplace and BBQ island in Windsor, CA",
      objectPosition: "object-[50%_55%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-26.jpg",
        localPath: "/images/gallery/gal-26.jpg",
        alt: "Stone-pillar timber pavilion and outdoor kitchen",
      },
    ],
  },
  {
    id: "gal-24",
    title: "Custom Stucco Residence & Architectural Patio Pergola",
    category: "New Construction",
    serviceSlug: "new-construction",
    location: "Clovis, CA",
    year: "2025",
    sqftOrScale: "2,480 Sq Ft • Custom Home & Covered Loggia",
    duration: "8 Months",
    scopeSummary:
      "Custom single-story California stucco residence pairing arched loggia columns, dual-pane glazing, and an attached custom bronze lattice shade pergola.",
    challenge:
      "Blending shaded outdoor living seamlessly into the home elevation while shielding west-facing sliders from intense summer glare.",
    craftsmanshipSolution:
      "Matched stucco contours and concrete patio slabs seamlessly with structural pergola ledger framing and filtered-light purlins.",
    highlights: ["2,480 Sq Ft", "Arched Stucco Loggia", "Custom Shade Pergola"],
    image: {
      url: "/images/gallery/gal-24.jpg",
      localPath: "/images/gallery/gal-24.jpg",
      alt: "Custom California stucco residence and attached shade pergola in Clovis, CA",
      objectPosition: "object-[50%_48%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-24.jpg",
        localPath: "/images/gallery/gal-24.jpg",
        alt: "Clovis stucco loggia and attached pergola cover",
      },
    ],
  },
  {
    id: "gal-02",
    title: "Cedar & Matte-Black French-Door Backyard ADU",
    category: "ADUs",
    serviceSlug: "adus",
    location: "Clovis, CA",
    year: "2025",
    sqftOrScale: "640 Sq Ft • 1 Bed / 1 Bath",
    duration: "15 Weeks",
    scopeSummary:
      "Custom detached ADU guest suite featuring clear western red cedar trim, double French entry doors, vaulted glazing, and wrap deck.",
    challenge:
      "Maximizing daylight and privacy along a compact rear property setback under ministerial ADU height limits.",
    craftsmanshipSolution:
      "Paired full-height dual-pane entry glazing with warm cedar cladding and seamless patio decking.",
    highlights: ["640 Sq Ft", "Double Entry Doors", "Title 24 Glazing"],
    image: {
      url: "/images/gallery/gal-02.jpg",
      localPath: "/images/gallery/gal-02.jpg",
      alt: "Cedar and black-frame backyard ADU guest cottage with French doors",
      objectPosition: "object-[50%_44%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-02.jpg",
        localPath: "/images/gallery/gal-02.jpg",
        alt: "Backyard ADU elevation and French doors",
      },
    ],
  },
  {
    id: "gal-17",
    title: "Vaulted Tongue-and-Groove Interior, Loft & Cone Hearth",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Dunlap, CA",
    year: "2025",
    sqftOrScale: "1,420 Sq Ft • Vaulted Timber Interior",
    duration: "14 Weeks",
    scopeSummary:
      "Full interior finish-out uniting exposed structural beams, warm tongue-and-groove wood paneling, sleeping mezzanine loft, cone hearth, and open kitchen peninsula.",
    challenge:
      "Routing kitchen plumbing, lighting circuits, and mezzanine rail joinery cleanly within angled A-frame wall bents.",
    craftsmanshipSolution:
      "Concealed conduit cleanly inside perimeter structural frames and trimmed mitered wood paneling to millwork tolerances.",
    highlights: ["Tongue & Groove Wood", "Mezzanine Loft", "Suspended Cone Hearth"],
    image: {
      url: "/images/gallery/gal-17.jpg",
      localPath: "/images/gallery/gal-17.jpg",
      alt: "Vaulted tongue-and-groove wood interior with loft mezzanine, hearth, and open kitchen",
      objectPosition: "object-[50%_52%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-17.jpg",
        localPath: "/images/gallery/gal-17.jpg",
        alt: "Vaulted timber interior, mezzanine loft, and kitchen peninsula",
      },
    ],
  },
  {
    id: "gal-11",
    title: "Woodward Park Charcoal Porcelain & Curbless Spa Bath",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "240 Sq Ft • Primary Bath Transformation",
    duration: "6 Weeks",
    scopeSummary:
      "Architectural curbless walk-in shower featuring large-format charcoal porcelain tile, dual illuminated shampoo niches, frameless glass enclosure, and floating vanity.",
    challenge:
      "An enclosed, dated primary bathroom needed zero-threshold drainage grading, recessed waterproof storage niches, and balanced lighting.",
    craftsmanshipSolution:
      "Recessed subfloor joists for curbless slope, applied continuous waterproofing membranes, and fitted custom frameless glass and backlit LED mirror.",
    highlights: ["Curbless Glass Shower", "Dual Tile Niches", "Floating Vanity"],
    image: {
      url: "/images/gallery/gal-11.jpg",
      localPath: "/images/gallery/gal-11.jpg",
      alt: "Curbless charcoal porcelain tile walk-in shower and floating vanity remodel",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-11.jpg",
        localPath: "/images/gallery/gal-11.jpg",
        alt: "Curbless charcoal shower and floating vanity",
      },
    ],
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: "gal-03",
    title: "Custom Lap & Shingle ADU Covered Front Entry",
    category: "ADUs",
    serviceSlug: "adus",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "720 Sq Ft • Guest House",
    duration: "16 Weeks",
    scopeSummary:
      "Covered front porch and exterior lap-siding elevation on a turnkey detached residential ADU with boxed column millwork.",
    challenge:
      "Creating an inviting sheltered entry proportional to neighboring Craftsman homes on the same parcel.",
    craftsmanshipSolution:
      "Framed deep soffits, crisp white column trim, and seamless shingle-to-lap siding transitions.",
    highlights: ["720 Sq Ft", "Covered Front Porch", "Craftsman Trim"],
    image: {
      url: "/images/gallery/gal-03.jpg",
      localPath: "/images/gallery/gal-03.jpg",
      alt: "Covered porch entry on lap-siding detached ADU in Fresno, CA",
      objectPosition: "object-[50%_42%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-03.jpg",
        localPath: "/images/gallery/gal-03.jpg",
        alt: "Front porch framing and lap siding detail",
      },
    ],
  },
  {
    id: "gal-04",
    title: "Galvanized Standing-Seam Pine Forest A-Frame",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Oakhurst, CA",
    year: "2025",
    sqftOrScale: "1,460 Sq Ft • 2 Bed / 2 Bath",
    duration: "20 Weeks",
    scopeSummary:
      "Sierra mountain A-frame cabin finished with vertical standing-seam steel panels, timber wrap deck, and cantilevered upper sleeping terrace.",
    challenge:
      "Protecting exposed gable framing against heavy pine needle accumulation and winter roof snow loads.",
    craftsmanshipSolution:
      "Installed continuous concealed-clip metal panels over ice-and-water shield underlayment.",
    highlights: ["1,460 Sq Ft", "Upper View Balcony", "Standing-Seam Metal"],
    image: {
      url: "/images/gallery/gal-04.jpg",
      localPath: "/images/gallery/gal-04.jpg",
      alt: "Galvanized standing-seam A-frame cabin in tall pines with upper terrace",
      objectPosition: "object-[50%_38%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-04.jpg",
        localPath: "/images/gallery/gal-04.jpg",
        alt: "Standing-seam metal A-frame elevation",
      },
    ],
  },
  {
    id: "gal-05",
    title: "Matte-Black Standing-Seam & Cedar Pine Cabin",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Oakhurst, CA",
    year: "2025",
    sqftOrScale: "1,740 Sq Ft • 3 Bed / 2 Bath",
    duration: "23 Weeks",
    scopeSummary:
      "Two-story mountain residence uniting standing-seam matte-black metal roofing, oiled cedar siding, upper cable railing, and wrap timber deck.",
    challenge:
      "Integrating snow-shedding standing-seam roof pitch with protected outdoor terrace seating.",
    craftsmanshipSolution:
      "Engineered cantilevered gable eaves and warm recessed cedar ceiling soffits above both stories.",
    highlights: ["1,740 Sq Ft", "Standing-Seam Metal", "Two-Tier Deck"],
    image: {
      url: "/images/gallery/gal-05.jpg",
      localPath: "/images/gallery/gal-05.jpg",
      alt: "Two-story matte-black metal and cedar A-frame cabin in Oakhurst pines",
      objectPosition: "object-[50%_42%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-05.jpg",
        localPath: "/images/gallery/gal-05.jpg",
        alt: "Exterior elevation among tall Sierra pines",
      },
    ],
  },
  {
    id: "gal-06",
    title: "Crimson Standing-Seam Woodland A-Frame Retreat",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Dunlap, CA",
    year: "2024",
    sqftOrScale: "1,180 Sq Ft • 2 Bed / 1 Bath",
    duration: "18 Weeks",
    scopeSummary:
      "Distinctive crimson standing-seam roof cabin featuring dormer skylights, wood-burning flue stack, and multi-panel sliding glass patio wall.",
    challenge:
      "Weatherproofing steep dormers and roof penetrations in a heavily treed seasonal corridor.",
    craftsmanshipSolution:
      "Detailed high-temperature roof flashings, custom black aluminum window frames, and redwood entry steps.",
    highlights: ["Crimson Metal Roof", "Skylight Dormers", "Wood-Stove Flue"],
    image: {
      url: "/images/gallery/gal-06.jpg",
      localPath: "/images/gallery/gal-06.jpg",
      alt: "Crimson standing-seam metal A-frame cabin in woodland setting",
      objectPosition: "object-[50%_42%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-06.jpg",
        localPath: "/images/gallery/gal-06.jpg",
        alt: "Crimson metal roof and forest gable windows",
      },
    ],
  },
  {
    id: "gal-07",
    title: "Sierra Meadow Timber & Glass Gable Cabin",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Oakhurst, CA",
    year: "2024",
    sqftOrScale: "1,350 Sq Ft • 2 Bed / 2 Bath",
    duration: "19 Weeks",
    scopeSummary:
      "Architectural A-frame retreat with full-width cedar deck platform, oversized triangular loft window, and black sliding glass patio wall.",
    challenge:
      "Setting an elevated low-impact foundation deck cleanly along sloped meadow topography.",
    craftsmanshipSolution:
      "Built piers tucked cleanly beneath a level cedar deck skirt with panoramic mountain glazing.",
    highlights: ["Cedar Deck Platform", "Triangular Loft Glass", "Low-E Glazing"],
    image: {
      url: "/images/gallery/gal-07.jpg",
      localPath: "/images/gallery/gal-07.jpg",
      alt: "Timber and glass A-frame mountain cabin on open green meadow slope",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-07.jpg",
        localPath: "/images/gallery/gal-07.jpg",
        alt: "Meadow elevation and full-width cedar deck",
      },
    ],
  },
  {
    id: "gal-08",
    title: "Vertical Cedar & Wire-Railing Balcony Cabin",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Dunlap, CA",
    year: "2025",
    sqftOrScale: "1,560 Sq Ft • 3 Bed / 2 Bath",
    duration: "21 Weeks",
    scopeSummary:
      "Tall foothill cabin clad in vertical clear cedar with matte-black roof trim, second-story balcony railing, and multi-panel sliding entry doors.",
    challenge:
      "Maximizing vertical volume without losing warm interior sightlines into the surrounding pine grove.",
    craftsmanshipSolution:
      "Framed high collar ties with steel tie rods and slim cable balustrades across the loft walkout.",
    highlights: ["Vertical Clear Cedar", "Loft Cable Balcony", "Glass Wall Slider"],
    image: {
      url: "/images/gallery/gal-08.jpg",
      localPath: "/images/gallery/gal-08.jpg",
      alt: "Vertical cedar and black metal A-frame cabin with loft terrace in pines",
      objectPosition: "object-[50%_42%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-08.jpg",
        localPath: "/images/gallery/gal-08.jpg",
        alt: "Vertical cedar facade and balcony terrace",
      },
    ],
  },
  {
    id: "gal-09",
    title: "Charcoal Board-and-Batten Woodland Cabin Entry",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Oakhurst, CA",
    year: "2024",
    sqftOrScale: "1,120 Sq Ft • 2 Bed / 1 Bath",
    duration: "17 Weeks",
    scopeSummary:
      "Woodland mountain cabin pairing dark board-and-batten siding with natural cedar tongue-and-groove eaves, flagstone path, and wide timber steps.",
    challenge:
      "Delivering crisp fire-wise exterior contrasts amidst natural woodland leaf litter and bedrock.",
    craftsmanshipSolution:
      "Installed vertical fire-resilient siding panels paired with clear-sealed cedar entry soffits and granite pavers.",
    highlights: ["WUI Siding Finish", "Cedar Soffit Eaves", "Flagstone Walkway"],
    image: {
      url: "/images/gallery/gal-09.jpg",
      localPath: "/images/gallery/gal-09.jpg",
      alt: "Charcoal board-and-batten and cedar woodland A-frame cabin",
      objectPosition: "object-[50%_40%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-09.jpg",
        localPath: "/images/gallery/gal-09.jpg",
        alt: "Board-and-batten cabin facade and entry stairs",
      },
    ],
  },
  {
    id: "gal-10",
    title: "Dunlap Pine Cabin & Gravel Firepit Lounge",
    category: "Cabins",
    serviceSlug: "cabins",
    location: "Dunlap, CA",
    year: "2024",
    sqftOrScale: "980 Sq Ft • Retreat Cabin & Hardscape",
    duration: "16 Weeks",
    scopeSummary:
      "Compact stained-timber foothill cabin featuring matte-black rail entry stairs, gravel courtyard, and custom stone/firepit gathering zone.",
    challenge:
      "Integrating compact hillside footing elevations cleanly with defensible-space gravel hardscaping.",
    craftsmanshipSolution:
      "Set concrete cylinder piers under the main timber chassis and dressed the perimeter with crushed granite.",
    highlights: ["980 Sq Ft", "Defensible Hardscape", "Steel Entry Railing"],
    image: {
      url: "/images/gallery/gal-10.jpg",
      localPath: "/images/gallery/gal-10.jpg",
      alt: "Stained-wood woodland cabin with illuminated entry and gravel firepit lounge",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-10.jpg",
        localPath: "/images/gallery/gal-10.jpg",
        alt: "Cabin entry stairs and gravel firepit patio",
      },
    ],
  },
  {
    id: "gal-12",
    title: "Skylight Stone & Cedar-Bench Walk-In Spa Shower",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "190 Sq Ft • Primary Shower Suite",
    duration: "5 Weeks",
    scopeSummary:
      "Custom skylight walk-in shower uniting wood-look porcelain accent tile, stone wall tiles, built-in slatted L-bench, and matte bronze hardware.",
    challenge:
      "Transforming a dark interior bath into a sunlit spa wet zone with zero-maintenance moisture protection.",
    craftsmanshipSolution:
      "Framed an overhead skylight well, membrane-waterproofed the entire enclosure, and tiled the L-bench seamlessly.",
    highlights: ["Skylight Wet Zone", "Built-In Spa Bench", "Bronze Hardware"],
    image: {
      url: "/images/gallery/gal-12.jpg",
      localPath: "/images/gallery/gal-12.jpg",
      alt: "Skylit stone and cedar-tile walk-in shower with built-in bench",
      objectPosition: "object-[50%_35%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-12.jpg",
        localPath: "/images/gallery/gal-12.jpg",
        alt: "Skylight overhead and slatted bench shower interior",
      },
    ],
  },
  {
    id: "gal-13",
    title: "Sonoma Frameless Glass & Chevron Tile Bath Suite",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Windsor, CA",
    year: "2024",
    sqftOrScale: "210 Sq Ft • Primary Bath Suite",
    duration: "5 Weeks",
    scopeSummary:
      "Half-wall frameless glass walk-in shower with stone mosaic pan, oversized recessed shampoo niche, custom painted vanity, and chevron plank floor tile.",
    challenge:
      "Existing raised subfloor and drain layout needed lowering and re-sloping to achieve a crisp walk-in shower footprint.",
    craftsmanshipSolution:
      "Reinforced floor joists to code, applied flood-tested waterproofing membrane, and set linear tilework and frameless glass panels.",
    highlights: ["Frameless Half-Wall", "Flood-Tested Pan", "Recessed Shower Niche"],
    image: {
      url: "/images/gallery/gal-13.jpg",
      localPath: "/images/gallery/gal-13.jpg",
      alt: "Frameless glass walk-in shower and custom vanity remodel in Windsor, CA",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-13.jpg",
        localPath: "/images/gallery/gal-13.jpg",
        alt: "Frameless shower enclosure and custom vanity",
      },
    ],
  },
  {
    id: "gal-14",
    title: "Crisp White & Wood-Plank Curbless Glass Bath",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Clovis, CA",
    year: "2024",
    sqftOrScale: "110 Sq Ft • Guest Bath Suite",
    duration: "4 Weeks",
    scopeSummary:
      "Compact architectural bath featuring floating white porcelain basin, black-trim window, wood-plank shower wall, and black-framed glass screen.",
    challenge:
      "Maximizing elbow room and visual width inside a tight guest bathroom footprint.",
    craftsmanshipSolution:
      "Hung a wall-mounted vanity basin paired with a single architectural glass wet-room panel.",
    highlights: ["Matte-Black Trim", "Wall-Mounted Basin", "Wood-Plank Porcelain"],
    image: {
      url: "/images/gallery/gal-14.jpg",
      localPath: "/images/gallery/gal-14.jpg",
      alt: "Modern white and wood-plank tiled walk-in shower with black glass screen",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-14.jpg",
        localPath: "/images/gallery/gal-14.jpg",
        alt: "Wall-hung vanity and black-framed walk-in shower",
      },
    ],
  },
  {
    id: "gal-15",
    title: "Linear Porcelain Half-Wall Walk-In Pebble Shower",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Windsor, CA",
    year: "2024",
    sqftOrScale: "160 Sq Ft • Primary Bath Remodel",
    duration: "5 Weeks",
    scopeSummary:
      "Spacious walk-in shower wrapped in linear vein-cut grey porcelain tile, custom half-wall glass return, and natural river-pebble shower floor.",
    challenge:
      "Re-sloping an old cast-iron shower pan drain for uninterrupted slip-resistant pebble tile drainage.",
    craftsmanshipSolution:
      "Recessed mortar pan, heat-fused membrane seams, and mitered tile bullnose caps along the knee wall.",
    highlights: ["River-Pebble Pan", "Vein-Cut Porcelain", "Knee-Wall Return"],
    image: {
      url: "/images/gallery/gal-15.jpg",
      localPath: "/images/gallery/gal-15.jpg",
      alt: "Grey linear porcelain tile walk-in shower with half-wall glass and pebble pan",
      objectPosition: "object-[50%_48%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-15.jpg",
        localPath: "/images/gallery/gal-15.jpg",
        alt: "Linear tile enclosure and pebble floor pan",
      },
    ],
  },
  {
    id: "gal-16",
    title: "Matte-Black Steel-Grid Door & Plank Tile Bath",
    category: "Kitchen & Bath Remodels",
    serviceSlug: "kitchen-bath-remodels",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "130 Sq Ft • Architectural Bath Remodel",
    duration: "4 Weeks",
    scopeSummary:
      "Industrial-luxe bathroom combining matte-black muntin-grid shower enclosure, seamless warm wood-plank shower floor, and concealed in-wall toilet carrier.",
    challenge:
      "Framing a concealed carrier wall cleanly while maintaining flush alignment with porcelain stone tiles.",
    craftsmanshipSolution:
      "Framed double studs for the carrier tank, built an offset storage ledge, and hung the black steel pivot door.",
    highlights: ["Concealed Carrier", "Steel-Grid Shower Door", "Plank-Tile Drain"],
    image: {
      url: "/images/gallery/gal-16.jpg",
      localPath: "/images/gallery/gal-16.jpg",
      alt: "Bathroom remodel with black steel-grid glass shower door and floating toilet",
      objectPosition: "object-[50%_40%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-16.jpg",
        localPath: "/images/gallery/gal-16.jpg",
        alt: "Steel-grid pivot shower enclosure and built-in ledge",
      },
    ],
  },
  {
    id: "gal-20",
    title: "Timber Truss Porch Framing & Wrap-Around Stairs",
    category: "Decks",
    serviceSlug: "decks",
    location: "Clovis, CA",
    year: "2025",
    sqftOrScale: "420 Sq Ft • Porch Roof & Stair Framing",
    duration: "3 Weeks",
    scopeSummary:
      "Structural heavy-timber corner-post gable porch roof over wrap-around cedar stair treads and perimeter wood balustrades.",
    challenge:
      "Aligning dual gable ridges seamlessly at a central corner timber post over stepped masonry patio pavers.",
    craftsmanshipSolution:
      "Framed double king-post gables with precision seat cuts and custom mitered stair risers on paved patio base.",
    highlights: ["Dual Gable Trusses", "Wrap-Around Stairs", "Paver Landing"],
    image: {
      url: "/images/gallery/gal-20.jpg",
      localPath: "/images/gallery/gal-20.jpg",
      alt: "Heavy timber corner-post gable porch and wrap-around stairs",
      objectPosition: "object-[50%_40%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-20.jpg",
        localPath: "/images/gallery/gal-20.jpg",
        alt: "Corner timber post, gable trusses, and wrap stairs",
      },
    ],
  },
  {
    id: "gal-21",
    title: "Elevated Redwood Exterior Staircase & Precision Rail",
    category: "Decks",
    serviceSlug: "decks",
    location: "Oakhurst, CA",
    year: "2025",
    sqftOrScale: "Second-Story Exterior Access Stair",
    duration: "3 Weeks",
    scopeSummary:
      "Structural pressure-framed redwood exterior staircase featuring notched stringers, concrete base piers, heavy post hardware, and plumb baluster rails.",
    challenge:
      "Spanning a full second-story rise on concrete without encroaching on lower patio clearance.",
    craftsmanshipSolution:
      "Calculated code-compliant 7.25-inch risers, anchored steel post bases into cured concrete, and plumbed continuous rails.",
    highlights: ["Structural Stringers", "Steel Post Bases", "Plumb Redwood Rails"],
    image: {
      url: "/images/gallery/gal-21.jpg",
      localPath: "/images/gallery/gal-21.jpg",
      alt: "Elevated redwood deck staircase and handrail framing anchored on concrete patio",
      objectPosition: "object-[50%_54%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-21.jpg",
        localPath: "/images/gallery/gal-21.jpg",
        alt: "Elevated exterior staircase and handrail framing",
      },
    ],
  },
  {
    id: "gal-22",
    title: "Second-Story Exposed Redwood Balcony Framing",
    category: "Decks",
    serviceSlug: "decks",
    location: "Fresno, CA",
    year: "2025",
    sqftOrScale: "360 Sq Ft • Upper Balcony Structure",
    duration: "3 Weeks",
    scopeSummary:
      "Precision joist framing, Simpson steel hanger hardware, and upper redwood safety railings over a stucco patio residence.",
    challenge:
      "Tying structural rim beams into second-floor stucco framing without thermal bridging or moisture intrusion.",
    craftsmanshipSolution:
      "Cut back stucco cleanly for galvanized Z-flashing, lagged structural ledgers, and hung full-depth joists.",
    highlights: ["Flashed House Ledger", "Heavy Joist Framing", "Code Baluster Spacing"],
    image: {
      url: "/images/gallery/gal-22.jpg",
      localPath: "/images/gallery/gal-22.jpg",
      alt: "Underside joist framing and railing structure of second-story redwood deck",
      objectPosition: "object-[50%_38%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-22.jpg",
        localPath: "/images/gallery/gal-22.jpg",
        alt: "Exposed deck joists and galvanized hanger hardware",
      },
    ],
  },
  {
    id: "gal-23",
    title: "Covered Douglas-Fir Timber Porch & Chimney Addition",
    category: "Decks",
    serviceSlug: "decks",
    location: "Clovis, CA",
    year: "2024",
    sqftOrScale: "320 Sq Ft • Covered Porch & Slab",
    duration: "4 Weeks",
    scopeSummary:
      "Attached shed-roof covered porch tied cleanly next to an existing masonry brick chimney with steel post bases, timber rafters, and custom balustrade.",
    challenge:
      "Flashing a sloped porch roof tightly against irregular historic brick masonry without future leaks.",
    craftsmanshipSolution:
      "Cut stepped reglet counter-flashing into mortar joints, set 6x6 timber posts on elevated bases, and enclosed porch rails.",
    highlights: ["Reglet Brick Flashing", "6x6 Timber Posts", "Architectural Rafters"],
    image: {
      url: "/images/gallery/gal-23.jpg",
      localPath: "/images/gallery/gal-23.jpg",
      alt: "Attached timber covered porch addition beside brick chimney in Clovis, CA",
      objectPosition: "object-[50%_62%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-23.jpg",
        localPath: "/images/gallery/gal-23.jpg",
        alt: "Covered timber porch beams, railings, and masonry flashing",
      },
    ],
  },
  {
    id: "gal-25",
    title: "Radial Turret & Multi-Pitch Roof Sheathing",
    category: "New Construction",
    serviceSlug: "new-construction",
    location: "Windsor, CA",
    year: "2024",
    sqftOrScale: "3,400 Sq Ft • Estate Roof Engineering",
    duration: "14 Weeks",
    scopeSummary:
      "Upward framing study of a circular radial turret intersected with compound hip valleys, collar ties, and structural plywood sheathing.",
    challenge:
      "Aligning circular top-plate curvature smoothly with straight dormer valleys under coastal wind uplift loads.",
    craftsmanshipSolution:
      "Bent layered circular plates on site and tied every radial rafter with structural steel hurricane clips.",
    highlights: ["Conical Turret", "Structural Sheathing", "Uplift Clip Hardware"],
    image: {
      url: "/images/gallery/gal-25.jpg",
      localPath: "/images/gallery/gal-25.jpg",
      alt: "Crane-angle view of radial turret and hip roof plywood sheathing under framing",
      objectPosition: "object-[50%_40%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-25.jpg",
        localPath: "/images/gallery/gal-25.jpg",
        alt: "Conical turret framing and valley roof geometry",
      },
    ],
  },
  {
    id: "gal-27",
    title: "Aerial Radial Turret & Multi-Hip Roof Framing",
    category: "New Construction",
    serviceSlug: "new-construction",
    location: "Windsor, CA",
    year: "2024",
    sqftOrScale: "3,400 Sq Ft • Complex Roof Structure",
    duration: "14 Weeks",
    scopeSummary:
      "Precision overhead roof carpentry showing interlocking radial turret rafters, compound hip ridges, and structural OSB sheathing across a custom estate footprint.",
    challenge:
      "Tying conical turret geometry cleanly into compound main-house hip valleys under strict coastal wind and seismic engineering.",
    craftsmanshipSolution:
      "Custom-cut jack and valley rafters with double top plates and structural hurricane tie connectors before slate roof installation.",
    highlights: ["Radial Turret Rafters", "Compound Hip Valleys", "Seismic Roof Tie-In"],
    image: {
      url: "/images/gallery/gal-27.jpg",
      localPath: "/images/gallery/gal-27.jpg",
      alt: "Overhead structural framing of radial turret rafters and multi-hip roof sheathing",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-27.jpg",
        localPath: "/images/gallery/gal-27.jpg",
        alt: "Overhead radial turret and hip roof framing",
      },
    ],
  },
  {
    id: "gal-28",
    title: "Dual-Gable Lap & Cedar-Shingle Detached ADU",
    category: "ADUs",
    serviceSlug: "adus",
    location: "Clovis, CA",
    year: "2024",
    sqftOrScale: "780 Sq Ft • 2 Bed / 1 Bath",
    duration: "16 Weeks",
    scopeSummary:
      "Detached backyard ADU featuring horizontal lap and scalloped cedar-shingle siding, covered column entry porch, and Class-A architectural shingle roofing.",
    challenge:
      "Matching classic heritage neighborhood architecture with full modern plumbing, mechanical, and Title 24 envelope compliance.",
    craftsmanshipSolution:
      "Framed dual street-facing gables over a perimeter concrete stem wall with covered front entry column and insulated glazing.",
    highlights: ["Dual Gable Elevation", "Cedar Shingle Accents", "Covered Entry Porch"],
    image: {
      url: "/images/gallery/gal-28.jpg",
      localPath: "/images/gallery/gal-28.jpg",
      alt: "Detached dual-gable backyard ADU with horizontal lap siding and column porch",
      objectPosition: "object-[50%_45%]",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-28.jpg",
        localPath: "/images/gallery/gal-28.jpg",
        alt: "Dual-gable backyard ADU exterior",
      },
    ],
  },
];

export const BEFORE_AFTER_COMPARISON: BeforeAfterItem = {
  id: "ba-fresno-kitchen-transformation",
  title: "Open Slab & Framing to Covered Douglas-Fir Porch Addition",
  location: "Clovis, CA",
  category: "Decks, Covered Porches & Structural Craft",
  summary:
    "Drag the handle or use keyboard arrow keys to compare the bare concrete footing forms, exposed wall sheathing, and rough-framed doorway on the left against the completed attached Douglas-fir covered porch with custom cedar balustrade, painted siding, black double entry doors, and concrete patio on the right.",
  beforeLabel: "BEFORE",
  afterLabel: "AFTER",
  scopeHighlights: [
    "Formed concrete footings & rebar apron",
    "Bare OSB sheathing & wall ledger prep",
    "Completed Douglas-fir porch & rafters",
    "Custom cedar guardrails & trim finish",
  ],
  beforeImage: {
    url: "/images/projects/before.jpg",
    localPath: "/images/projects/before.jpg",
    alt: "Before: Exposed OSB sheathing, wall ledger, rebar concrete foundation forms, and rough-framed doorway during active backyard porch addition",
    objectPosition: "object-center",
  },
  afterImage: {
    url: "/images/projects/after.jpg",
    localPath: "/images/projects/after.jpg",
    alt: "After: Completed attached Douglas-fir covered patio porch with chamfered rafters, custom wood railings, concrete pad, siding, and black double doors",
    objectPosition: "object-center",
  },
};

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "On-Site Consultation & Free Estimate",
    subtitle: "Free Walkthrough • English & Español",
    description:
      "We visit your property in Fresno, Clovis, Oakhurst, Windsor, Dunlap, or neighboring areas to evaluate structure, take accurate field measurements, review your design goals, and provide a clear written estimate at zero cost.",
    deliverables: [
      "On-site structural & access inspection",
      "Transparent line-item Free Estimate",
      "English or Español consultation with leadership",
    ],
  },
  {
    number: "02",
    title: "Architectural Planning & CA Permitting",
    subtitle: "Drawings, Engineering & City/County Approvals",
    description:
      "Before breaking ground or starting demolition, we align architectural plans, Title 24 energy compliance, structural engineering, material selections, and municipal permit approvals so pricing and schedules stay locked.",
    deliverables: [
      "Title 24 & structural engineering coordination",
      "City & county permit submittals",
      "Milestone schedule & finish confirmation",
    ],
  },
  {
    number: "03",
    title: "Precision Framing & Craftsmanship",
    subtitle: "Structural-First Execution & Clean Job Sites",
    description:
      "Our licensed crew builds from the bones outward—engineered footings, seismic framing, roof dry-in, waterproofing membranes, MEP rough-ins, and tailored cabinetry and stonework—with clean daily job-site care.",
    deliverables: [
      "Code-verified framing, plumbing & electrical",
      "Scheduled municipal inspection sign-offs",
      "Direct VP oversight & clean daily wrap-up",
    ],
  },
  {
    number: "04",
    title: "Final Walkthrough & Handover",
    subtitle: "Detailed Quality Inspection & Peace of Mind",
    description:
      "We walk every square foot with you—testing doors, cabinetry, lighting, plumbing fixtures, and exterior finishes—completing every punch-list item prior to final key handover.",
    deliverables: [
      "Room-by-room final quality checklist",
      "System & material care walkthrough",
      "Backed by CA Contractor LIC #1160042",
    ],
  },
] as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    homeowner: "Carlos & Elena M.",
    location: "Fresno, CA",
    projectType: "Kitchen & Bath Remodels",
    quote:
      "Arely and the Sequoia Builders team transformed our closed-off kitchen and primary bathroom. Being able to discuss every detail in Spanish and English made our whole family feel confident from day one.",
  },
  {
    id: "test-2",
    homeowner: "David R.",
    location: "Clovis, CA",
    projectType: "Detached Backyard ADU",
    quote:
      "From foundation trenching to the final city inspection, the crew kept our backyard clean and stayed ahead of every milestone. Our new ADU looks like it has always belonged on the property.",
  },
  {
    id: "test-3",
    homeowner: "Sandra & Mark T.",
    location: "Oakhurst, CA",
    projectType: "Cabins & Elevated Decks",
    quote:
      "Our sloped mountain lot needed real structural care. Sequoia Builders poured rock-solid piers and built a cedar deck and cabin framing that feels built for generations.",
  },
  {
    id: "test-4",
    homeowner: "Patricia H.",
    location: "Windsor, CA",
    projectType: "New Construction & Whole-Home Remodel",
    quote:
      "Having one licensed contractor handle our new roof, siding, windows, and interior remodel saved months of stress. Their pricing was clear and the finish work is exceptional.",
  },
];

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    id: "area-dunlap",
    city: "Dunlap",
    state: "CA",
    region: "Headquarters • Kings Canyon Corridor",
    isHeadquarters: true,
    headline: "Dunlap Headquarters — Foothill Cabins, Decks & Remodeling",
    description:
      "Headquartered at 35671 E Kings Canyon Rd, Dunlap, CA 93621, Sequoia Builders & Remodeled Inc serves Dunlap and neighboring foothill communities with custom mountain cabins, hillside decks, ADUs, and ground-up construction.",
    localFocus:
      "Conveniently positioned along Highway 180 to serve Sierra foothill parcels as well as Valley cities.",
    popularProjects: [
      "Custom foothill & mountain cabins",
      "Elevated timber decks & staircases",
      "Detached ADUs & guest houses",
      "Pitched metal & architectural roofing",
    ],
    nearbyCommunities: ["Miramonte", "Squaw Valley", "Badger", "Pinehurst", "Orange Cove"],
    image: {
      url: "/images/gallery/gal-04.jpg",
      localPath: "/images/gallery/gal-04.jpg",
      alt: "Mountain standing-seam cabin construction near Dunlap, California headquarters",
      objectPosition: "object-[50%_38%]",
    },
  },
  {
    id: "area-fresno",
    city: "Fresno",
    state: "CA",
    region: "Central San Joaquin Valley",
    headline: "Fresno ADUs, Kitchen & Bath Remodels & Covered Patios",
    description:
      "Serving neighborhoods from Woodward Park, Fig Garden, and Sunnyside to central Fresno with permitted backyard ADUs, open-concept kitchen remodels, custom decks and pergolas, and full residential renovations.",
    localFocus:
      "Engineered for Central Valley heat with cool-roof assemblies, shaded pergolas, and Title 24 efficient glazing.",
    popularProjects: [
      "Detached & garage-conversion ADUs",
      "Kitchen wall removals & quartz islands",
      "Decks, pergolas & insulated patio covers",
      "Whole-home remodeling & roofing",
    ],
    nearbyCommunities: ["Fig Garden", "Woodward Park", "Sunnyside", "Madera", "Selma"],
    image: {
      url: "/images/gallery/gal-19.jpg",
      localPath: "/images/gallery/gal-19.jpg",
      alt: "Heavy-timber king-post truss covered patio deck and stairs in Fresno, CA",
      objectPosition: "object-[50%_46%]",
    },
  },
  {
    id: "area-clovis",
    city: "Clovis",
    state: "CA",
    region: "Fresno County East",
    headline: "Clovis New Construction, ADUs & Luxury Kitchen Remodels",
    description:
      "Helping Clovis homeowners expand living space through ground-up residential construction, architectural kitchen and bathroom suites, backyard ADUs, and custom pergolas and decks.",
    localFocus:
      "Clean architectural proportions, HOA-conscious exterior finishes, and streamlined City of Clovis permitting.",
    popularProjects: [
      "Ground-up new construction homes",
      "Multigenerational backyard ADUs",
      "Curbless tiled showers & custom kitchens",
      "Composite decks & covered patios",
    ],
    nearbyCommunities: ["Old Town Clovis", "Tarpey Village", "Sanger", "Fowler", "Reedley"],
    image: {
      url: "/images/gallery/gal-24.jpg",
      localPath: "/images/gallery/gal-24.jpg",
      alt: "Custom stucco loggia home and covered pergola patio in Clovis, CA",
      objectPosition: "object-[50%_45%]",
    },
  },
  {
    id: "area-oakhurst",
    city: "Oakhurst",
    state: "CA",
    region: "Sierra Foothills & Highway 41 Corridor",
    headline: "Oakhurst Custom Cabins, Mountain Decks & New Construction",
    description:
      "Specialized foothill and mountain construction around Oakhurst, Bass Lake, and Coarsegold—building custom timber cabins, hillside view decks, staircases, and weather-tough pitched roofing.",
    localFocus:
      "Built for elevation, slope drainage, snow-load framing, and wildfire-conscious exterior materials.",
    popularProjects: [
      "Custom timber & stone cabins",
      "Elevated hillside decks & exterior stairs",
      "Class-A metal & architectural roofing",
      "Cabin kitchen, bath & siding upgrades",
    ],
    nearbyCommunities: ["Bass Lake", "Coarsegold", "Ahwahnee", "Mariposa", "North Fork"],
    image: {
      url: "/images/gallery/gal-18.jpg",
      localPath: "/images/gallery/gal-18.jpg",
      alt: "Two-story custom covered timber deck built in Oakhurst pines",
      objectPosition: "object-[50%_38%]",
    },
  },
  {
    id: "area-windsor",
    city: "Windsor",
    state: "CA",
    region: "Sonoma County & Northern California",
    headline: "Windsor & North Bay Remodels, ADUs & New Construction",
    description:
      "Delivering refined full-home renovations, wine-country backyard ADUs, spa-grade bathrooms, and redwood outdoor decks across Windsor and surrounding Northern California communities.",
    localFocus:
      "Tailored to Sonoma County architectural tastes, indoor-outdoor flow, and seismic & fire-resilient building standards.",
    popularProjects: [
      "Full-home renovations & new construction",
      "Modern guest houses & rental ADUs",
      "Spa-grade bathrooms & chef kitchens",
      "Redwood pergolas & entertainment decks",
    ],
    nearbyCommunities: ["Healdsburg", "Santa Rosa", "Sebastopol", "Petaluma", "Sonoma"],
    image: {
      url: "/images/gallery/gal-13.jpg",
      localPath: "/images/gallery/gal-13.jpg",
      alt: "Frameless glass shower and custom tile suite remodel in Windsor, CA",
      objectPosition: "object-[50%_45%]",
    },
  },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: "faq-license",
    category: "General & Licensing",
    question: "Is Sequoia Builders & Remodeled Inc licensed in California?",
    leadAnswer:
      "Yes—Sequoia Builders & Remodeled Inc is an active California General Building Contractor operating under CA LIC #1160042.",
    details:
      "We pull required city and county building permits, follow California Building Code (CBC) and Title 24 energy standards, and coordinate every municipal inspection through final sign-off.",
  },
  {
    id: "faq-bilingual",
    category: "General & Licensing",
    question: "Do you offer free estimates and communication in Spanish (Español)?",
    leadAnswer:
      "Yes—Hablamos Español — Estimados Gratis. Our leadership and site team provide free estimates, written proposals, and daily project updates in both English and Spanish.",
    details:
      "Every homeowner works directly with people they understand and trust, with clear communication around pricing, schedule, and design details.",
  },
  {
    id: "faq-areas-hours",
    category: "General & Licensing",
    question: "Where are you located, what are your hours, and which areas do you serve?",
    leadAnswer:
      "Our office is at 35671 E Kings Canyon Rd, Dunlap, CA 93621 (Mon–Fri, 8:00 AM – 5:00 PM), serving Fresno, Clovis, Oakhurst, Windsor, Dunlap, and surrounding Central & Northern California.",
    details:
      "Call (559) 480-9933 or email sequoiabuilders@icloud.com to confirm on-site free estimate scheduling for your property.",
  },
  {
    id: "faq-estimate-cost",
    category: "Estimates & Permits",
    question: "How does your free on-site estimate process work?",
    leadAnswer:
      "Every estimate begins with a free on-site consultation where we inspect structure, take measurements, discuss finishes, and deliver a clear written scope—with zero obligation.",
    details:
      "Reviewing your foundation, electrical panel, roofline, and lot access in person allows us to give realistic pricing and timeline expectations.",
  },
  {
    id: "faq-permits",
    category: "Estimates & Permits",
    question: "Who handles architectural plans and city or county permits?",
    leadAnswer:
      "Sequoia Builders coordinates permit applications, Title 24 documentation, and municipal inspections, working with your existing plans or connecting you with trusted engineers.",
    details:
      "Proper permitting protects your safety, insurance coverage, and property value across Fresno, Clovis, Madera County, Dunlap, and Sonoma County.",
  },
  {
    id: "faq-adu-timeline",
    category: "ADUs & Cabins",
    question: "How long does it take to build a detached backyard ADU?",
    leadAnswer:
      "Construction of most detached ADUs takes 14 to 20 weeks after permits issue, depending on square footage, utility hookups, and finish selections.",
    details:
      "Garage conversions move faster, while custom mountain cabins in Oakhurst or Dunlap depend on lot grading and foundation engineering.",
  },
  {
    id: "faq-cabin-builds",
    category: "ADUs & Cabins",
    question: "What is included in your ground-up custom Cabin builds?",
    leadAnswer:
      "Our Cabins service covers hillside foundations, structural wood framing, high-R insulation, stone/wood exterior siding, pitched metal or shingle roofing, and turnkey interiors.",
    details:
      "We tailor framing, snow-load engineering, and wildfire-conscious exterior cladding to Sierra foothill and mountain conditions.",
  },
  {
    id: "faq-kitchen-bath-timeline",
    category: "Remodels & Decks",
    question: "How long does a typical kitchen or bathroom remodel take?",
    leadAnswer:
      "Bathroom remodels typically take 3 to 5 weeks, while full kitchen remodels run 6 to 10 weeks depending on structural wall changes and custom cabinet lead times.",
    details:
      "We order long-lead cabinetry, stone slabs, tile, and plumbing valves ahead of demolition day so your home isn't left waiting.",
  },
  {
    id: "faq-deck-pergola",
    category: "Remodels & Decks",
    question: "Do your Decks services include stairs, pergolas, and covered patios?",
    leadAnswer:
      "Yes—we build multi-level redwood and composite decks, custom staircases, modern pergolas, and insulated covered patio structures.",
    details:
      "Every structure is anchored with engineered concrete piers, flashed house ledgers, and clean architectural transitions.",
  },
];
