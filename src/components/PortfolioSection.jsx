"use client";
// "use client" tells Next.js: "this component runs in the browser, not the server."
// You need this because we use useState (React's way of storing changing values,
// like a variable that re-renders the page when it changes) and onClick handlers.
// Without this line, Next.js treats the file as server-only and buttons won't work.

import { useRef, useState } from "react";
import roadshowNiches from "../data/roadshowNiches.json";
// This pulls in the roadshowNiches.json file directly as a JS object.
// Next.js lets you "import" JSON like this — no fetch() needed, it's bundled in.
import Reveal from "./Reveal";
// Reveal is our custom scroll-fade-in wrapper component (like a Django template
// tag you reuse everywhere — wrap anything in <Reveal> and it fades in on scroll).

// Fixed list of filter buttons shown at the top of the Portfolio section.
// "All" always exists; the rest must exactly match the "category" field
// used inside data/portfolioItems or inside getPortfolioItems.js.
const CATEGORIES = [
  "All",
  "Billboard",
  "Temporary Boards",
  "Look Walkers",
  "Direction Boards",
  "Auto Branding",
  "Road Show Vans",
];

// ---------------------------------------------------------------------------
// PortfolioImage: a small reusable component (like a Django template partial)
// that tries to show a real photo, and silently falls back to a colored
// placeholder box if the image file doesn't exist or fails to load.
// ---------------------------------------------------------------------------
function PortfolioImage({ image, category, className }) {
  // useState(!image) means: "start as failed=true if there's no image filename at all."
  const [failed, setFailed] = useState(!image);

  if (failed) {
    // Placeholder shown when there's no image OR the image 404'd.
    return (
      <div className={`${className} bg-ink-950 flex items-center justify-center`}>
        <span className="text-brand-400/70 text-xs font-semibold tracking-widest">
          {category.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      // Files under /public/ are served from the root URL automatically in Next.js.
      // So a file at public/assets/portfolio/billboard/x.jpg is reachable at
      // /assets/portfolio/billboard/x.jpg — that's why "image" already includes
      // the folder name (e.g. "billboard/x.jpg") when it comes from getPortfolioItems.js.
      src={`/assets/portfolio/${image}`}
      alt={category}
      className={`${className} object-cover`}
      // onError fires automatically if the browser can't load the image
      // (wrong filename, file doesn't exist, etc). We just flip failed=true,
      // which re-renders this component into the placeholder above.
      onError={() => setFailed(true)}
    />
  );
}

// Same idea as PortfolioImage, but specifically for the Road Show Van niche
// images stored in public/assets/roadshow-vans/.
function RoadshowImage({ asset, title }) {
  const [failed, setFailed] = useState(!asset);
  if (failed) {
    return (
      <div className="w-full h-56 rounded-2xl bg-ink-950 flex items-center justify-center mt-5">
        <span className="text-brand-400/70 text-xs font-semibold tracking-widest">
          {title.toUpperCase()}
        </span>
      </div>
    );
  }
  return (
    <img
      src={`/assets/roadshow-vans/${asset}`}
      alt={title}
      className="w-full h-56 rounded-2xl object-cover mt-5"
      onError={() => setFailed(true)}
    />
  );
}

// ---------------------------------------------------------------------------
// Main component. Next.js's page.js calls this and passes it "items" —
// the array built by getPortfolioItems.js (which scans your folders).
// We rename the prop to "portfolioItems" locally just for readability.
// ---------------------------------------------------------------------------
export default function PortfolioSection({ items: portfolioItems }) {
  // Which filter button is currently active. Starts on "All".
  const [filter, setFilter] = useState("All");

  // Which category's modal (popup) is currently open. null = no modal open.
  const [modalCategory, setModalCategory] = useState(null);

  // Only used for the "Road Show Vans" category: which niche (Real Estate /
  // Vehicle) the user picked inside that modal. null = still choosing.
  const [niche, setNiche] = useState(null);

  // A "ref" is a direct handle to a real DOM element — here, the horizontally
  // scrolling row of cards — so we can call .scrollBy() on it from the arrow buttons.
  const trackRef = useRef(null);

  // Recompute which cards should be visible whenever "filter" changes.
  // This is NOT stored in state — it's just recalculated on every render,
  // similar to a Django template filter running fresh each time the page renders.
  const visibleItems =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((i) => i.category === filter);

  const openModal = (category) => {
    setNiche(null); // always reset niche choice when opening a fresh modal
    setModalCategory(category);
  };

  const closeModal = () => {
    setModalCategory(null);
    setNiche(null);
  };

  // dir is -1 (left arrow) or 1 (right arrow). Scrolls the card row smoothly.
  const scrollTrack = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="px-6 md:px-8 py-24 max-w-7xl mx-auto">
      {/* Section heading — wrapped in Reveal so it fades in on scroll */}
      <Reveal>
        <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">
          — OUR WORK
        </span>
        <h2 className="font-display font-black text-3xl md:text-5xl mt-3">
          Portfolio Showcase
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl">
          Campaigns we have executed for brands across Chennai.
        </p>
      </Reveal>

      {/* Filter buttons row */}
      <Reveal
        delay={100}
        className="flex gap-3 overflow-x-auto no-scrollbar justify-start md:justify-center mt-10 pb-2"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat} // React needs a unique "key" on every item in a .map() loop
            onClick={() => setFilter(cat)}
            // Conditional className: highlighted style if this button is the active filter
            className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === cat
                ? "font-semibold bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-[0_0_20px_rgba(242,101,34,0.35)]"
                : "border border-white/15 text-gray-300 hover:border-brand-400 hover:text-brand-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      {/* If the chosen filter has zero matching items, show a friendly message
          instead of an empty blank space. */}
      {visibleItems.length === 0 ? (
        <p className="text-center text-gray-500 text-sm mt-16">
          No items in this category yet — drop an image into its folder in{" "}
          <code>public/assets/portfolio/</code>.
        </p>
      ) : (
        <div className="relative mt-10">
          {/* Left/right scroll arrow buttons — only visible on desktop (md:flex) */}
          <button
            onClick={() => scrollTrack(-1)}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center hover:scale-105 transition-transform"
          >
            <svg className="w-5 h-5 text-ink-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scrollTrack(1)}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center hover:scale-105 transition-transform"
          >
            <svg className="w-5 h-5 text-ink-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* The horizontally scrolling row of portfolio cards */}
          <div ref={trackRef} className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-2">
            {visibleItems.map((item, i) => (
              <button
                key={`${item.image}-${i}`} // combine image+index to guarantee uniqueness
                onClick={() => openModal(item.category)} // clicking a card opens that category's modal
                className="text-left shrink-0 w-[280px] md:w-[320px] bg-[#F4F1EA] rounded-3xl p-4 shadow-md flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <PortfolioImage image={item.image} category={item.category} className="w-full h-44 rounded-2xl" />
                <div className="mt-4 px-1">
                  <p className="font-bold text-ink-950 text-base">{item.title}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{item.sub}</p>
                  <span className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-brand-500">
                    View more ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================
          MODAL (popup) — only rendered at all when modalCategory is not null.
          This is the "&&" trick: {condition && <jsx/>} means "only show this
          JSX if condition is truthy." It's React's version of Django's
          {% if %} template tag.
      =================================================================== */}
      {modalCategory && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          // Clicking the dark backdrop (but not the white card itself) closes the modal.
          // e.target is what was actually clicked; e.currentTarget is this div itself.
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="bg-[#F4F1EA] text-ink-950 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-10 relative animate-scale-in">
            {/* Close (X) button */}
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ink-950 text-white flex items-center justify-center hover:bg-brand-500 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Road Show Vans gets special two-step content: pick a niche first,
                THEN see details. Every other category just shows a photo grid. */}
            {modalCategory === "Road Show Vans" ? (
              niche ? (
                // --- Step 2: a niche IS chosen, show its details ---
                <div>
                  <button
                    onClick={() => setNiche(null)} // go back to niche picker
                    className="text-xs font-semibold text-gray-500 hover:text-brand-500 mb-4 inline-flex items-center gap-1"
                  >
                    ← Choose a different niche
                  </button>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">
                    — ROAD SHOW VANS · {niche.toUpperCase()}
                  </span>
                  <h3 className="font-display font-black text-2xl md:text-3xl mt-2">
                    {roadshowNiches[niche].title}
                  </h3>
                  <RoadshowImage asset={roadshowNiches[niche].asset} title={roadshowNiches[niche].title} />
                  <p className="text-gray-600 mt-4 max-w-lg leading-relaxed">
                    {roadshowNiches[niche].desc}
                  </p>
                  <a
                    href="#contact"
                    onClick={closeModal} // clicking this link also closes the modal before scrolling down
                    className="inline-flex items-center gap-1 mt-6 text-sm font-semibold text-brand-500 hover:text-brand-600"
                  >
                    Enquire about this van <span>↗</span>
                  </a>
                </div>
              ) : (
                // --- Step 1: no niche chosen yet, show the picker buttons ---
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">
                    — ROAD SHOW VANS
                  </span>
                  <h3 className="font-display font-black text-2xl md:text-3xl mt-2">
                    What's the niche?
                  </h3>
                  <p className="text-gray-600 mt-2 max-w-md">
                    Tell us your industry and we'll show you the road show van built for it.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-6">
                    {/* Object.keys() turns { "Real Estate": {...}, "Vehicle": {...} }
                        into ["Real Estate", "Vehicle"] so we can .map() over it as buttons. */}
                    {Object.keys(roadshowNiches).map((key) => (
                      <button
                        key={key}
                        onClick={() => setNiche(key)}
                        className="px-6 py-3 rounded-full bg-ink-950 text-white font-semibold text-sm hover:bg-brand-500 transition-colors"
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              // --- Any other category: just show a grid of matching photos ---
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">
                  — {modalCategory.toUpperCase()}
                </span>
                <h3 className="font-display font-black text-2xl md:text-3xl mt-2">
                  Our {modalCategory}
                </h3>
                <p className="text-gray-600 mt-2 max-w-lg">
                  A closer look at {modalCategory.toLowerCase()} campaigns we've executed across
                  Chennai.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {portfolioItems
                    .filter((i) => i.category === modalCategory) // only this category's items
                    .map((item, i) => (
                      <div key={i} className="bg-white rounded-2xl p-3 shadow-sm">
                        <PortfolioImage image={item.image} category={modalCategory} className="w-full h-36 rounded-xl" />
                        <p className="font-bold text-sm mt-3">{item.title}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{item.sub}</p>
                      </div>
                    ))}
                </div>
                <a
                  href="#contact"
                  onClick={closeModal}
                  className="inline-flex items-center gap-1 mt-6 text-sm font-semibold text-brand-500 hover:text-brand-600"
                >
                  Enquire about {modalCategory} <span>↗</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}