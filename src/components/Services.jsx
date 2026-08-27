import services from "../data/services.json";
import Reveal from "./Reveal";

const ICONS = {
  megaphone:
    "M3 11v2a1 1 0 001 1h2l4 4V6l-4 4H4a1 1 0 00-1 1zm13.5 1c0-1.77-1-3.29-2.5-4.03v8.05c1.5-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  clock: "M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 10.4l4 2.4-.7 1.2L11 13V7h1.5z",
  user: "M12 12a5 5 0 10-5-5 5 5 0 005 5zm0 2c-4 0-8 2-8 5v3h16v-3c0-3-4-5-8-5z",
  signpost: "M11 2v3H4l-2 4 2 4h7v9h2v-9h7l2-4-2-4h-7V2z",
  car: "M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11h1a1 1 0 011 1v5a1 1 0 01-1 1h-1a2 2 0 11-4 0H9a2 2 0 11-4 0H4a1 1 0 01-1-1v-5a1 1 0 011-1z",
  truck: "M2 6h11v9H2zM13 9h4l3 3v3h-7zM6 18a2 2 0 100-4 2 2 0 000 4zM17 18a2 2 0 100-4 2 2 0 000 4z",
};

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-8 py-20 bg-ink-950">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— WHAT WE DO</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3">
            Outdoor Advertising Solutions
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Six powerful ways to get your brand seen by millions — on streets, highways, and
            everywhere in between.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group bg-white text-ink-950 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                <div className="relative h-24 bg-gradient-to-br from-ink-900 to-ink-950 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white/10 font-black text-5xl transition-transform duration-700 group-hover:scale-110">
                    0{i + 1}
                  </div>
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-brand-500 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d={ICONS[s.icon]} />
                    </svg>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-base">{s.title}</h3>
                  <p className="text-gray-500 text-[13px] mt-1.5 leading-snug">{s.desc}</p>
                  <ul className="mt-3 flex flex-col gap-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-1.5 text-[13px] text-gray-600">
                        <svg className="w-3 h-3 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4L8.3 11.6l6.3-6.3a1 1 0 011.4 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="group/link inline-flex items-center gap-1 mt-3 text-sm font-semibold text-brand-500 hover:text-brand-600"
                  >
                    Enquire Now
                    <span className="transition-transform group-hover/link:translate-x-1">↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}