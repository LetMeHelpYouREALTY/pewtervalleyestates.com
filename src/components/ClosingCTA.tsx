"use client"

import { trackEvent } from "@/lib/analytics"
import { calendlyUrl } from "@/lib/calendly"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./ClosingCTA.module.css"

/** Final conversion strip — one primary action (call) + book. */
export function ClosingCTA() {
  const bookUrl = calendlyUrl("closing_cta")

  return (
    <section className={styles.closing} aria-labelledby="closing-cta-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Dr. Jan Duffy · Berkshire Hathaway HomeServices Nevada Properties</p>
        <h2 id="closing-cta-heading" className={styles.title}>
          Get a clear Pewter Valley Estates plan today
        </h2>
        <p className={styles.copy}>
          One call starts the short list. Same number across this site: {SITE_CONFIG.phone}.
        </p>
        <div className={styles.actions}>
          <a
            href={`tel:${SITE_CONFIG.phoneTel}`}
            className={`${styles.btn} ${styles.primary}`}
            onClick={() =>
              trackEvent("closing_cta_click", {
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
            onClick={() => trackEvent("closing_cta_click", { action: "calendly_book" })}
          >
            Book 30-min consultation
            <span className={styles.srOnly}> (opens Calendly in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
