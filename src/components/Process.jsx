import processSteps from "../data/process.json";
import Reveal from "./Reveal";

export default function ProcessSection() {
  return (
    <section id="process" className="px-6 md:px-8 py-24 bg-ink-900/30">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— HOW WE WORK</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3">Our 5-Step Process</h2>
          <p className="text-gray-400 mt-4 max-w-xl">
            A streamlined approach that takes your brand from concept to campaign — seamlessly.
          </p>
          <p className="mt-3 text-sm font-semibold tracking-wide text-brand-400">
            Consult → Plan → Execute → Monitor → Support
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-14">
          {processSteps.map((p, i) => (
            <Reveal key={p.num} delay={i * 80}>
              <div className="relative bg-ink-900 text-white rounded-3xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                <span className="absolute top-5 right-6 font-black text-3xl text-white/10">{p.num}</span>
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 10.4l4 2.4-.7 1.2L11 13V7h1.5z" />
                  </svg>
                </div>
                <h3 className="font-bold text-base">{p.title}</h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}