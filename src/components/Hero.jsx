import { site } from "@/content/site";
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-8 overflow-hidden bg-black">
      <div className="absolute top-6 left-6 md:top-8 md:left-8 flex items-center gap-2 animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D35A27]"></span>
        <span className="text-[11px] font-semibold tracking-[0.2em] text-gray-400 uppercase">
          Est. 2015 · Tamil Nadu, India
        </span>
      </div>

      <div className="relative max-w-4xl mx-auto w-full">
        <div>
          <h1 className="animate-fade-up font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white">
            Advertising that the <span className="text-[#D35A27] italic">street</span> remembers.
          </h1>
          <p className="animate-fade-up max-w-xl text-gray-400 mt-6 text-base md:text-lg" style={{ animationDelay: "0.15s" }}>
            We plant your brand where a million eyes already look — highways, junctions, market
            corners, and every commute in between. Twenty years of outdoor craft, all across
            Tamil Nadu.
          </p>

          <div className="animate-fade-up flex flex-wrap items-center gap-6 mt-8" style={{ animationDelay: "0.3s" }}>
            <a
              href="#portfolio"
              className="bg-[#D35A27] text-white rounded-full px-6 py-3 font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D35A27]/30"
            >
              View the work →
            </a>
            <a href="#contact" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
              Get a free site survey ↗
            </a>
          </div>
        </div>

        <div className="animate-fade-up grid grid-cols-3 max-w-lg mt-16 divide-x divide-white/10" style={{ animationDelay: "0.45s" }}>
          <div className="pr-6">
            <p className="text-4xl font-extrabold text-white">{site.formats}</p>
            <p className="text-[11px] text-gray-500 mt-1 tracking-wide uppercase">Media Formats</p>
          </div>
          <div className="px-6">
            <p className="text-4xl font-extrabold text-white">2</p>
            <p className="text-[11px] text-gray-500 mt-1 tracking-wide uppercase">Decades Experience</p>
          </div>
          <div className="pl-6">
            <p className="text-4xl font-extrabold text-white">70+</p>
            <p className="text-[11px] text-gray-500 mt-1 tracking-wide uppercase">Owned Billboards</p>
          </div>
        </div>
      </div>
    </section>
  );
}