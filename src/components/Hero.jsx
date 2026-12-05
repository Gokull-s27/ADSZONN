import { site, yearsInBusiness } from "@/content/site";

// Every number comes from site.js, so the page can't contradict itself
const stats = [
  { value: site.services.length, label: "Media Formats" },
  { value: `${yearsInBusiness}+`, label: "Years Experience" },
  { value: site.ownedBillboards, label: "Owned Billboards" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-8 overflow-hidden bg-black">
      <div className="absolute top-24 left-6 md:left-8 flex items-center gap-2 animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D35A27]"></span>
        <span className="text-[11px] font-semibold tracking-[0.2em] text-gray-400 uppercase">
          Est. {site.foundedYear} · {site.region}, India
        </span>
      </div>

      <div className="relative max-w-4xl mx-auto w-full">
        <h1 className="animate-fade-up font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white">
          Advertising that the <span className="text-[#D35A27] italic">street</span> remembers.
        </h1>
        <p className="animate-fade-up max-w-xl text-gray-400 mt-6 text-base md:text-lg" style={{ animationDelay: "0.15s" }}>
          Billboards, road show vans, look walkers and auto branding on the highways, junctions and
          market streets your customers pass every day, across {site.region}.
        </p>

        <div className="animate-fade-up flex flex-wrap items-center gap-6 mt-8" style={{ animationDelay: "0.3s" }}>
          <a
            href="#portfolio"
            className="bg-[#B4471C] text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-[#963A16] transition-colors"
          >
            View the work →
          </a>
          <a href="#contact" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
            Get a free site survey ↗
          </a>
        </div>

        <dl className="animate-fade-up grid grid-cols-3 max-w-lg mt-16 divide-x divide-white/10" style={{ animationDelay: "0.45s" }}>
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse ${i === 0 ? "pr-6" : i === 2 ? "pl-6" : "px-6"}`}>
              <dt className="text-[11px] text-gray-500 mt-1 tracking-wide uppercase">{s.label}</dt>
              <dd className="text-4xl font-extrabold text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
