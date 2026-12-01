import { SITE_CONFIG } from "./site-contact"

export type MarketingPage = {
  title: string
  description: string
  h1: string
  paragraphs: string[]
  faqs?: { question: string; answer: string }[]
  /** When true, page is kept out of search indexes (demo / internal context). */
  noindex?: boolean
}

/** Path keys without leading slash (e.g. `silverado-ranch/history`). */
export const MARKETING_PAGES: Record<string, MarketingPage> = {
  "homes-for-sale": {
    title: `Homes for Sale | ${SITE_CONFIG.businessName}`,
    description: `Browse homes for sale in Silverado Ranch, Pewter Valley Estates, and Southwest Las Vegas (89183). Expert buyer guidance from Dr. Jan Duffy. Call ${SITE_CONFIG.phone}.`,
    h1: "Homes for Sale in Silverado Ranch & Pewter Valley Estates",
    paragraphs: [
      "Browse current homes for sale below, then tell Dr. Jan Duffy which ones fit your commute, budget, and must-haves so tours stay focused.",
      "You get buyer help from first search through closing—including offer support and neighborhood context across Henderson and Clark County.",
    ],
  },
  "buy-a-home": {
    title: `Buyer’s Guide | ${SITE_CONFIG.businessName}`,
    description: `Step-by-step buyer guidance for Silverado Ranch and Southwest Las Vegas—including Pewter Valley Estates (89183). Call ${SITE_CONFIG.phone}.`,
    h1: "Buy a Home in Southwest Las Vegas with Confidence",
    paragraphs: [
      "Buying a home is easier when you understand financing timelines, inspections, and how offers are evaluated when several buyers want the same home.",
      "Dr. Jan Duffy helps you turn current listings and recent sales into a practical plan: neighborhoods, property condition, and pricing aligned to your goals.",
      "Start with the home search on this page, then book a short call to build a short list before you spend weekends touring the wrong addresses.",
    ],
  },
  "buyer-checklist": {
    title: `Buyer Checklist | ${SITE_CONFIG.businessName}`,
    description: `A practical buyer checklist for Las Vegas and Henderson—including Silverado Ranch and Pewter Valley Estates. Questions? Call ${SITE_CONFIG.phone}.`,
    h1: "Home Buyer Checklist",
    paragraphs: [
      "Use this page as a lightweight roadmap: budget, lender pre-approval, search criteria, tours, offer strategy, inspections, and closing preparation.",
      "If you want a personalized checklist for Pewter Valley Estates or nearby pockets, reach out for a short consultation.",
    ],
  },
  listings: {
    title: `All Listings | ${SITE_CONFIG.businessName}`,
    description: `View listings and market context for Silverado Ranch, Pewter Valley Estates, and surrounding Las Vegas communities. Call ${SITE_CONFIG.phone}.`,
    h1: "Browse Listings",
    paragraphs: [
      "Use the home search below for current listings, with local context for Silverado Ranch and the broader Southwest Las Vegas market.",
      "For a curated short list based on your must-haves, contact Dr. Jan Duffy for a buyer strategy session.",
    ],
  },
  "investment-properties": {
    title: `Investment Properties | ${SITE_CONFIG.businessName}`,
    description: `Investment real estate in Las Vegas and Henderson—including Silverado Ranch and existing-home opportunities near Pewter Valley Estates. Call ${SITE_CONFIG.phone}.`,
    h1: "Investment Properties in Las Vegas & Henderson",
    paragraphs: [
      "Investors benefit from clear rent comparisons, homeowners association rules, and realistic renovation timelines—especially in older neighborhoods with steady renter demand.",
      "Dr. Jan Duffy can help you compare scenarios and connect you with trusted local vendors when needed. This is not tax or legal advice; consult licensed professionals for those topics.",
      "For Silverado Ranch and nearby 89183 pockets, the numbers usually depend on realistic rent assumptions, empty-month expectations, homeowners association rules, and property condition—not list price alone.",
      "A practical investment review compares hold-as-rental, light-value-add, and long-term appreciation scenarios using conservative assumptions for repair and carrying costs.",
    ],
    faqs: [
      {
        question: "What should investors review before buying in Silverado Ranch?",
        answer:
          "Start with nearby rent examples, homeowners association restrictions, expected maintenance, and empty-month assumptions. Then model cash flow with conservative loan and operating costs.",
      },
      {
        question: "How do I compare two investment homes fairly?",
        answer:
          "Use a side-by-side model including purchase price, projected rent, taxes, insurance, homeowners association dues, repairs, and loan terms so each option is evaluated on the same basis.",
      },
      {
        question: "Is this investment guidance legal or tax advice?",
        answer:
          "No. This is general real estate guidance only. For tax and legal decisions, consult licensed CPAs and attorneys.",
      },
    ],
  },
  "sell-your-home": {
    title: `Sell Your Home | ${SITE_CONFIG.businessName}`,
    description: `Sell your Silverado Ranch or Southwest Las Vegas home with a pricing and marketing plan aligned to today’s buyer behavior. Call ${SITE_CONFIG.phone}.`,
    h1: "Sell Your Home with a Clear Plan",
    paragraphs: [
      "Selling starts with accurate pricing, strong presentation, and a marketing plan designed for how buyers search online.",
      "Dr. Jan Duffy supports sellers with preparation guidance, listing strategy, negotiation, and a communication cadence you can count on.",
      "In 89183 and nearby Silverado Ranch pockets, pricing performs best when comparable sales are adjusted for condition, lot position, updates, and showing readiness.",
      "Most strong launches focus on high-impact preparation first: photo-ready presentation, curb appeal, and repairs that reduce buyer objections early.",
    ],
    faqs: [
      {
        question: "How is listing price set for Silverado Ranch homes?",
        answer:
          "Pricing starts with recent sold comparables and active competition, then adjusts for upgrades, condition, lot factors, and expected buyer demand in your segment.",
      },
      {
        question: "What should I do before putting my home on market?",
        answer:
          "Prioritize staging basics, decluttering, high-visibility repairs, and photo preparation. Early presentation quality often drives showing activity and offer strength.",
      },
      {
        question: "How quickly can I begin the selling process?",
        answer:
          "Most sellers can begin with a short consultation, valuation review, and launch plan. Timeline depends on property condition and your target listing date.",
      },
    ],
  },
  "home-valuation": {
    title: `Free Home Valuation | ${SITE_CONFIG.businessName}`,
    description: `Request a home valuation for Silverado Ranch, Pewter Valley Estates, and Southwest Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Home Valuation Request",
    paragraphs: [
      "A valuation should combine recent comparable sales, current competition, and the specifics that make your home stand out.",
      "Share a few details and Dr. Jan Duffy will follow up with a thoughtful range and next steps—without pressure.",
    ],
  },
  "market-analysis": {
    title: `Market Analysis | ${SITE_CONFIG.businessName}`,
    description: `Neighborhood-level market context for Silverado Ranch, Pewter Valley Estates, and Southwest Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Local Market Analysis",
    paragraphs: [
      "Market analysis is most useful when it connects trends to your exact segment: price band, floor plan, and condition.",
      "Use this page as a starting point, then request a tailored snapshot for your address and timeline.",
    ],
  },
  "selling-checklist": {
    title: `Selling Checklist | ${SITE_CONFIG.businessName}`,
    description: `A seller checklist for Las Vegas and Henderson—including Silverado Ranch and Pewter Valley Estates. Call ${SITE_CONFIG.phone}.`,
    h1: "Home Selling Checklist",
    paragraphs: [
      "From pre-list repairs to disclosure preparation, a checklist keeps the process organized and reduces surprises.",
      "If you want a customized timeline for your property, reach out to align photography, listing date, and showing strategy.",
    ],
  },
  neighborhood: {
    title: `Pewter Valley Estates Neighborhood | ${SITE_CONFIG.businessName}`,
    description: `Neighborhood overview for Pewter Valley Estates within Silverado Ranch—89183 ranch-style homes near Pyle Avenue & Haven Street, Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Pewter Valley Estates Neighborhood Overview",
    paragraphs: [
      "Pewter Valley Estates is a community within Silverado Ranch, known for ranch-style homes and a quiet residential feel with convenient access to major corridors.",
      "This page highlights what buyers and sellers should know about location, typical home styles, and how to search effectively among existing homes.",
    ],
  },
  "southwest-las-vegas": {
    title: `Southwest Las Vegas | ${SITE_CONFIG.businessName}`,
    description: `Southwest Las Vegas real estate context—including Silverado Ranch and zip code 89183. Local guidance from Dr. Jan Duffy. Call ${SITE_CONFIG.phone}.`,
    h1: "Southwest Las Vegas Real Estate",
    paragraphs: [
      "Southwest Las Vegas includes a mix of older neighborhoods, newer pockets, and strong commute access depending on your daily route.",
      "If you are comparing areas, Dr. Jan Duffy can help you weigh tradeoffs using real listings—not generic market clichés.",
    ],
  },
  "silverado-ranch": {
    title: `Silverado Ranch (Henderson & Clark County) | ${SITE_CONFIG.businessName}`,
    description: `Silverado Ranch area guide: Pewter Valley Estates sits within Silverado Ranch in Southwest Las Vegas (89183). Call ${SITE_CONFIG.phone}.`,
    h1: "Silverado Ranch Area Guide",
    paragraphs: [
      "Silverado Ranch spans parts of Henderson and southeast Clark County, with multiple zip codes and a wide range of housing styles.",
      "Pewter Valley Estates is a community within Silverado Ranch—use this page for area context, then dive into neighborhood-specific pages for details.",
    ],
  },
  "silverado-ranch/history": {
    title: `Silverado Ranch History | ${SITE_CONFIG.businessName}`,
    description: `History and development context for Silverado Ranch—including Pewter Valley Estates and surrounding pockets. Call ${SITE_CONFIG.phone}.`,
    h1: "Silverado Ranch History",
    paragraphs: [
      "Understanding how a community evolved helps buyers interpret homeowners association rules, builder patterns, and typical maintenance needs.",
      "For details on a specific pocket of the community, ask Dr. Jan Duffy for current listing and sales data tied to your search.",
    ],
  },
  "silverado-ranch/getting-around": {
    title: `Getting Around Silverado Ranch | ${SITE_CONFIG.businessName}`,
    description: `Commute and mobility notes for Silverado Ranch and nearby Southwest Las Vegas neighborhoods—including 89183. Call ${SITE_CONFIG.phone}.`,
    h1: "Getting Around Silverado Ranch",
    paragraphs: [
      "Practical commuting depends on your work location, school routes, and the time of day you travel most often.",
      "Use this overview as a conversation starter—then validate drive times for your exact schedule.",
    ],
  },
  "silverado-ranch/attractions": {
    title: `Silverado Ranch Attractions | ${SITE_CONFIG.businessName}`,
    description: `Parks, dining, and recreation near Silverado Ranch and Pewter Valley Estates—Southwest Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Things to Do Near Silverado Ranch",
    paragraphs: [
      "Local parks and recreation options can matter as much as the home itself—especially for families prioritizing outdoor space and weekend routines.",
      "Ask Dr. Jan Duffy for a neighborhood tour plan that matches your lifestyle checklist.",
    ],
  },
  "pewter-valley-estates/amenities": {
    title: `Pewter Valley Estates Amenities | ${SITE_CONFIG.businessName}`,
    description: `Amenities and lifestyle context for Pewter Valley Estates—Silverado Ranch / Southwest Las Vegas (89183). Call ${SITE_CONFIG.phone}.`,
    h1: "Pewter Valley Estates Amenities",
    paragraphs: [
      "Community amenities vary by pocket and homeowners association—confirm what applies to a specific address when you review the property details.",
      "Dr. Jan Duffy can help you compare homes with a consistent checklist so you are evaluating apples-to-apples.",
    ],
  },
  "neighborhood-guide": {
    title: `Neighborhood Guide | ${SITE_CONFIG.businessName}`,
    description: `Neighborhood guide for Silverado Ranch, Pewter Valley Estates, and Southwest Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Neighborhood Guide",
    paragraphs: [
      "Choosing a neighborhood is about fit: schools, commute, daily conveniences, and the home styles available in your budget.",
      "Start with the hubs on this site, then request a curated short list based on your non‑negotiables.",
    ],
  },
  photos: {
    title: `Community Photos | ${SITE_CONFIG.businessName}`,
    description: `Photo gallery and community visuals for Pewter Valley Estates and Silverado Ranch—Southwest Las Vegas. Call ${SITE_CONFIG.phone}.`,
    h1: "Community Photos",
    paragraphs: [
      "Photos help you understand street character, landscaping, and the overall feel of a community—especially when you are relocating from out of town.",
      "For the most current view of a property, schedule a showing and confirm details in person.",
    ],
  },
  "las-vegas-relocation-guide": {
    title: `Las Vegas Relocation Guide | ${SITE_CONFIG.businessName}`,
    description: `Relocation tips for moving to Las Vegas and Henderson—including Silverado Ranch and Pewter Valley Estates. Call ${SITE_CONFIG.phone}.`,
    h1: "Las Vegas Relocation Guide",
    paragraphs: [
      "Relocation works best with a timeline: financing, home search, inspections, and closing aligned to your move date.",
      "Dr. Jan Duffy helps relocating buyers narrow neighborhoods quickly using real listings and honest local context.",
    ],
  },
  about: {
    title: `About Dr. Jan Duffy | ${SITE_CONFIG.businessName}`,
    description: `About Dr. Jan Duffy—Silverado Ranch, Henderson, and Las Vegas Valley real estate, including Pewter Valley Estates. Call ${SITE_CONFIG.phone}.`,
    h1: "About Dr. Jan Duffy",
    paragraphs: [
      "Dr. Jan Duffy is a Las Vegas REALTOR® with Berkshire Hathaway HomeServices Nevada Properties (license S.0197614.LLC), licensed since 2008 and grounded in decades of local Las Vegas experience.",
      "She focuses on Pewter Valley Estates, Silverado Ranch (89183), and nearby Southwest Las Vegas—helping buyers and sellers with clear pricing, practical next steps, and honest neighborhood context.",
      "Expect straight answers, regular updates, and a process built around your timeline—not pressure tactics. Call or schedule a 15-minute consultation when you are ready to talk through options.",
    ],
    faqs: [
      {
        question: "Who is Dr. Jan Duffy?",
        answer:
          "Dr. Jan Duffy is a REALTOR® with Berkshire Hathaway HomeServices Nevada Properties, license S.0197614.LLC. She helps buyers and sellers in Pewter Valley Estates, Silverado Ranch, and nearby Las Vegas/Henderson neighborhoods.",
      },
      {
        question: "What areas does she focus on?",
        answer:
          "Primary focus is Pewter Valley Estates within Silverado Ranch (89183), plus nearby Southwest Las Vegas and Henderson pockets when your search expands.",
      },
      {
        question: "How do I get started?",
        answer: `Call ${SITE_CONFIG.phone}, use the contact page, or book a 15-minute consultation. Bring your timeline, budget range, and top must-haves.`,
      },
    ],
  },
  "richmond-demo": {
    title: `Richmond American Floor-Plan Context | ${SITE_CONFIG.businessName}`,
    description: `Independent floor-plan context for Richmond American–built homes in Pewter Valley Estates (89183). Not an official Richmond American site. Call ${SITE_CONFIG.phone}.`,
    h1: "Richmond American Floor-Plan Context (Independent Guide)",
    noindex: true,
    paragraphs: [
      "This page is an independent guide from Dr. Jan Duffy—not an official Richmond American Homes website or sales office.",
      "Pewter Valley Estates includes Richmond American–built homes. Compare similar floor plans with a side-by-side price check tied to condition, upgrades, and lot differences.",
      "Floor-plan names matter less than actual condition, updates, and lot tradeoffs on each address.",
      "Use this page for context, then validate decisions with current listings and recent sold comparables in the same micro-area.",
    ],
    faqs: [
      {
        question: "Are Richmond American homes here new construction?",
        answer:
          "Pewter Valley Estates launched in April 2025 with Richmond American ranch-style plans. Availability and construction status change by lot—evaluate each address by condition, upgrades, and current listing status.",
      },
      {
        question: "How should I compare similar floor plans?",
        answer:
          "Compare recent sold homes with similar floor plans, then adjust for renovation level, lot orientation, and unfinished repairs instead of relying on plan names alone.",
      },
      {
        question: "What is the next step after reviewing this page?",
        answer:
          "Move to current homes for sale and recent sold prices, then request an address-level comparison to check pricing and negotiation strategy.",
      },
    ],
  },
  "dr-jan-duffy": {
    title: `Dr. Jan Duffy | ${SITE_CONFIG.businessName}`,
    description: `Work with Dr. Jan Duffy for Silverado Ranch and Pewter Valley Estates real estate—buying, selling, and local market guidance. Call ${SITE_CONFIG.phone}.`,
    h1: "Dr. Jan Duffy",
    paragraphs: [
      "This page is a quick hub for Dr. Jan Duffy’s services, contact options, and how to get started with a search or listing plan.",
      "Prefer phone? Call the office line for the fastest routing on active listing questions.",
    ],
  },
  "google-reviews": {
    title: `Google Reviews | ${SITE_CONFIG.businessName}`,
    description: `Read and leave Google reviews for Dr. Jan Duffy—Silverado Ranch and Pewter Valley Estates real estate. Call ${SITE_CONFIG.phone}.`,
    h1: "Google Reviews",
    paragraphs: [
      "Client feedback helps future buyers and sellers understand what it is like to work together on real transactions.",
      "If you had a great experience, consider leaving a review— it also helps others find trustworthy local representation.",
    ],
  },
  faq: {
    title: `FAQ | ${SITE_CONFIG.businessName}`,
    description: `Frequently asked questions about Pewter Valley Estates, Silverado Ranch, and Southwest Las Vegas real estate. Call ${SITE_CONFIG.phone}.`,
    h1: "Frequently Asked Questions",
    paragraphs: [
      "These answers cover the questions buyers and sellers ask most about Pewter Valley Estates and Silverado Ranch. Every deal still needs address-level details—call when you want a plan for your timeline.",
    ],
    faqs: [
      {
        question: "Is Pewter Valley Estates still selling new construction?",
        answer:
          "No. The Richmond American community launch finished; homes here now sell as previously owned homes. Confirm condition, updates, and association rules for each address.",
      },
      {
        question: "How do I see current homes for sale in 89183?",
        answer:
          "Use the Homes for Sale page on this site to browse current listings, then call Dr. Jan Duffy for a short list matched to your budget and commute.",
      },
      {
        question: "Should I buy or sell first?",
        answer:
          "It depends on financing, how quickly you need to move, and local inventory. A short consultation can compare both paths with current pricing and timelines.",
      },
      {
        question: "How do I get a home value for my Silverado Ranch property?",
        answer: `Request a valuation on this site or call ${SITE_CONFIG.phone}. A useful range uses recent nearby sales, current competition, and your home’s condition—not a generic online estimate alone.`,
      },
    ],
  },
}

export function segmentsToKey(segments: string[]): string {
  return segments.join("/")
}

export function getMarketingPage(segments: string[]): MarketingPage | undefined {
  const key = segmentsToKey(segments)
  return MARKETING_PAGES[key]
}

export function allMarketingPathSegments(): string[][] {
  return Object.keys(MARKETING_PAGES).map((key) => key.split("/").filter(Boolean))
}
