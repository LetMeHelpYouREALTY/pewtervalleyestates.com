"use client"

import { useEffect } from "react"
import { calendlyUrl } from "@/lib/calendly"
import styles from "./CalendlyWidgets.module.css"

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void
      initBadgeWidget: (options: {
        url: string
        text: string
        color: string
        textColor: string
        branding: boolean
      }) => void
    }
  }
}

type CalendlyPopupLinkProps = {
  className?: string
  label?: string
  url?: string
}

const DEFAULT_CALENDLY_URL = calendlyUrl("widget_default")

export function CalendlyPopupLink({
  className,
  label = "Book a consultation",
  url = DEFAULT_CALENDLY_URL,
}: CalendlyPopupLinkProps) {
  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    window.Calendly?.initPopupWidget({ url })
  }

  return (
    <a className={className} href={url} onClick={onClick} target="_blank" rel="noreferrer">
      {label}
    </a>
  )
}

type CalendlyInlineWidgetProps = {
  title?: string
  url?: string
  /** Set false when the parent section already provides the heading. */
  showHeading?: boolean
}

export function CalendlyInlineWidget({
  title = "Book a consultation",
  url = DEFAULT_CALENDLY_URL,
  showHeading = true,
}: CalendlyInlineWidgetProps) {
  return (
    <section aria-label={title} className={styles.inlineSection}>
      {showHeading ? <h2 className={styles.inlineTitle}>{title}</h2> : null}
      <div className={`calendly-inline-widget ${styles.inlineWidget}`} data-url={url} />
    </section>
  )
}

export function CalendlyBadge() {
  useEffect(() => {
    const existingBadge = document.querySelector(".calendly-badge-widget")
    if (existingBadge) return

    const tryInit = window.setInterval(() => {
      if (!window.Calendly?.initBadgeWidget) return

      window.Calendly.initBadgeWidget({
        url: calendlyUrl("badge"),
        text: "Book a consultation",
        color: "#0a2540",
        textColor: "#ffffff",
        branding: false,
      })
      window.clearInterval(tryInit)
    }, 300)

    return () => window.clearInterval(tryInit)
  }, [])

  return null
}
