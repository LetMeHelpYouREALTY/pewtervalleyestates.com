"use client"

import { trackEvent } from "@/lib/analytics"
import styles from "./FeaturesSection.module.css"

const features = [
  {
    icon: "home",
    title: "Ranch-Style Floor Plans",
    description:
      "Single-story Richmond American homes with open layouts, about 1,950–2,240 sq ft and 3–4 bedrooms.",
    highlight: "3 Launch Plans",
  },
  {
    icon: "pool",
    title: "Parks Nearby",
    description:
      "Close to Somerset Hills Park, Goett Family Park, and Jimmy Pettyjohn Jr. Park for everyday outdoor space.",
    highlight: "Local Parks",
  },
  {
    icon: "mapPin",
    title: "Southwest Las Vegas Location",
    description:
      "Near Pyle Avenue and Haven Street in Las Vegas (89183) with convenient access to I-15 and Las Vegas Boulevard.",
    highlight: "ZIP 89183",
  },
  {
    icon: "leaf",
    title: "Energy-Efficient Design",
    description:
      "Modern builds with energy-efficient features that can help keep utility costs more predictable.",
    highlight: "Efficient Homes",
  },
  {
    icon: "shield",
    title: "Existing-Home Market",
    description:
      "New construction is finished; homes here sell as previously owned properties with address-level details to verify.",
    highlight: "Existing Homes",
  },
  {
    icon: "dollar",
    title: "Local Pricing Help",
    description:
      "Dr. Jan Duffy compares recent nearby sales so your offer or list price matches today’s market—not a guess.",
    highlight: "Price Guidance",
  },
]

function FeatureIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Home</title>
          <path d="M3 11l9-8 9 8" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-6h6v6" />
        </svg>
      )
    case "pool":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Pool</title>
          <path d="M7 4v9" />
          <path d="M17 4v9" />
          <path d="M7 4h10" />
          <path d="M3 16c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2" />
          <path d="M3 20c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2" />
        </svg>
      )
    case "mapPin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Location</title>
          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Energy efficient</title>
          <path d="M5 21c4-1 7-4 8-8" />
          <path d="M19 3C9 3 5 8 5 14c0 4 3 7 7 7 6 0 11-4 11-14V3h-4z" />
        </svg>
      )
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Warranty</title>
          <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" />
        </svg>
      )
    case "dollar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <title>Pricing</title>
          <line x1="12" y1="2" x2="12" y2="22" />
          <path d="M17 6H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" />
        </svg>
      )
    default:
      return null
  }
}

export function FeaturesSection() {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What stands out in Pewter Valley Estates</h2>
          <p className={styles.sectionSubtitle}>
            Ranch-style plans, ZIP 89183 access, and local pricing help—straight facts for buyers,
            sellers, and investors comparing Pewter Valley Estates homes.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((feature) => (
            <button
              type="button"
              key={feature.title}
              className={styles.featureCard}
              onClick={() =>
                trackEvent("feature_click", { feature: feature.title, section: "features" })
              }
            >
              <div className={styles.featureIcon}>
                <FeatureIcon icon={feature.icon} />
              </div>
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
                <div className={styles.featureHighlight}>{feature.highlight}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
