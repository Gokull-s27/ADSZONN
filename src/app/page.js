import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { TrustMarquee } from "@/components/CustomerLogos";
import PortfolioSection from "@/components/PortfolioSection";
import Services from "@/components/Services";
import StatsStrip from "@/components/StatsStrip";
import WhyUs from "@/components/WhyUs";
import ProcessSection from "@/components/Process";
import CustomerLogos from "@/components/CustomerLogos";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { getPortfolioItems } from "@/lib/getPortfolioItems";
import { getCustomerLogos } from "@/lib/getCustomerLogos";
import { site } from "@/content/site";
import FAQ from "@/components/FAQ";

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
  areaServed: ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Vellore"].map((name) => ({
    "@type": "City",
    name,
  })),
  makesOffer: site.services.map((name) => ({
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
        <PortfolioSection items={portfolioItems} />
        <Services />
        <StatsStrip />
        <WhyUs />
        <ProcessSection />
        <CustomerLogos logos={logos} />
        <ContactForm />
        
        <CustomerLogos logos={logos} />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}