export interface ServiceCategory {
  id: string;
  title: string;
  group: 'roll-off' | 'specialty';
  summary: string;
  bestFor: string;
  href: string;
}

export interface ContainerSize {
  id: string;
  label: string;
  yards: number;
  dimensions: string;
  truckLoads: string;
  idealProjects: string[];
  guidance: string;
}

export interface MaterialGroup {
  id: 'everyday' | 'provider-matched' | 'restricted';
  tabLabel: string;
  headline: string;
  description: string;
  items: string[];
  guidanceNote: string;
}

export interface CostFactor {
  number: string;
  title: string;
  explanation: string;
}

export interface CoverageArea {
  name: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_LOGO_URL =
  'https://photos.astrobins.com/media_4fdcbdac-31b6-46ca-a70c-efb386cd380a/logo/142c375b38a2001a589b4944a5e1731b/astro-bins-golden-orbit-logo-phone.avif';

export const TARGET_URLS = {
  home: 'https://astrobins.com/',
  about: 'https://astrobins.com/about',
  methodology: 'https://astrobins.com/resources/methodology',
  services: 'https://astrobins.com/services',
  howWeMakeMoney: 'https://astrobins.com/how-we-make-money',
  reportIssue: 'https://astrobins.com/report-a-listing-issue',
  faq: 'https://astrobins.com/frequently-asked-questions',
  guides: 'https://astrobins.com/guides',
  contact: 'https://astrobins.com/contact',
} as const;

export const INTERNAL_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Size & Material Guide', href: '#guides' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const DIRECTORY_PILLARS = [
  {
    index: '01',
    title: 'Transparent Business Info',
    detail: 'Verify service areas, container availability, and contact options before reaching out.',
  },
  {
    index: '02',
    title: 'Customer Review Insights',
    detail: 'Surface real patterns on delivery punctuality, communication, and billing clarity.',
  },
  {
    index: '03',
    title: 'Local Provider Comparisons',
    detail: 'Evaluate independent Greater Houston haulers side by side by project type.',
  },
  {
    index: '04',
    title: 'Direct Company Enquiries',
    detail: 'Contact your preferred local provider directly to confirm quotes and scheduling.',
  },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'roll-off',
    title: 'Roll-Off Dumpster Rental',
    group: 'roll-off',
    summary: 'Open-top steel containers delivered on specialized roll-off trucks for flexible loading.',
    bestFor: 'Home remodels, driveway cleanouts, and multi-day job sites',
    href: TARGET_URLS.services,
  },
  {
    id: 'residential',
    title: 'Residential Dumpster Rental',
    group: 'roll-off',
    summary: 'Driveway-sized containers suited for household decluttering, moving, and estate cleanups.',
    bestFor: 'Garages, attics, basements, and moving prep',
    href: TARGET_URLS.services,
  },
  {
    id: 'construction',
    title: 'Construction Dumpster Rental',
    group: 'roll-off',
    summary: 'High-capacity containers built for framing lumber, drywall, flooring, and demo debris.',
    bestFor: 'Contractors, builds, and structural renovations',
    href: TARGET_URLS.services,
  },
  {
    id: 'commercial',
    title: 'Commercial Dumpster Rental',
    group: 'roll-off',
    summary: 'Scheduled or project-based containers supporting retail build-outs, offices, and property managers.',
    bestFor: 'Facility turnovers, warehousing, and commercial maintenance',
    href: TARGET_URLS.services,
  },
  {
    id: 'cleanout',
    title: 'Cleanout Dumpster Rental',
    group: 'roll-off',
    summary: 'Dedicated containers for sorting decades of household furniture, boxes, and bulky clutter.',
    bestFor: 'Estate cleanouts, downsizing, and foreclosure turnovers',
    href: TARGET_URLS.services,
  },
  {
    id: 'yard-waste',
    title: 'Yard Waste Dumpster Rental',
    group: 'roll-off',
    summary: 'Containers tailored for branches, storm brush, stumps, and landscaping debris.',
    bestFor: 'Tree trimming, lot clearing, and seasonal yard overhauls',
    href: TARGET_URLS.services,
  },
  {
    id: 'concrete-heavy',
    title: 'Concrete & Heavy Debris Rental',
    group: 'roll-off',
    summary: 'Low-profile containers engineered for dense masonry loads within safe axle weight caps.',
    bestFor: 'Driveway tear-outs, brick, patio slabs, and clean dirt',
    href: TARGET_URLS.services,
  },
  {
    id: 'roofing',
    title: 'Roofing Dumpster Rental',
    group: 'roll-off',
    summary: 'Short-term roll-offs timed around tear-off schedules to keep shingles off lawns and walkways.',
    bestFor: 'Asphalt shingle tear-offs and storm roof replacements',
    href: TARGET_URLS.services,
  },
  {
    id: 'long-term',
    title: 'Long-Term Dumpster Rental',
    group: 'roll-off',
    summary: 'Extended container placements with swap-out options for ongoing multi-phase projects.',
    bestFor: 'Phased construction, property portfolios, and renovations',
    href: TARGET_URLS.services,
  },
  {
    id: 'junk-removal',
    title: 'Junk Removal Services',
    group: 'specialty',
    summary: 'Full-service crews that load and haul unwanted furniture, appliances, and clutter for you.',
    bestFor: 'Single-item pickups, heavy lifting, and tight spaces',
    href: TARGET_URLS.services,
  },
  {
    id: 'debris-removal',
    title: 'Construction Debris Removal',
    group: 'specialty',
    summary: 'On-demand hauling for post-remodel scrap, wood, tile, and job-site cleanup.',
    bestFor: 'Jobs without room for a stationary roll-off container',
    href: TARGET_URLS.services,
  },
  {
    id: 'waste-management',
    title: 'Waste Management Services',
    group: 'specialty',
    summary: 'Broader commercial and residential hauling programs tailored to recurring disposal needs.',
    bestFor: 'Multi-unit properties and ongoing site operations',
    href: TARGET_URLS.services,
  },
  {
    id: 'recycling',
    title: 'Recycling Services',
    group: 'specialty',
    summary: 'Providers prioritizing material sorting, metal recovery, e-waste handling, and landfill diversion.',
    bestFor: 'Eco-conscious cleanouts and specialized material streams',
    href: TARGET_URLS.services,
  },
  {
    id: 'garbage-collection',
    title: 'Garbage Collection Services',
    group: 'specialty',
    summary: 'Routine local pickup providers for households, small businesses, and private developments.',
    bestFor: 'Scheduled curbside or commercial bin service',
    href: TARGET_URLS.services,
  },
];

