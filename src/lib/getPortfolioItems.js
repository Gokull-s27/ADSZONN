import fs from "fs";
import path from "path";

// Folder name (inside public/assets/portfolio/) -> label shown on the site
const CATEGORY_FOLDERS = {
  billboard: "Billboard",
  "temporary-boards": "Temporary Boards",
  "look-walkers": "Look Walkers",
  "direction-boards": "Direction Boards",
  "auto-branding": "Auto Branding",
  "roadshow-vans": "Road Show Vans",
};

const IMAGE_EXT = /\.(png|jpe?g|webp|avif)$/i;

function toTitleCase(str) {
  return str
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// "01-omr-hoarding--chennai.jpg" -> { order: 1, title: "Omr Hoarding", location: "Chennai" }
function parseFilename(filename) {
  const base = filename.replace(/\.[^.]+$/, "");          // remove .jpg
  const match = base.match(/^(\d+)-(.*)$/);               // optional "01-" at the start
  const order = match ? Number(match[1]) : 999;
  const rest = match ? match[2] : base;
  const [titlePart, locationPart] = rest.split("--");
  return {
    order,
    title: toTitleCase(titlePart || rest),
    location: locationPart ? toTitleCase(locationPart) : "",
  };
}

export function getPortfolioItems() {
  const baseDir = path.join(process.cwd(), "public", "assets", "portfolio");
  const items = [];

  for (const [folder, categoryLabel] of Object.entries(CATEGORY_FOLDERS)) {
    const dirPath = path.join(baseDir, folder);
    if (!fs.existsSync(dirPath)) continue;

    for (const file of fs.readdirSync(dirPath)) {
      if (!IMAGE_EXT.test(file)) continue;
      const { order, title, location } = parseFilename(file);
      items.push({
        order,
        title,
        sub: location ? `${location} • ${categoryLabel}` : categoryLabel,
        category: categoryLabel,
        image: `${folder}/${file}`,
        // Description for Google, AI and screen readers
        alt: `${title}${location ? `, ${location}` : ""}, ${categoryLabel} by Adszonn`,
      });
    }
  }

  // Numbered photos first (01, 02…), then the rest alphabetically
  return items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}