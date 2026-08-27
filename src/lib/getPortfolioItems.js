import fs from "fs";
import path from "path";

// Folder name (inside public/assets/portfolio/) -> display category label
const CATEGORY_FOLDERS = {
  billboard: "Billboard",
  "temporary-boards": "Temporary Boards",
  "look-walkers": "Look Walkers",
  "direction-boards": "Direction Boards",
  "auto-branding": "Auto Branding",
  "roadshow-vans": "Road Show Vans",
};

function toTitleCase(str) {
  return str
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// "streatkt-road--chennai.png" -> { title: "Streatkt Road", location: "Chennai" }
function parseFilename(filename) {
  const ext = path.extname(filename);
  const base = filename.slice(0, -ext.length);
  const [titlePart, locationPart] = base.split("--");
  return {
    title: toTitleCase(titlePart || base),
    location: locationPart ? toTitleCase(locationPart) : "",
  };
}

const IMAGE_EXT = /\.(png|jpe?g|webp|avif)$/i;

export function getPortfolioItems() {
  const baseDir = path.join(process.cwd(), "public", "assets", "portfolio");
  const items = [];

  for (const [folder, categoryLabel] of Object.entries(CATEGORY_FOLDERS)) {
    const dirPath = path.join(baseDir, folder);
    if (!fs.existsSync(dirPath)) continue;

    const files = fs.readdirSync(dirPath).filter((f) => IMAGE_EXT.test(f));

    for (const file of files) {
      const { title, location } = parseFilename(file);
      items.push({
        title,
        sub: location ? `${location} • ${categoryLabel}` : categoryLabel,
        category: categoryLabel,
        image: `${folder}/${file}`,
      });
    }
  }

  return items;
}