export const RENTAL_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Pick your container size',
    description:
      'Estimate your debris volume and material weight. When a project sits between two sizes, sizing up helps avoid overflow charges or a second haul.',
  },
  {
    step: '02',
    title: 'Contact a provider & book drop-off',
    description:
      'Compare local Greater Houston companies on Astro Bins, confirm driveway clearance and quote terms directly, and lock in a delivery window.',
  },
  {
    step: '03',
    title: 'Load evenly at your own pace',
    description:
      'Distribute weight balanced front to back, place heavier items first, and keep all debris level below the top rim for safe transport.',
  },
  {
    step: '04',
    title: 'Schedule pickup & haul-away',
    description:
      'Once finished, contact your chosen hauler for pickup or a container exchange—no repeated landfill runs or trailer rentals required.',
  },
] as const;

export const CONTAINER_SIZES: ContainerSize[] = [
  {
    id: '10-yd',
    label: '10-Yard',
    yards: 10,
    dimensions: '~14 × 8 × 3.5 ft',
    truckLoads: '≈ 3 pickup truck loads',
    idealProjects: ['Single-car garage or attic cleanout', 'Small bathroom refresh', 'Heavy concrete, brick, or dirt loads'],
    guidance:
      'Compact footprint fits easily in shorter residential driveways and keeps dense masonry within roadway weight limits.',
  },
  {
    id: '20-yd',
    label: '20-Yard',
    yards: 20,
    dimensions: '~22 × 8 × 4.5 ft',
    truckLoads: '≈ 6 pickup truck loads',
    idealProjects: ['Kitchen or bath remodel', 'Flooring and deck tear-out', 'Multi-room decluttering or roof replacement'],
    guidance:
      'The most versatile all-around residential size—low enough to load comfortably over the side while holding substantial bulky debris.',
  },
  {
    id: '30-yd',
    label: '30-Yard',
    yards: 30,
    dimensions: '~22 × 8 × 6 ft',
    truckLoads: '≈ 9 pickup truck loads',
    idealProjects: ['Whole-home renovation', 'Estate or moving cleanout', 'Mid-size commercial build-out'],
    guidance:
      'Tall 6-foot sidewalls handle large furniture, cabinetry, and framing waste without crowding a standard residential driveway.',
  },
  {
    id: '40-yd',
    label: '40-Yard',
    yards: 40,
    dimensions: '~22 × 8 × 8 ft',
    truckLoads: '≈ 12 pickup truck loads',
    idealProjects: ['Large construction & demolition', 'Commercial warehouse cleanout', 'Major multi-story roof or siding replacement'],
    guidance:
      'Maximum roll-off volume for high-bulk, lighter construction debris. Confirm overhead tree and wire clearance before delivery.',
  },
];

