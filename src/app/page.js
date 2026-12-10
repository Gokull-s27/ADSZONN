import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CustomerLogos, { TrustMarquee } from "@/components/CustomerLogos";
import Services from "@/components/Services";
import PortfolioSection from "@/components/PortfolioSection";
import WhyUs from "@/components/WhyUs";
import ProcessSection from "@/components/Process";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { getPortfolioItems } from "@/lib/getPortfolioItems";
import { getCustomerLogos } from "@/lib/getCustomerLogos";
import { site } from "@/content/site";

// Works whether services in site.js are plain names or objects with a title
const serviceNames = site.services.map((s) => (typeof s === "string" ? s : s.title));
const cities = site.cities ?? ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Vellore"];

// Structured data: a machine-readable "business card" for Google and AI tools
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  telephone: site.phone.replace(/\s/g, ""),
  email: site.email,
  description: site.description,
  foundingDate: String(site.foundedYear),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "IN",
  },
  areaServed: cities.map((name) => ({ "@type": "City", name })),
  makesOffer: serviceNames.map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export default function Home() {
  // These run on the server: they read the image folders in public/assets/
  const portfolioItems = getPortfolioItems();
  const logos = getCustomerLogos();

  return (
    <>
      <script
        type="application/ld+json"
        // Replacing "<" means no text can break out of this script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustMarquee logos={logos} />
        <Services />
        <PortfolioSection items={portfolioItems} />
        <WhyUs />
        <ProcessSection />
        <CustomerLogos logos={logos} />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}