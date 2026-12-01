"use client"

import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "../page.module.css"

function handleCtaClick(action: string, type: "buyer" | "seller") {
  trackEvent("homepage_cta_click", {
    action,
    type,
    location: "pathways",
  })
}

export function Pathways() {
  return (
    <section className={styles.pathways}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>How can Dr. Jan Duffy help today?</h2>
        <div className={styles.buyerSellerSplit}>
          <div className={styles.pathCard}>
            <h3 className={styles.pathHeading}>Buying in 89183</h3>
            <p className={styles.pathDescription}>
              Browse current homes near Pewter Valley Estates, then get a short list matched to your
              commute, budget, and must-haves.
            </p>
            <ul className={styles.pathBenefits}>
              <li>Current homes for sale</li>
              <li>Search alerts for new matches</li>
              <li>Offer and negotiation support</li>
              <li>Guidance from first tour to closing</li>
            </ul>
            <div className={styles.pathCtas}>
              <Link
                href="/homes-for-sale"
                className={styles.ctaPrimary}
                onClick={() => handleCtaClick("view_homes", "buyer")}
              >
                View Available Homes
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className={styles.ctaPhone}
                onClick={() => handleCtaClick("phone", "buyer")}
              >
                Call {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <div className={styles.pathCard}>
            <h3 className={styles.pathHeading}>Selling your home</h3>
            <p className={styles.pathDescription}>
              Start with a free valuation grounded in recent nearby sales, then a clear pricing and
              marketing plan for ZIP 89183 buyers.
            </p>
            <ul className={styles.pathBenefits}>
              <li>Free home valuation</li>
              <li>Prep checklist before photos</li>
              <li>Pricing strategy from recent comps</li>
              <li>Marketing aimed at local searchers</li>
            </ul>
            <div className={styles.pathCtas}>
              <Link
                href="/home-valuation"
                className={styles.ctaPrimary}
                onClick={() => handleCtaClick("valuation", "seller")}
              >
                Get Free Valuation
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className={styles.ctaPhone}
                onClick={() => handleCtaClick("phone", "seller")}
              >
                Call {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
