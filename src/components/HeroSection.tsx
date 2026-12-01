"use client"

import Image from "next/image"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { calendlyUrl } from "@/lib/calendly"
import { MARKETING_IMAGES } from "@/lib/marketing-images"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./HeroSection.module.css"

export function HeroSection() {
  const bookUrl = calendlyUrl("hero")

  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <Image
          src={MARKETING_IMAGES.hero}
          alt=""
          aria-hidden
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroOverlay} />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.container}>
          <div className={styles.heroText}>
            <p className={styles.brandLine}>{SITE_CONFIG.name}</p>
            <h1 className={styles.heroTitle}>
              Pewter Valley Estates Real Estate
            </h1>
            <p className={styles.heroSubtitle}>
              Local guidance for Pewter Valley Estates, a Richmond American Homes community near
              Pyle Avenue in Las Vegas, and nearby Silverado Ranch (89183): buying, selling, and
              investment strategy.
            </p>
            <div className={styles.heroActions}>
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className={`${styles.ctaButton} ${styles.ctaPrimary}`}
                onClick={() =>
                  trackEvent("hero_cta_click", { action: "call", phone_number: SITE_CONFIG.phone })
                }
              >
                Call {SITE_CONFIG.phone}
              </a>
              <a
                href={bookUrl}
                className={`${styles.ctaButton} ${styles.ctaSecondary}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("hero_cta_click", { action: "calendly_book" })}
              >
                Book consultation
                <span className={styles.srOnly}> (opens Calendly in a new tab)</span>
              </a>
              <Link
                href="/homes-for-sale"
                className={`${styles.ctaButton} ${styles.ctaTertiary}`}
                onClick={() => trackEvent("hero_cta_click", { action: "homes_for_sale" })}
              >
                Browse homes
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden>
        <div className={styles.scrollArrow} />
      </div>
    </section>
  )
}
