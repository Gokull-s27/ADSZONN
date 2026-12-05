import { site } from "./site";

// ["a", "b", "c"] -> "a, b and c"
const list = (items) => new Intl.ListFormat("en-IN", { type: "conjunction" }).format(items);

// Each question and answer appears on the site AND is given to Google/AI as structured data.
// Only publish answers that are TRUE. AI tools will repeat them to customers.
//
// To add one: copy a block below, write a full-sentence answer, save, push.
// Waiting for your real answers (add them when you have them):
//   - "How much does billboard advertising cost in Chennai?"  → your real ₹ range per month
//   - "How long does it take to put up a billboard?"          → your real number of days
//   - "Which areas in Chennai are your billboards in?"         → your real roads/areas
export const faq = [
  {
    q: "What billboard sizes are available?",
    a: "Sizes range from 20×10 ft to 50×20 ft. Both illuminated and non-illuminated billboards are available.",
  },
  {
    q: `Which cities does ${site.name} cover?`,
    a: `${site.name} is based in ${site.city} and runs outdoor campaigns across ${site.region}, including ${list(site.cities)}.`,
  },
  {
    q: "Do you handle printing, installation and permissions?",
    a: `Yes. ${site.name} handles site selection, permissions, printing, installation and maintenance, so clients deal with a single vendor.`,
  },
  {
    q: "What is the minimum campaign duration?",
    a: "Temporary boards can run from 15 days. Billboards are usually booked monthly, and long-term contracts are available.",
  },
  {
    q: "What outdoor advertising do you offer besides billboards?",
    a: `Besides billboards, ${site.name} offers ${list(
      site.services.filter((s) => s.title !== "Billboards").map((s) => s.title.toLowerCase())
    )} across ${site.region}.`,
  },
  {
    q: "How do I get a quote?",
    a: `Call ${site.phone}, email ${site.email}, or use the enquiry form on this page. Share the area, dates and budget, and you'll get site options with photos and a quote.`,
  },
];
