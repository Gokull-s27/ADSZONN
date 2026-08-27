import fs from "fs";
import path from "path";

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|svg)$/i;

// Scans public/assets/logos/ and returns every image filename found there.
// No JSON file to edit — just drop a logo image in and it shows up.
export function getCustomerLogos() {
  const dirPath = path.join(process.cwd(), "public", "assets", "logos");
  if (!fs.existsSync(dirPath)) return [];

  return fs.readdirSync(dirPath).filter((f) => IMAGE_EXT.test(f));
}