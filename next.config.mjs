// Next.js config. Every route sends the security headers below (CLAUDE.md → Security).
//
// next/image loads only from this website's two Cloudinary folders (docs/cms/client-website.md,
// Images). The 3dwd-dev/estudiocastelo entry (local CMS testing) and the two gallery crop entries
// (docs/cms/galleries.md, Images) are left out: this site uses only the production CMS and shows
// full images (docs/site.md, Quirks). Add them from those docs if local testing or crops start.

// Development only: React needs eval for its error messages, and hot reload needs a websocket.
const IS_DEV = process.env.NODE_ENV === "development";

// What the browser may load, and from where: only this site and 3DWD's Cloudinary account, since
// this site loads nothing from elsewhere. Anything else is blocked until its origin is added here:
// follow docs/cms/client-website.md → Security policy, and record it in docs/site.md (Embeds). The
// CMS isn't listed: only the server calls it.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // 'unsafe-inline' because Next.js puts each page's data in inline scripts, and a static page
  // can't carry the per-request nonce that would allow only those.
  `script-src 'self' 'unsafe-inline'${IS_DEV ? " 'unsafe-eval'" : ""}`,
  // Inline event handlers (onerror="...") stay blocked all the same.
  "script-src-attr 'none'",
  // 'unsafe-inline' because next/image and Next.js's own error pages use inline styles.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https://res.cloudinary.com/dzpne110u/",
  "font-src 'self'",
  `connect-src 'self'${IS_DEV ? " ws:" : ""}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The same rule as frame-ancestors, for browsers that don't support it.
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Two years. No includeSubDomains or preload: the client's domain may have subdomains that
  // aren't ours, and one without HTTPS would stop working.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },
  images: {
    remotePatterns: [
      // Uploads from the CMS (production).
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dzpne110u/image/upload/*/3dwd/estudiocastelo/**",
      },
      // This website's own static images.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dzpne110u/image/upload/**/estudio_castelo/**",
      },
    ],
  },
};

export default nextConfig;
