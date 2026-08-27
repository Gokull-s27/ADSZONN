import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { TrustMarquee } from "../components/CustomerLogos";
import PortfolioSection from "../components/PortfolioSection";
import Services from "../components/Services";
import StatsStrip from "../components/StatsStrip";
import WhyUs from "../components/WhyUs";
import ProcessSection from "../components/Process";
import CustomerLogos from "../components/CustomerLogos";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { getPortfolioItems } from "../lib/getPortfolioItems";
import { getCustomerLogos } from "../lib/getCustomerLogos";

export default function Home() {
  // Both of these run on the SERVER at build/request time — they read your
  // public/assets/ folders directly using Node's fs module and hand the
  // resulting lists down as props. This is why PortfolioSection.jsx and
  // CustomerLogos.jsx no longer import any JSON file themselves.
  const portfolioItems = getPortfolioItems();
  const logos = getCustomerLogos();

  return (
    <>
      <Navbar />
      <Hero />
      <TrustMarquee logos={logos} />
      <PortfolioSection items={portfolioItems} />
      <Services />
      <StatsStrip />
      <WhyUs />
      <ProcessSection />
      <CustomerLogos logos={logos} />
      <ContactForm />
      <Footer />
    </>
  );
}