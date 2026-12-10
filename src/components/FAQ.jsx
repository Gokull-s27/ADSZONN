import { faq } from "@/content/faq";
import Reveal from "./Reveal";

// Structured data so Google and AI read these as real questions and answers
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className="px-6 md:px-8 py-20 bg-ink-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Same container as the other sections, so the heading lines up with theirs */}
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.2em] text-brand-500">— FAQ</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3">Common Questions</h2>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Quick answers about sizes, locations, timelines and how we work.
          </p>
        </Reveal>

        {/* Questions stay at a comfortable reading width */}
        <div className="mt-10 max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <h3 className="text-base md:text-lg">{item.q}</h3>
                <span
                  aria-hidden="true"
                  className="text-brand-400 text-2xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-300 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}