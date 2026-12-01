"use client"

import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./TestimonialsSection.module.css"

export function TestimonialsSection() {
  // Prefer the business profile (read reviews); write-form URL is for leaving a review.
  const readReviewsUrl = SITE_CONFIG.googleBusinessProfile

  return (
    <section className={styles.testimonials} aria-labelledby="testimonials-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="testimonials-heading" className={styles.sectionTitle}>
            Real Client Feedback
          </h2>
          <p className={styles.sectionSubtitle}>
            Prefer first-hand notes from buyers and sellers? Read verified Google reviews, then call
            or book a consultation when you are ready.
          </p>
        </div>

        <div className={styles.testimonialsFooter}>
          <div className={styles.ratingSummary}>
            <div className={styles.ratingText}>
              Client stories live on Google—not as anonymous quotes on this page—so you can verify
              who wrote them.
            </div>
          </div>
          {readReviewsUrl ? (
            <a
              href={readReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewReviewsBtn}
              onClick={() => trackEvent("google_reviews_click", { source: "testimonials_section" })}
            >
              Read Google Reviews{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <title>Open</title>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          ) : (
            <Link
              href="/contact"
              className={styles.viewReviewsBtn}
              onClick={() =>
                trackEvent("testimonials_contact_click", { source: "testimonials_section" })
              }
            >
              Share Your Experience{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <title>Continue</title>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
