import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./GoogleReviews.module.css"

export function GoogleReviews() {
  const writeReviewUrl = SITE_CONFIG.googleReviewsUrl
  const viewReviewsUrl = SITE_CONFIG.googleBusinessProfile
  const hasAnyGoogleLink = Boolean(writeReviewUrl || viewReviewsUrl)

  return (
    <section className={styles.googleReviews} aria-labelledby="google-reviews-heading">
      <div className={styles.container}>
        <div className={styles.reviewsHeader}>
          <h2 id="google-reviews-heading">What Clients Say on Google</h2>
          <p>
            Read recent Google reviews for Dr. Jan Duffy, or leave feedback after your
            transaction—both help neighbors choose local help with confidence.
          </p>
        </div>

        <div className={styles.reviewsActions}>
          {writeReviewUrl ? (
            <a
              href={writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.reviewButton} ${styles.primary}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <title>Star</title>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Write a Google Review
            </a>
          ) : null}
          {viewReviewsUrl ? (
            <a
              href={viewReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.reviewButton} ${styles.secondary}`}
            >
              View Google Reviews
            </a>
          ) : null}
          {!hasAnyGoogleLink ? (
            <a href="/contact" className={`${styles.reviewButton} ${styles.secondary}`}>
              Ask Dr. Jan Duffy for recent client feedback
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
