import type { DetailedHTMLProps, HTMLAttributes } from "react"

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "realscout-office-listings": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          "agent-encoded-id"?: string
          "sort-order"?: string
          "listing-status"?: string
          /** Comma-separated RealScout codes, e.g. SFR or SFR,MF,TC */
          "property-types"?: string
        },
        HTMLElement
      >
    }
  }
}

export {}
