"use client"

import { useEffect, useState } from "react"
import { trackEvent } from "@/lib/analytics"
import { calendlyUrl } from "@/lib/calendly"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./StickyContactButton.module.css"

export function StickyContactButton() {
  const [visible, setVisible] = useState(false)
  const [mobile, setMobile] = useState(false)
  const bookUrl = calendlyUrl("sticky_mobile")

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)")
    function update() {
      setMobile(mq.matches)
    }
    update()
    mq.addEventListener("change", update)
    function onScroll() {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      mq.removeEventListener("change", update)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  if (!mobile || !visible) return null

  const page = typeof window !== "undefined" ? window.location.pathname : "unknown"

  return (
    <div className={styles.stickyContact}>
      <div className={styles.contactButtons}>
        <a
          href={`tel:${SITE_CONFIG.phoneTel}`}
          className={`${styles.contactBtn} ${styles.phone}`}
          onClick={() =>
            trackEvent("sticky_phone_click", {
              phone_number: SITE_CONFIG.phone,
              page,
            })
          }
        >
          Call
        </a>
        <a
          href={bookUrl}
          className={`${styles.contactBtn} ${styles.book}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("sticky_book_click", { page })}
        >
          Book
          <span className={styles.srOnly}> (opens Calendly in a new tab)</span>
        </a>
        <a
          href={`sms:${SITE_CONFIG.phoneTel}`}
          className={`${styles.contactBtn} ${styles.text}`}
          onClick={() =>
            trackEvent("sticky_text_click", {
              phone_number: SITE_CONFIG.phone,
              page,
            })
          }
        >
          Text
        </a>
      </div>
    </div>
  )
}
