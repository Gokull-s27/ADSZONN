"use client";
// Two components in this file:
//   TrustMarquee  - the scrolling logo strip under the Hero
//   CustomerLogos - the "Our Clients" grid further down
// Logos are read from public/assets/logos/ by getCustomerLogos.js.
// Name each file after the brand (e.g. "apollo-hospitals.png"): the name
// becomes the logo's description for Google, AI and screen readers.

function fileToLabel(file) {
  return file
    .replace(/\.[^/.]+$/, "") // strip the extension
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function LogoTile({ file, hidden = false }) {
  const label = fileToLabel(file);
  return (
    <div className="flex items-center justify-center h-16">
      <img
        src={`/assets/logos/${file}`}
        alt={hidden ? "" : label}
        loading="lazy"
        className="max-h-12 max-w-full object-contain grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all"
        onError={(e) => {
          // If the image is missing, hide it and show the brand name instead
          e.currentTarget.style.display = "none";
          e.currentTarget.nextSibling.style.display = "block";
        }}
      />
      <span className="hidden text-xs font-semibold text-gray-500">{label}</span>
    </div>
  );
}

export function TrustMarquee({ logos }) {
  if (!logos || logos.length === 0) return null;

  return (
    <section aria-label="Brands we have worked with" className="bg-ink-900/40 border-y border-white/5 py-8 overflow-hidden">
      <p className="text-center text-xs tracking-[0.25em] text-gray-500 font-semibold mb-6">
        TRUSTED BY LEADING BRANDS
      </p>
      <div className="relative w-full overflow-hidden no-scrollbar">
        <div className="flex w-max animate-marquee gap-16 items-center">
          {/* The list is shown twice so the scroll loops without a gap.
              The second copy is hidden from screen readers so names aren't read twice. */}
          {logos.map((file) => (
            <div key={file} className="shrink-0">
              <LogoTile file={file} />
            </div>
          ))}
          {logos.map((file) => (
            <div key={`${file}-copy`} className="shrink-0" aria-hidden="true">
              <LogoTile file={file} hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CustomerLogos({ logos }) {
  if (!logos || logos.length === 0) return null; // no logos yet: hide the section

  return (
    <section id="customers" className="px-6 md:px-8 py-16 bg-ink-950">
      <div className="max-w-7xl mx-auto w-full bg-[#F4F1EA] text-black rounded-[40px] p-10 md:p-16 my-4">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-14">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#B4471C]">— OUR CLIENTS</span>
            <h2 className="font-display font-black text-3xl md:text-5xl mt-3 text-ink-950 max-w-lg">
              Brands that trusted us with the <span className="text-[#B4471C] italic">street</span>.
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-xs lg:text-right">
            A short list of partners we&apos;ve helped make unmissable — regionally and nationally.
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