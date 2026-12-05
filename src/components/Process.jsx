import processSteps from "../data/process.json";
import Reveal from "./Reveal";

export default function ProcessSection() {
  return (
    <section id="process" className="px-6 md:px-8 py-24 bg-ink-900/30">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— HOW WE WORK</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3">Our {processSteps.length}-Step Process</h2>
          <p className="text-gray-400 mt-4 max-w-xl">
            From your first call to the last day of the campaign, one team handles every step.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-14">
          {processSteps.map((p, i) => (
            <Reveal key={p.num} delay={i * 80}>
              <div className="bg-ink-900 text-white rounded-3xl p-6 h-full">
                <span className="text-sm font-semibold text-brand-400">Step {i + 1}</span>
                <h3 className="font-bold text-base mt-2">{p.title}</h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}