import fs from "fs";
import path from "path";
import { site } from "@/content/site";

const IMAGE_EXT = /\.(png|jpe?g|webp|avif)$/i;

function toTitleCase(str) {
  return str
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// "01-omr-hoarding--chennai.jpg" -> { order: 1, title: "Omr Hoarding", location: "Chennai" }
function parseFilename(filename) {
  const base = filename.replace(/\.[^.]+$/, ""); // remove .jpg
  const match = base.match(/^(\d+)-(.*)$/); // optional "01-" at the start
  const order = match ? Number(match[1]) : 999;
  const rest = match ? match[2] : base;
  const [titlePart, locationPart] = rest.split("--");
  return {
    order,
    title: toTitleCase(titlePart || rest),
    location: locationPart ? toTitleCase(locationPart) : "",
  };
}

// Reads public/assets/portfolio/<service folder>/ for every service in site.js
export function getPortfolioItems() {
  const baseDir = path.join(process.cwd(), "public", "assets", "portfolio");
  const items = [];

  for (const { folder, title: category } of site.services) {
    const dirPath = path.join(baseDir, folder);
    if (!fs.existsSync(dirPath)) continue;

    for (const file of fs.readdirSync(dirPath)) {
      if (!IMAGE_EXT.test(file)) continue;
      const { order, title, location } = parseFilename(file);
      items.push({
        order,
        title,
        sub: location ? `${location} • ${category}` : category,
        category,
        image: `${folder}/${file}`,
        // Description for Google, AI and screen readers
        alt: `${title}${location ? `, ${location}` : ""}, ${category} by ${site.name}`,
      });
    }
  }

  // Numbered photos first (01, 02…), then the rest alphabetically
  return items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
