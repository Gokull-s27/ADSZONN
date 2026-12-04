"use client";

import { useEffect, useRef, useState } from "react";
import roadshowNiches from "../data/roadshowNiches.json";
import Reveal from "./Reveal";

// Filter buttons. Each must match a category label in src/lib/getPortfolioItems.js
const CATEGORIES = [
  "All",
  "Billboard",
  "Temporary Boards",
  "Look Walkers",
  "Direction Boards",
  "Auto Branding",
  "Road Show Vans",
];

// Shows the photo, or a plain placeholder box if the file fails to load
function PortfolioImage({ image, category, alt, className }) {
  const [failed, setFailed] = useState(!image);

  if (failed) {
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
      src={`/assets/portfolio/${image}`}
      alt={alt || category}
      loading="lazy"
      className={`${className} object-cover`}
      onError={() => setFailed(true)}
    />
  );
}

// Image for the Road Show Van niches (public/assets/roadshow-vans/)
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
      alt={`${title} by Adszonn`}
      loading="lazy"
      className="w-full h-56 rounded-2xl object-cover mt-5"
      onError={() => setFailed(true)}
    />
  );
}

export default function PortfolioSection({ items: portfolioItems = [] }) {
  const [filter, setFilter] = useState("All");
  const [modalCategory, setModalCategory] = useState(null); // which popup is open
  const [niche, setNiche] = useState(null); // Road Show Vans: chosen niche
  const trackRef = useRef(null);

  const visibleItems =
    filter === "All" ? portfolioItems : portfolioItems.filter((i) => i.category === filter);

  const openModal = (category) => {
    setNiche(null);
    setModalCategory(category);
  };

  const closeModal = () => {
    setModalCategory(null);
    setNiche(null);
  };

  // Escape key closes the popup
  useEffect(() => {
    if (!modalCategory) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalCategory]);

  const scrollTrack = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="px-6 md:px-8 py-24 max-w-7xl mx-auto">
      <Reveal>
        <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— OUR WORK</span>
        <h2 className="font-display font-black text-3xl md:text-5xl mt-3">Portfolio Showcase</h2>
        <p className="text-gray-400 mt-4 max-w-xl">
          Campaigns we have executed for brands across Tamil Nadu.
        </p>
      </Reveal>

      {/* Filter buttons */}
      <Reveal
        delay={100}
        className="flex gap-3 overflow-x-auto no-scrollbar justify-start md:justify-center mt-10 pb-2"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={filter === cat}
            onClick={() => setFilter(cat)}
            className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === cat
                ? "font-semibold bg-brand-500 text-white"
                : "border border-white/15 text-gray-300 hover:border-brand-400 hover:text-brand-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      {visibleItems.length === 0 ? (
        <p className="text-center text-gray-400 text-sm mt-16">
          Photos for this category are coming soon.{" "}
          <a href="#contact" className="text-brand-400 underline underline-offset-4">
            Ask us for examples
          </a>
          .
        </p>
      ) : (
        <div className="relative mt-10">
          {/* Scroll arrows (desktop only) */}
          <button
            type="button"
            aria-label="Scroll portfolio left"
            onClick={() => scrollTrack(-1)}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center"
          >
            <svg aria-hidden="true" className="w-5 h-5 text-ink-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Scroll portfolio right"
            onClick={() => scrollTrack(1)}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center"
          >
            <svg aria-hidden="true" className="w-5 h-5 text-ink-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Scrolling row of cards */}
          <div ref={trackRef} className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-2">
            {visibleItems.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => openModal(item.category)}
                className="text-left shrink-0 w-[280px] md:w-[320px] bg-[#F4F1EA] rounded-3xl p-4 shadow-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <PortfolioImage
                  image={item.image}
                  category={item.category}
                  alt={item.alt}
                  className="w-full h-44 rounded-2xl"
                />
                <div className="mt-4 px-1">
                  <p className="font-bold text-ink-950 text-base">{item.title}</p>
                  <p className="text-gray-600 text-sm mt-0.5">{item.sub}</p>
                  <span className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-brand-600">
                    View more ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popup */}
      {modalCategory && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modalCategory}
            className="bg-[#F4F1EA] text-ink-950 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-10 relative"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              autoFocus
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ink-950 text-white flex items-center justify-center hover:bg-brand-500 transition-colors"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {modalCategory === "Road Show Vans" ? (
              niche ? (
                // Step 2: a niche is chosen, so show its details
                <div>
                  <button
                    type="button"
                    onClick={() => setNiche(null)}
                    className="text-xs font-semibold text-gray-600 hover:text-brand-600 mb-4 inline-flex items-center gap-1"
                  >
                    ← Choose a different niche
                  </button>
                  <span className="block text-xs font-bold tracking-[0.2em] text-[#B4471C]">
                    — ROAD SHOW VANS · {niche.toUpperCase()}
                  </span>
                  <h3 className="font-display font-black text-2xl md:text-3xl mt-2">
                    {roadshowNiches[niche].title}
                  </h3>
                  <RoadshowImage asset={roadshowNiches[niche].asset} title={roadshowNiches[niche].title} />
                  <p className="text-gray-700 mt-4 max-w-lg leading-relaxed">{roadshowNiches[niche].desc}</p>
                  <a
                    href="#contact"
                    onClick={closeModal}
                    className="inline-flex items-center gap-1 mt-6 text-sm font-semibold text-brand-600 hover:text-brand-500"
                  >
                    Enquire about this van ↗
                  </a>
                </div>
              ) : (
                // Step 1: choose a niche
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#B4471C]">— ROAD SHOW VANS</span>
                  <h3 className="font-display font-black text-2xl md:text-3xl mt-2">What&apos;s the niche?</h3>
                  <p className="text-gray-700 mt-2 max-w-md">
                    Tell us your industry and we&apos;ll show you the road show van built for it.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-6">
                    {Object.keys(roadshowNiches).map((key) => (
                      <button
                        key={key}
                        type="button"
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
              // Any other category: grid of its photos
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#B4471C]">
                  — {modalCategory.toUpperCase()}
                </span>
                <h3 className="font-display font-black text-2xl md:text-3xl mt-2">Our {modalCategory}</h3>
                <p className="text-gray-700 mt-2 max-w-lg">
                  A closer look at {modalCategory.toLowerCase()} campaigns we&apos;ve executed.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {portfolioItems
                    .filter((i) => i.category === modalCategory)
                    .map((item) => (
                      <div key={item.image} className="bg-white rounded-2xl p-3 shadow-sm">
                        <PortfolioImage
                          image={item.image}
                          category={modalCategory}
                          alt={item.alt}
                          className="w-full h-36 rounded-xl"
                        />
                        <p className="font-bold text-sm mt-3">{item.title}</p>
                        <p className="text-gray-600 text-xs mt-0.5">{item.sub}</p>
                      </div>
                    ))}
                </div>
                <a
                  href="#contact"
                  onClick={closeModal}
                  className="inline-flex items-center gap-1 mt-6 text-sm font-semibold text-brand-600 hover:text-brand-500"
                >
                  Enquire about {modalCategory} ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}