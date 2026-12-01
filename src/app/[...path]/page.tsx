import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CalendlyPopupLink } from "@/components/CalendlyWidgets"
import { JsonLd } from "@/components/JsonLd"
import { PageViewTracker } from "@/components/PageViewTracker"
import { RealScoutListings } from "@/components/RealScoutListings"
import { RelatedPages } from "@/components/RelatedPages"
import { MARKETING_IMAGES } from "@/lib/marketing-images"
import { allMarketingPathSegments, getMarketingPage, segmentsToKey } from "@/lib/marketing-pages"
import { buildPageMetadata, DEFAULT_OG_IMAGE_PATH } from "@/lib/metadata"
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from "@/lib/schema"
import { SITE_CONFIG } from "@/lib/site-contact"
import styles from "./marketing.module.css"

const LISTINGS_SEARCH_PATHS = new Set(["homes-for-sale", "listings", "buy-a-home"])
const PROFILE_PATHS = new Set(["about", "dr-jan-duffy"])
const PHOTO_GALLERY_PATHS = new Set(["photos"])

type Props = {
  params: Promise<{ path: string[] }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return allMarketingPathSegments().map((path) => ({ path }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params
  const page = getMarketingPage(path)
  if (!page) {
    return { title: "Not found" }
  }
  const pathname = `/${segmentsToKey(path)}`
  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: pathname,
    ogType: "website",
    ogImagePath: DEFAULT_OG_IMAGE_PATH,
    noindex: page.noindex === true,
  })
}

export default async function MarketingCatchAllPage({ params }: Props) {
  const { path } = await params
  const page = getMarketingPage(path)
  if (!page) {
    notFound()
  }

  const pathname = `/${segmentsToKey(path)}`
  const url = `${SITE_CONFIG.url}${pathname}`
  const breadcrumbs = [
    { name: "Home", url: SITE_CONFIG.url },
    { name: page.h1, url },
  ]

  const webPage = generateWebPageSchema(page.title, page.description, pathname)
  const crumbs = generateBreadcrumbSchema(breadcrumbs)
  const defaultFaqs = [
    {
      question: `What should I know about ${page.h1}?`,
      answer: page.paragraphs[0],
    },
    {
      question: `Is this page specific to Silverado Ranch and nearby 89183 areas?`,
      answer:
        "Yes. This site focuses on Pewter Valley Estates within Silverado Ranch and nearby Las Vegas/Henderson market context, with locally relevant guidance instead of generic templates.",
    },
    {
      question: "How do I get personalized help for this topic?",
      answer: `Call ${SITE_CONFIG.phone} or use the contact page for a quick strategy conversation tailored to your goals.`,
    },
  ]
  const faqs = page.faqs?.length ? page.faqs : defaultFaqs
  const faqSchema = generateFAQSchema(faqs)
  const pageKey = segmentsToKey(path)
  const showListingsSearch = LISTINGS_SEARCH_PATHS.has(pageKey)
  const showProfilePhoto = PROFILE_PATHS.has(pageKey)
  const showPhotoGallery = PHOTO_GALLERY_PATHS.has(pageKey)

  return (
    <div className={styles.wrap}>
      <JsonLd data={webPage} />
      <JsonLd data={crumbs} />
      <JsonLd data={faqSchema} />
      <PageViewTracker pageTitle={page.h1} />
      <div className={styles.container}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{page.h1}</li>
          </ol>
        </nav>
        <article>
          <h1 className={styles.h1}>{page.h1}</h1>
          {showProfilePhoto ? (
            <div className={styles.profileRow}>
              <Image
                src={MARKETING_IMAGES.headshot}
                alt="Dr. Jan Duffy, REALTOR® with Berkshire Hathaway HomeServices Nevada Properties"
                width={220}
                height={233}
                className={styles.profilePhoto}
                priority
              />
              <p className={styles.p}>
                {SITE_CONFIG.businessName} · {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
                {SITE_CONFIG.address.stateAbbr} {SITE_CONFIG.address.zipCode} ·{" "}
                <a href={`tel:${SITE_CONFIG.phoneTel}`}>{SITE_CONFIG.phone}</a>
              </p>
            </div>
          ) : null}
          <h2 className={styles.h2}>Quick answer</h2>
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.p}>
              {paragraph}
            </p>
          ))}
          {showPhotoGallery ? (
            <section className={styles.gallery} aria-labelledby="community-photos-heading">
              <h2 id="community-photos-heading" className={styles.h2}>
                Community visuals
              </h2>
              <p className={styles.p}>
                Use these visuals for street and home-style context while you browse current homes for
                sale. For address-level photos, schedule a showing.
              </p>
              <div className={styles.galleryGrid}>
                {MARKETING_IMAGES.gallery.map((photo) => (
                  <figure key={photo.src} className={styles.galleryItem}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={900}
                      height={600}
                      className={styles.galleryImage}
                      loading="lazy"
                    />
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
          {showListingsSearch ? <RealScoutListings /> : null}
          <section className={styles.faqSection} aria-labelledby="marketing-faqs">
            <h2 id="marketing-faqs" className={styles.h2}>
              Frequently Asked Questions
            </h2>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>
          <p className={styles.cta}>
            <a href={`tel:${SITE_CONFIG.phoneTel}`}>Call {SITE_CONFIG.phone}</a>
            {" · "}
            <Link href="/contact">Contact</Link>
            {" · "}
            <CalendlyPopupLink label="Schedule a 30-minute consultation" />
            {" · "}
            <Link href="/schedule">Open full scheduler</Link>
          </p>
        </article>
        <RelatedPages currentPage={pathname} />
      </div>
    </div>
  )
}
