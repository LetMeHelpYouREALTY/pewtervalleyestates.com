"use client"

import Link from "next/link"
import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics"
import { PalmsListingCard } from "./PalmsListingCard"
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
      property_types: "SFR,MF,TC",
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
    el.setAttribute("property-types", "SFR,MF,TC")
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
              Homes for Sale in Pewter Valley Estates &amp; Southwest Las Vegas
            </h2>
            <p>
              Browse current homes for sale, then call Dr. Jan Duffy when you want a short list
              matched to your budget, commute, and must-haves. New listings refresh throughout the
              day.
            </p>
          </div>
          <div className={styles.realscoutContainer}>
            <div ref={hostRef} className={styles.realscoutHost} />
          </div>
          <PalmsListingCard />
          <div className={styles.realscoutFooter}>
            <p>
              <strong>Want help narrowing it down?</strong>{" "}
              <Link href="/contact" className={styles.contactLink}>
                Contact Dr. Jan Duffy
              </Link>{" "}
              for a personalized short list.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
