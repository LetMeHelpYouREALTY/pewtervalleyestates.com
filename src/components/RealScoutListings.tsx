"use client"

import Link from "next/link"
import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./RealScoutListings.module.css"

const AGENT = "QWdlbnQtMjI1MDUw"

/** Live home-search listings (RealScout widget under the hood; no vendor branding in UI). */
export function RealScoutListings() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [scriptReady, setScriptReady] = useState(false)

  useEffect(() => {
    if (!scriptReady) return

    trackEvent("listings_widget_loaded", {
      agent_id: AGENT,
      listing_status: "For Sale",
      property_types: "SFR",
    })

    function onListingClick(e: Event) {
      const ce = e as CustomEvent
      trackEvent("listings_listing_click", {
        listing_id: (ce.detail as { listingId?: string })?.listingId ?? "unknown",
        agent_id: AGENT,
      })
    }
    function onListingView(e: Event) {
      const ce = e as CustomEvent
      trackEvent("listings_listing_view", {
        listing_id: (ce.detail as { listingId?: string })?.listingId ?? "unknown",
        agent_id: AGENT,
      })
    }
    document.addEventListener("realscout-listing-click", onListingClick)
    document.addEventListener("realscout-listing-view", onListingView)

    const host = hostRef.current
    if (!host) {
      return () => {
        document.removeEventListener("realscout-listing-click", onListingClick)
        document.removeEventListener("realscout-listing-view", onListingView)
      }
    }

    host.replaceChildren()

    const el = document.createElement("realscout-office-listings")
    el.setAttribute("agent-encoded-id", AGENT)
    el.setAttribute("sort-order", "STATUS_AND_SIGNIFICANT_CHANGE")
    el.setAttribute("listing-status", "For Sale")
    // Pewter Valley Estates is ranch-style single-family; keep the feed focused.
    el.setAttribute("property-types", "SFR")
    el.className = styles.realscoutWidget
    host.appendChild(el)

    return () => {
      document.removeEventListener("realscout-listing-click", onListingClick)
      document.removeEventListener("realscout-listing-view", onListingView)
      try {
        host.removeChild(el)
      } catch {
        /* ignore */
      }
    }
  }, [scriptReady])

  return (
    <>
      <Script
        src="https://em.realscout.com/widgets/realscout-web-components.umd.js"
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
      />
      <section className={styles.realscoutSection} aria-labelledby="homes-for-sale-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 id="homes-for-sale-heading">
              Homes for Sale near Pewter Valley Estates (89183)
            </h2>
            <p>
              Browse current homes for sale in and around Silverado Ranch / Southwest Las Vegas.
              Some results may be farther out—call Dr. Jan Duffy for a short list focused on Pewter
              Valley Estates and zip code 89183.
            </p>
          </div>
          <div className={styles.realscoutContainer}>
            <div ref={hostRef} className={styles.realscoutHost} />
          </div>
          <div className={styles.realscoutFooter}>
            <p>
              <strong>Want only Pewter Valley / 89183 options?</strong>{" "}
              <Link href="/contact" className={styles.contactLink}>
                Contact Dr. Jan Duffy
              </Link>{" "}
              or{" "}
              <a href={`tel:${SITE_CONFIG.phoneTel}`} className={styles.contactLink}>
                call {SITE_CONFIG.phone}
              </a>{" "}
              for a personalized short list.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
