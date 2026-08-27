import whyUs from "../data/whyUs.json";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why-us" className="px-6 md:px-8 py-24 bg-[#F4F1EA] text-black">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— WHY CHOOSE US</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3 text-ink-950">
            The Outdoor Advertising Partner You Can Trust
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-4 mt-16 divide-y md:divide-y-0 md:divide-x divide-gray-300">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="py-8 md:py-0 md:px-8 first:pl-0 last:pr-0">
              <span className="font-display italic text-4xl text-[#D35A27]">0{i + 1}</span>
              <h3 className="font-display font-bold text-lg text-ink-950 mt-4">{w.title}</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">{w.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}