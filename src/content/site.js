// Single source of truth: every business fact lives here.
// Every other file imports from here, so nothing is typed twice.
export const site = {
  name: "Adszonn",
  legalName: "Adszonn Advertising",
  url: "https://adszonn-lovat.vercel.app", // change this when you buy your own domain
  description:
    "Billboards, road show vans, look walkers, direction boards, temporary boards and auto branding across Tamil Nadu.",
  foundedYear: 2015, // CONFIRM the real year. Years in business are calculated from this.
  ownedBillboards: "70+",
  phone: "+91 98400 89245",
  email: "satyajit@adszonn.com",
  city: "Chennai",
  region: "Tamil Nadu",
  cities: ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Vellore"],

  // One list for everything: Services section, footer, form dropdown,
  // form validation, portfolio filters and folders, structured data and llms.txt.
  // "folder" = the folder name inside public/assets/portfolio/
  services: [
    {
      title: "Billboards",
      folder: "billboard",
      icon: "megaphone",
      desc: "Hoardings on highways and city junctions. Sizes from 20x10 ft to 50x20 ft, lit or unlit.",
      bullets: ["Highway & urban placement", "Illuminated options", "1L+ daily viewership"], // CONFIRM 1L+
    },
    {
      title: "Road Show Vans",
      folder: "roadshow-vans",
      icon: "truck",
      desc: "LED vans with a sound system and live MC that tour the neighbourhoods your customers live in.",
      bullets: ["LED screen displays", "Sound system & MC", "Multi-city tours"],
    },
    {
      title: "Look Walkers",
      folder: "look-walkers",
      icon: "user",
      desc: "People wearing your ad, walking through crowded markets and shopping streets.",
      bullets: ["Busy market streets", "Weekend & event campaigns", "Can hand out flyers"],
    },
    {
      title: "Direction Boards",
      folder: "direction-boards",
      icon: "signpost",
      desc: "Signage that guides traffic from the main road to your showroom, site or event.",
      bullets: ["Highway & junction placement", "Showroom locators", "Long-term contracts"],
    },
    {
      title: "Temporary Boards",
      folder: "temporary-boards",
      icon: "clock",
      desc: "Short-run boards for launches, sales and festival seasons.",
      bullets: ["15-day to 3-month campaigns", "Festival & seasonal specials", "Quick turnaround"],
    },
    {
      title: "Auto Branding",
      folder: "auto-branding",
      icon: "car",
      desc: "Full wraps, hood branding and back panels on auto rickshaws across the city.",
      bullets: ["Full body & hood wraps", "City-wide fleet coverage", "Back panel ads"],
    },
  ],
};

export const yearsInBusiness = new Date().getFullYear() - site.foundedYear;
export const serviceTitles = site.services.map((s) => s.title);
export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const mailHref = `mailto:${site.email}`;
