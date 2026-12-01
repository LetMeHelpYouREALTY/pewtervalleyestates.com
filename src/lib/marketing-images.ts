/**
 * First-party marketing image paths under `public/`.
 * Prefer committed local assets so the hero never depends on a missing generated PNG.
 * Gallery shots may be temporary stock until real Pewter Valley Estates photos are supplied.
 */
export const MARKETING_IMAGES = {
  // Prefer the local community visual for the hero so the first viewport matches 89183.
  hero: "/photos/pewter-valley-community.jpg",
  og: "/images/og-marketing.jpg",
  community: "/photos/pewter-valley-community.jpg",
  headshot: "/images/dr-jan-headshot.jpg",
  gallery: [
    {
      src: "/photos/pewter-valley-community.jpg",
      alt: "Pewter Valley Estates community streetscape in Silverado Ranch, Las Vegas 89183",
    },
    {
      src: "/photos/pewter-valley-1.jpg",
      alt: "Single-family home exterior similar to ranch-style homes near Pewter Valley Estates",
    },
    {
      src: "/photos/pewter-valley-2.jpg",
      alt: "Modern residential exterior for Southwest Las Vegas home-search context",
    },
    {
      src: "/photos/pewter-valley-3.jpg",
      alt: "Contemporary home exterior for Silverado Ranch area home style context",
    },
  ],
} as const
