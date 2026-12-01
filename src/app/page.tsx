import type { Metadata } from "next"
import Link from "next/link"
import { Pathways } from "@/app/_components/Pathways"
import { FeaturesSection } from "@/components/FeaturesSection"
import { HeroSection } from "@/components/HeroSection"
import { JsonLd } from "@/components/JsonLd"
import { NAPDisplay } from "@/components/NAPDisplay"
import { PageViewTracker } from "@/components/PageViewTracker"
import { RealScoutListings } from "@/components/RealScoutListings"
import { RelatedPages } from "@/components/RelatedPages"
import { StickyContactButton } from "@/components/StickyContactButton"
import { buildPageMetadata, DEFAULT_OG_IMAGE_PATH } from "@/lib/metadata"
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from "@/lib/schema"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./page.module.css"

const HOME_TITLE = `Pewter Valley Estates & Silverado Ranch Real Estate | ${SITE_CONFIG.name}`
const HOME_DESCRIPTION = `Browse homes for sale in Pewter Valley Estates & Silverado Ranch (89183), Henderson. Buyer and seller guidance from ${SITE_CONFIG.name}. Call ${SITE_CONFIG.phone}.`

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  ogImagePath: DEFAULT_OG_IMAGE_PATH,
})

const faqData = [
  {
    question: "What is Pewter Valley Estates?",
    answer: `Pewter Valley Estates is a community within Silverado Ranch—a sold-out Richmond American neighborhood in Southwest Las Vegas (zip code 89183), at Pyle Avenue and S Rancho Destino Rd. Homes are ranch-style, about 1,950 to 2,240 square feet, with 3–4 bedrooms. New construction is finished; homes here sell as existing (previously owned) homes.`,
  },
  {
    question: "Who is Dr. Jan Duffy?",
    answer:
      "Dr. Jan Duffy is a local real estate agent focused on Silverado Ranch and Pewter Valley Estates (a community within Silverado Ranch), plus Southwest Las Vegas. She helps buyers, sellers, and investors with pricing, home search, and neighborhood specifics—not generic citywide advice.",
  },
  {
    question: "What types of homes are available in Pewter Valley Estates?",
    answer: `Pewter Valley Estates features ranch-style, single-story homes built by Richmond American Homes. Homes range from about 1,950 to 2,240 square feet with 3–4 bedrooms, modern floor plans, and energy-efficient designs on well-maintained lots near local parks.`,
  },
  {
    question: "Where is Pewter Valley Estates located?",
    answer: `Pewter Valley Estates sits within Silverado Ranch in Southwest Las Vegas—Pyle Avenue and S Rancho Destino Rd, zip code 89183. You get convenient access to I-15 and Las Vegas Boulevard. Nearby parks include Somerset Hills Park, Goett Family Park, and Jimmy Pettyjohn Jr. Park, plus the Southern Highlands Golf Club.`,
  },
  {
    question: "How can I buy or sell a home in Pewter Valley Estates?",
    answer: `Call Dr. Jan Duffy at ${SITE_CONFIG.phone}. She helps with home search, pricing, buyer representation, seller marketing, and investment questions for Pewter Valley Estates and nearby Silverado Ranch.`,
  },
  {
    question: "Does Dr. Jan Duffy serve Silverado Ranch and Henderson?",
    answer: `Yes. Silverado Ranch spans parts of Henderson and southeast Clark County (including 89123 and 89183). Pewter Valley Estates is a community within Silverado Ranch. Visit the Silverado Ranch page on this site, then call ${SITE_CONFIG.phone} to match home tours to your commute, schools, and lifestyle priorities.`,
  },
]

export default function HomePage() {
  const webPage = generateWebPageSchema(HOME_TITLE, HOME_DESCRIPTION, "")
  const breadcrumbs = generateBreadcrumbSchema([{ name: "Home", url: SITE_CONFIG.url }])
  const faqSchema = generateFAQSchema(faqData)

  return (
    <div className={styles.homepage}>
      <JsonLd data={webPage} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema} />
      <PageViewTracker pageTitle="Homepage" />

      <HeroSection />

      <Pathways />

      <FeaturesSection />

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>About Pewter Valley Estates</h2>
          <p className={styles.listingsSubtitle}>
            Pewter Valley Estates is a Richmond American Homes community near Pyle Avenue in Las
            Vegas, ZIP 89183, with easy access to I-15 and Las Vegas Boulevard. At its April 2025
            launch, Richmond American offered three ranch-style floor plans with 3 to 4 bedrooms and
            approximately 1,950 to 2,240 sq ft, with guest suites and cul-de-sac homesites available
            (Richmond American press release, April 10, 2025).
          </p>
          <p className={styles.listingsSubtitle}>
            Weighing a Pewter Valley Estates home as a residence or a rental? Dr. Jan Duffy can pull
            recent Pewter Valley Estates sales and compare floor plans with you before you make an
            offer.
          </p>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <NAPDisplay showGoogleReviewsLink showDirections />
          <h2 className={styles.sectionTitle}>Start with the page that matches your goal</h2>
          <p className={styles.listingsSubtitle}>
            We split long content into focused pages so each experience is shorter, clearer, and
            easier to act on.
          </p>
          <div className={styles.listingsCardsGrid}>
            <div className={styles.listingsCard}>
              <h3>Buyer &amp; Seller Services</h3>
              <p>
                Scheduling, strategy, pricing guidance, and social proof now live on a dedicated
                services page.
              </p>
              <Link
                href="/buyer-seller-services"
                className={`${styles.cardButton} ${styles.cardButtonPrimary}`}
              >
                Open Services
              </Link>
            </div>
            <div className={styles.listingsCard}>
              <h3>Neighborhood Insights</h3>
              <p>
                Community quick facts, map context, local FAQs, and area comparison links are now in
                one place.
              </p>
              <Link
                href="/neighborhood-insights"
                className={`${styles.cardButton} ${styles.cardButtonSecondary}`}
              >
                Open Neighborhood Insights
              </Link>
            </div>
            <div className={styles.listingsCard}>
              <h3>Contact &amp; Calendar</h3>
              <p>
                Use the contact page for direct scheduling, map directions, and additional review
                context.
              </p>
              <Link href="/contact" className={`${styles.cardButton} ${styles.cardButtonPrimary}`}>
                Open Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RealScoutListings />

      <RelatedPages currentPage="/" />
      <StickyContactButton />
    </div>
  )
}
