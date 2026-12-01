/** Canonical Calendly events for this domain (plain-link / widget URLs). */

export const CALENDLY_BUYER_CONSULTATION =
  "https://calendly.com/drjanduffy/buyer-consultation-30-min?utm_source=pewtervalleyestates.com&utm_medium=website&utm_content=site"

export function calendlyUrl(placement: string): string {
  const base = "https://calendly.com/drjanduffy/buyer-consultation-30-min"
  const params = new URLSearchParams({
    utm_source: "pewtervalleyestates.com",
    utm_medium: "website",
    utm_content: placement,
  })
  return `${base}?${params.toString()}`
}
