import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 *
 * `script-src` keeps `'unsafe-inline'` deliberately. Next.js App Router streams
 * the RSC payload through inline `self.__next_f.push(...)` scripts whose content
 * changes with every build, so they can be allowed only by nonce — and nonces
 * require per-request rendering, which would turn this fully-prerendered site
 * into a dynamic one (no CDN caching, slower TTFB). The trade is worth taking
 * here: the site renders no user input, has no forms, no API routes, no auth and
 * no third-party scripts, so there is no injection surface for `'unsafe-inline'`
 * to widen. If a route ever accepts input, move to the nonce recipe in
 * node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md.
 *
 * `style-src` needs `'unsafe-inline'` for next/font's generated @font-face block
 * and for React inline `style` attributes (transition delays in the reveals).
 *
 * `'unsafe-eval'` and the websocket origin are dev-only: React's dev build uses
 * eval for error stacks, and Turbopack's HMR client opens a websocket.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "media-src 'self'",
  "base-uri 'self'",
  // No forms anywhere on the site, so no form target is legitimate.
  "form-action 'none'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/** Every powerful browser feature the site never uses, switched off by name. */
const permissionsPolicy = [
  "accelerometer",
  "ambient-light-sensor",
  "autoplay",
  "browsing-topics",
  "camera",
  "display-capture",
  "encrypted-media",
  "fullscreen",
  "geolocation",
  "gyroscope",
  "idle-detection",
  "interest-cohort",
  "local-fonts",
  "magnetometer",
  "microphone",
  "midi",
  "payment",
  "picture-in-picture",
  "publickey-credentials-get",
  "screen-wake-lock",
  "serial",
  "usb",
  "xr-spatial-tracking",
]
  .map((feature) => `${feature}=()`)
  .join(", ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  /**
   * Two years, subdomains included, and eligible for the browser preload list.
   * Both of those are commitments: every present and future subdomain of the
   * apex must be served over HTTPS. That holds for this site (Vercel issues and
   * renews certs automatically). Submit at https://hstspreload.org once a
   * custom domain is live.
   */
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Belt-and-braces alongside CSP frame-ancestors, for pre-CSP3 browsers.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  // Severs the opener relationship for the target="_blank" CV/GitHub/LinkedIn links.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  // Kills the legacy Flash/Acrobat crossdomain.xml trust path.
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  // Asks the browser for a dedicated origin-keyed agent cluster.
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework and version to scanners.
  poweredByHeader: false,
  images: {
    // No remote patterns are configured, so the optimizer will not proxy
    // arbitrary third-party URLs. SVG stays off: it can carry script.
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        /**
         * Social scrapers (Slack, LinkedIn, X, iMessage) embed these as
         * cross-origin subresources, which `same-origin` CORP would block.
         */
        source: "/:path(opengraph-image|icon|twitter-image)",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
    ];
  },
};

export default nextConfig;