export const PROJECT_QUICK_REFERENCE = [
  { project: 'Garage or attic cleanout', recommendedSize: '10–15 yd' },
  { project: 'Kitchen or bath remodel', recommendedSize: '15–20 yd' },
  { project: 'Whole-home renovation', recommendedSize: '20–30 yd' },
  { project: 'Roof tear-off', recommendedSize: '20–30 yd' },
  { project: 'New construction & demo', recommendedSize: '30–40 yd' },
  { project: 'Estate or moving cleanout', recommendedSize: '20–30 yd' },
] as const;

export const MATERIAL_GROUPS: MaterialGroup[] = [
  {
    id: 'everyday',
    tabLabel: 'Everyday Debris',
    headline: 'Standard household, remodeling, and yard materials',
    description:
      'Most Greater Houston roll-off companies accept common non-hazardous construction and cleanout debris within your container weight allowance.',
    items: [
      'Household junk & furniture',
      'Construction & demolition debris',
      'Asphalt roofing shingles',
      'Yard waste, brush & branches',
      'Drywall, lumber & flooring',
      'Concrete, brick & dirt (dedicated weight caps apply)',
    ],
    guidanceNote: 'Always confirm heavy masonry policies upfront—many providers require a dedicated 10-yard container for pure concrete or soil.',
  },
  {
    id: 'provider-matched',
    tabLabel: 'Special Handling',
    headline: 'Items that require provider-matched services',
    description:
      'Standard roll-offs often exclude specialty items due to recycling rules, yet many local Houston haulers offer dedicated junk removal or diversion programs.',
    items: [
      'Automotive & truck tires',
      'Appliances (refrigerators, freezers, AC units with freon)',
      'Electronics & e-waste',
      'Mattresses & box springs',
      'Separated clean green waste',
      'Mixed heavy debris loads',
    ],
    guidanceNote: 'Check provider profiles on Astro Bins to confirm which local haulers accept specialty items or offer separate pickup.',
  },
  {
    id: 'restricted',
    tabLabel: 'Strictly Restricted',
    headline: 'Regulated hazardous materials never allowed in dumpsters',
    description:
      'Federal, state, and local landfill safety regulations prohibit hazardous substances inside standard roll-off containers or junk trucks.',
    items: [
      'Wet paint, stains & lacquers',
      'Solvents, fuels & industrial chemicals',
      'Motor oil & automotive fluids',
      'Lead-acid & lithium batteries',
      'Asbestos-containing materials',
      'Pressurized propane tanks',
      'Medical or biohazard waste',
    ],
    guidanceNote: 'Dispose of regulated materials safely through your municipal household-hazardous-waste program or a licensed disposal facility.',
  },
];

export const QUOTE_FACTORS: CostFactor[] = [
  {
    number: '01',
    title: 'Container Size & Capacity',
    explanation:
      'Larger cubic-yard containers carry higher base hauling rates, though choosing the right volume upfront prevents costly second-haul charges.',
  },
  {
    number: '02',
    title: 'Rental Period & Extensions',
    explanation:
      'Standard quotes include a fixed multi-day window (commonly a week to ten days), with daily extension rates if your project runs longer.',
  },
  {
    number: '03',
    title: 'Debris Type & Tonnage Cap',
    explanation:
      'Landfills bill haulers by weight. Dense materials like concrete, roofing, or wet timber require higher tonnage allowances or dedicated bins.',
  },
  {
    number: '04',
    title: 'Delivery Distance & Disposal Fees',
    explanation:
      'Local fuel routing across Greater Houston and transfer station tipping fees near your job site directly shape the final provider quote.',
  },
  {
    number: '05',
    title: 'Driveway vs. Street Permits',
    explanation:
      'Private driveway placement typically avoids permitting, whereas placing a roll-off on a public street or right-of-way may require city approval.',
  },
];

