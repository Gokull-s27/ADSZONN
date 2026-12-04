import { faq } from "@/content/faq";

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
    <section id="faq" className="px-6 md:px-8 py-24 bg-ink-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="max-w-3xl mx-auto">
        <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— FAQ</span>
        <h2 className="font-display font-black text-3xl md:text-5xl mt-3">Common questions</h2>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <h3 className="text-base md:text-lg">{item.q}</h3>
                <span aria-hidden="true" className="text-brand-400 text-2xl transition-transform group-open:rotate-45">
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