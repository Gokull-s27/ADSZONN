// Run: npm run check-photos
// Lists any portfolio photo that doesn't follow:  what-it-is--where.jpg
import fs from "fs";
import path from "path";

const base = path.join(process.cwd(), "public", "assets", "portfolio");
const GOOD = /^(\d+-)?[a-z0-9]+(-[a-z0-9]+)*--[a-z0-9]+(-[a-z0-9]+)*\.(jpe?g|png|webp|avif)$/;
const BANNED = /^(\d+-)?(img|image|photo|dsc|title|whatsapp)[-_\d]/i;

let problems = 0;
for (const folder of fs.readdirSync(base)) {
  const dir = path.join(base, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const file of fs.readdirSync(dir)) {
    const sizeKB = Math.round(fs.statSync(path.join(dir, file)).size / 1024);
    if (!GOOD.test(file) || BANNED.test(file)) {
      console.log(`❌ ${folder}/${file}  →  rename to: what-it-is--where.jpg`);
      problems++;
    } else if (sizeKB > 600) {
      console.log(`⚠️  ${folder}/${file} is ${sizeKB} KB  →  compress it (under 600 KB)`);
      problems++;
    } else {
      console.log(`✅ ${folder}/${file}`);
    }
  }
}
console.log(problems ? `\n${problems} photo(s) need fixing.` : "\nAll photos look good!");
process.exit(problems ? 1 : 0);