const isDev = process.env.NODE_ENV !== "production";

// Content Security Policy: a list of where the browser may load things from.
const csp = [
  "default-src 'self'",                                         // by default, only my own site
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`, // Next.js needs inline scripts; dev mode also needs eval
  "style-src 'self' 'unsafe-inline'",                           // Tailwind/Next inline styles
  "img-src 'self' data: blob:",                                 // images only from my site
  "font-src 'self'",                                            // next/font serves fonts from my site
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,              // dev hot reload uses websockets
  "object-src 'none'",                                          // no Flash or other plugins
  "base-uri 'self'",
  "form-action 'self'",                                         // forms can only submit to my site
  "frame-ancestors 'none'",                                     // nobody can put my site in an iframe
  ...(isDev ? [] : ["upgrade-insecure-requests"]),              // force https on the live site
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Always use HTTPS for 2 years
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Don't guess file types (stops some script attacks)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Older browsers: block being framed (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Send less of your URL to other sites
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Turn off device features the site never uses
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false, // don't tell attackers we use Next.js
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;