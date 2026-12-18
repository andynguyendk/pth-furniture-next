import createMiddleware from "next-intl/middleware";

// ─── Locale routing middleware ────────────────────────────────────────────────
// Routes:
//   /           → redirects to /en (default)
//   /en/...     → English pages
//   /vi/...     → Vietnamese pages
//
// URL strategy: prefix-based (/en, /vi) rather than subdomain
// so that social sharing and SEO work cleanly on a single domain.

export default createMiddleware({
  locales: ["en", "vi"],
  defaultLocale: "en",
  localePrefix: "always",

  // Alternate link headers for SEO hreflang
  alternateLinks: true,
});

export const config = {
  // Match all paths except Next.js internals and static files
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm|glb|gltf|woff|woff2|ttf|otf)).*)",
  ],
};
