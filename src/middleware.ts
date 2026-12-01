import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const CANONICAL_HOST = "www.pewtervalleyestates.com"

export function middleware(request: NextRequest) {
  // Enforce one canonical host/protocol for all public route requests.
  // Skip localhost / private loopback so local preview and agent QA work.
  const host = request.headers.get("host") || request.nextUrl.host
  const hostname = host.split(":")[0] || ""
  const isLocalHost =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname.endsWith(".local")
  const proto =
    request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "")
  const needsCanonicalRedirect = !isLocalHost && (host !== CANONICAL_HOST || proto !== "https")
  if (needsCanonicalRedirect) {
    const destination = request.nextUrl.clone()
    destination.protocol = "https"
    destination.host = CANONICAL_HOST
    return NextResponse.redirect(destination, { status: 308 })
  }

  const response = NextResponse.next()

  // Apply only to real page navigations (HTML docs), not static assets/API.
  const accept = request.headers.get("accept") || ""
  const isDocumentRequest = accept.includes("text/html")
  if (!isDocumentRequest) {
    return response
  }

  // Prevent stale HTML shells that can reference old CSS chunk hashes.
  // Do not send Clear-Site-Data — it wipes visitor cache/storage on first HTML hit.
  response.headers.set("Cache-Control", "public, max-age=0, must-revalidate")

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|api).*)"],
}
