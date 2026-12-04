import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Italic is loaded properly, so the browser doesn't fake a slanted version
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Everything Google and social apps (WhatsApp, LinkedIn) read about your page
export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}: Outdoor Advertising Across Tamil Nadu`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: `${site.name}: Outdoor Advertising Across Tamil Nadu`,
    description: site.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="bg-ink-950 text-white antialiased overflow-x-hidden font-sans">
        {/* Keyboard users can jump straight past the menu */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}