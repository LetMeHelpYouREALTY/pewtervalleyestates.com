"use client"

import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { calendlyUrl } from "@/lib/calendly"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./EngagementBand.module.css"

export function EngagementBand() {
  const bookUrl = calendlyUrl("engagement_band")

  return (
    <section className={styles.band} aria-labelledby="engagement-band-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Talk with Dr. Jan Duffy</p>
          <h2 id="engagement-band-heading" className={styles.title}>
            Ready for a clear next step in Pewter Valley Estates?
          </h2>
          <p className={styles.subtitle}>
            Call now or book a 30-minute buyer consultation—same number the site shows everywhere:{" "}
            {SITE_CONFIG.phone}.
          </p>
        </div>
        <div className={styles.actions}>
          <a
            href={`tel:${SITE_CONFIG.phoneTel}`}
            className={`${styles.btn} ${styles.primary}`}
            onClick={() =>
              trackEvent("engagement_band_click", {
                action: "call",
                phone_number: SITE_CONFIG.phone,
              })
            }
          >
            Call {SITE_CONFIG.phone}
          </a>
          <a
            href={bookUrl}
            className={`${styles.btn} ${styles.secondary}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("engagement_band_click", { action: "calendly_book" })}
          >
            Book consultation
            <span className={styles.srOnly}> (opens Calendly in a new tab)</span>
          </a>
          <Link
            href="/homes-for-sale"
            className={`${styles.btn} ${styles.tertiary}`}
            onClick={() => trackEvent("engagement_band_click", { action: "homes_for_sale" })}
          >
            Browse homes
          </Link>
        </div>
      </div>
    </section>
  )
}