export const COVERAGE_AREAS: CoverageArea[] = [
  { name: 'Houston', note: 'Central neighborhoods & inner loop' },
  { name: 'Pasadena', note: 'Residential & industrial corridor' },
  { name: 'Pearland', note: 'South metro residential & remodels' },
  { name: 'The Woodlands', note: 'North metro & tree-lined subdivisions' },
  { name: 'League City', note: 'Bay Area & Clear Lake communities' },
  { name: 'Southwest Houston', note: 'Residential & commercial districts' },
  { name: 'Atascocita', note: 'Northeast Lake Houston area' },
  { name: 'Baytown', note: 'East metro & coastal projects' },
  { name: 'Cypress', note: 'Northwest suburban growth corridor' },
  { name: 'Chinatown Houston', note: 'West-southwest commercial & retail' },
  { name: 'Alief', note: 'West Houston residential & multi-family' },
  { name: 'Greenspoint', note: 'North Houston commercial & logistics' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-astro-bins',
    question: 'What is Astro Bins?',
    answer:
      'Astro Bins is an independent local directory built to help homeowners, contractors, business owners, and property managers find and compare dumpster rental and waste hauling companies in Greater Houston, Texas. We organize provider details, customer review insights, and educational sizing guidance in one place before you request a quote.',
  },
  {
    id: 'direct-provider',
    question: 'Does Astro Bins provide dumpster rentals directly?',
    answer:
      'No. Astro Bins is an informational directory, not a direct dumpster rental or waste removal company. We do not own trucks or containers. Pricing, delivery windows, weight limits, and rental agreements are always confirmed directly with the independent local company you select.',
  },
  {
    id: 'what-sizes',
    question: 'What container sizes are typically available in Houston?',
    answer:
      'Most Greater Houston roll-off providers offer 10-yard, 20-yard, 30-yard, and 40-yard containers, and several also carry intermediate 15-yard or 25-yard bins. Smaller bins work well for single-room cleanouts or heavy concrete, while 30- and 40-yard containers serve whole-home renovations and construction sites.',
  },
  {
    id: 'avoid-hidden-fees',
    question: 'How can I avoid hidden dumpster rental fees?',
    answer:
      'Before booking, ask the provider to confirm an all-in quote that specifies: container size, exact included weight allowance, rental duration, per-day extension terms, delivery/pickup fees, and any surcharges for specialty items (such as mattresses, tires, or appliances). Keep debris level below the rim and stay within the agreed weight cap.',
  },
  {
    id: 'driveway-protection-permits',
    question: 'Do I need a permit, and can a dumpster damage my driveway?',
    answer:
      'Placing a roll-off container on your own private driveway generally does not require a municipal permit, though HOA rules may apply in some neighborhoods. Placing a container on a public street typically requires a city right-of-way permit. To protect concrete or pavers, ask your provider to place wooden boards beneath the container wheels and skids.',
  },
  {
    id: 'rental-vs-junk-removal',
    question: 'What is the difference between dumpster rental and junk removal?',
    answer:
      'With a roll-off dumpster rental, a container is delivered to your property so you or your crew can load debris at your own pace over several days. With full-service junk removal, a crew arrives for a scheduled appointment, does all the lifting and loading, and hauls everything away in a single visit.',
  },
  {
    id: 'guarantees-licensing',
    question: 'Does Astro Bins guarantee provider pricing, licensing, or service quality?',
    answer:
      'No. Because listed companies operate independently, Astro Bins cannot guarantee individual quotes, container availability, licensing status, insurance coverage, or job performance. Always verify current credentials, insurance, and written terms directly with your chosen hauler before scheduling delivery.',
  },
  {
    id: 'prepare-before-booking',
    question: 'What information should I prepare before contacting a provider?',
    answer:
      'Have your delivery address or zip code, estimated project type and debris materials, preferred container size, target delivery and pickup dates, and any driveway constraints (such as narrow gates, low oak branches, or overhead utility lines) ready so the hauler can give you an accurate quote.',
  },
];
