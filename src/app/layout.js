import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Adszonn — Outdoor Advertising Across Tamil Nadu",
  description:
    "Premium outdoor advertising across Tamil Nadu — billboards, road show vans, look walkers, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="bg-ink-950 text-white antialiased overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}