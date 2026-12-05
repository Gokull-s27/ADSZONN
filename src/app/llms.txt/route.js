import { site } from "@/content/site";
import { faq } from "@/content/faq";

// Builds /llms.txt from site.js and faq.js, so it always matches the website.
// (Replaces the old public/llms.txt, which had to be updated by hand.)
export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${site.name}`,
    "",
    `> Outdoor advertising agency based in ${site.city}, ${site.region}, India, since ${site.foundedYear}. ${site.ownedBillboards} owned billboards.`,
    "",
    "## Services",
    ...site.services.map((s) => `- ${s.title}: ${s.desc}`),
    "",
    "## Areas served",
    `${site.cities.join(", ")} and other towns in ${site.region}.`,
    "",
    "## Frequently asked questions",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contact",
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Website: ${site.url}`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
