// Client logos, read from public/assets/logos/ by getCustomerLogos.js.
// Name each file after the brand (e.g. "apollo-hospitals.png"): the name
// becomes the logo's description for Google, AI and screen readers.

function fileToLabel(file) {
  return file
    .replace(/\.[^/.]+$/, "") // strip the extension
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function CustomerLogos({ logos }) {
  if (!logos || logos.length === 0) return null; // no logos yet: hide the section

  return (
    <section id="customers" className="px-6 md:px-8 py-20 bg-ink-950">
      <div className="max-w-7xl mx-auto bg-[#F4F1EA] text-ink-950 rounded-[40px] p-10 md:p-16">
        <span className="text-xs font-bold tracking-[0.2em] text-[#B4471C]">— OUR CLIENTS</span>
        <h2 className="font-display font-black text-3xl md:text-5xl mt-3 max-w-lg">
          Brands that trusted us with the <span className="text-[#B4471C] italic">street</span>.
        </h2>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-12">
          {logos.map((file) => (
            <li key={file} className="flex items-center justify-center h-20 bg-white rounded-2xl p-3">
              <img
                src={`/assets/logos/${file}`}
                alt={fileToLabel(file)}
                loading="lazy"
                className="max-h-14 max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
