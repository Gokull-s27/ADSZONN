"use client";
// This file exports TWO components: TrustMarquee (the scrolling strip near the
// top of the page) and CustomerLogos (the full grid section further down).
// Both now receive "logos" as a prop instead of importing customers.json —
// the actual filenames come from getCustomerLogos.js, which scans the folder.

function fileToLabel(file) {
  // Turns "swiggy-logo.png" into "Swiggy Logo" — used as a text fallback
  // if the image itself fails to load (broken file, wrong extension, etc).
  return file
    .replace(/\.[^/.]+$/, "") // strip the file extension
    .replace(/[-_]+/g, " ") // hyphens/underscores -> spaces
    .replace(/\b\w/g, (c) => c.toUpperCase()); // Capitalize Each Word
}

function LogoTile({ file }) {
  const label = fileToLabel(file);
  return (
    <div className="flex items-center justify-center h-16">
      <img
        src={`/assets/logos/${file}`}
        alt={label}
        className="max-h-12 max-w-full object-contain grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all"
        onError={(e) => {
          // If the image 404s, hide it and reveal the text label sitting next to it.
          e.currentTarget.style.display = "none";
          e.currentTarget.nextSibling.style.display = "block";
        }}
      />
      <span className="hidden text-xs font-semibold text-gray-500">{label}</span>
    </div>
  );
}

// The horizontally auto-scrolling strip of logos (usually placed right under the Hero).
export function TrustMarquee({ logos }) {
  if (!logos || logos.length === 0) return null; // nothing to show yet, render nothing

  // Duplicate the list so the CSS marquee animation can loop seamlessly.
  const doubled = [...logos, ...logos];

  return (
    <section className="bg-ink-900/40 border-y border-white/5 py-8 overflow-hidden">
      <p className="text-center text-xs tracking-[0.25em] text-gray-500 font-semibold mb-6">
        TRUSTED BY LEADING BRANDS
      </p>
      <div className="relative w-full overflow-hidden no-scrollbar">
        <div className="flex w-max animate-marquee gap-16 items-center">
          {doubled.map((file, i) => (
            <div key={`${file}-${i}`} className="shrink-0">
              <LogoTile file={file} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The full "Our Clients" grid section further down the page.
export default function CustomerLogos({ logos }) {
  if (!logos || logos.length === 0) {
    return (
      <section id="customers" className="px-6 md:px-8 py-16 bg-ink-950">
        <p className="text-center text-gray-500 text-sm">
          No client logos yet — drop image files into <code>public/assets/logos/</code>.
        </p>
      </section>
    );
  }

  return (
    <section id="customers" className="px-6 md:px-8 py-16 bg-ink-950">
      <div className="max-w-7xl mx-auto w-full bg-[#F4F1EA] text-black rounded-[40px] p-10 md:p-16 my-4 md:mx-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-14">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— OUR CLIENTS</span>
            <h2 className="font-display font-black text-3xl md:text-5xl mt-3 text-ink-950 max-w-lg">
              Brands that trusted us with the <span className="text-[#D35A27] italic">street</span>.
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xs lg:text-right">
            A short list of partners we've helped make unmissable — regionally and nationally.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {logos.map((file) => (
            <LogoTile key={file} file={file} />
          ))}
        </div>
      </div>
    </section>
  );
}