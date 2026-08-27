"use client";
import { useState } from "react";

const SERVICES = [
  "Billboards",
  "Temporary Boards",
  "Look Walkers",
  "Direction Boards",
  "Auto Branding",
  "Road Show Vans",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="px-6 md:px-8 py-24 bg-ink-900/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— GET IN TOUCH</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3 leading-tight">
            Let's Make Your Brand Visible
          </h2>
          <p className="text-gray-400 mt-4 max-w-md">
            Tell us about your campaign and we'll get back to you within 24 hours with a
            customized quote and site recommendations.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="text-gray-300">+91 98400 89245 </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-gray-300">satyajit@adszonn.com</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-gray-300">Chennai, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="mt-8 bg-ink-900 rounded-2xl px-6 py-4 text-sm text-gray-400">
            Serving across Tamil Nadu — Chennai, Coimbatore, Madurai, Trichy, Salem, and 10+ more
            cities.
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col gap-4 text-ink-950"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-ink-950">Name</label>
              <input
                type="text"
                required
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-ink-950">Email</label>
              <input
                type="email"
                required
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="you@company.com"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-ink-950">Phone</label>
              <input
                type="tel"
                required
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="+91 00000 00000"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-ink-950">Company</label>
              <input
                type="text"
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="Company name"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-ink-950">Service Interested In</label>
            <select className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500">
              <option>Select a service</option>
              {SERVICES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-ink-950">Message</label>
            <textarea
              rows={3}
              className="w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="Tell us about your campaign — locations, duration, budget..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-brand-500 text-white py-3 rounded-xl font-semibold shadow-md flex justify-center items-center gap-2 hover:bg-brand-600 transition-all"
          >
            Send Inquiry
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          {submitted && (
            <p className="text-center text-sm font-semibold text-green-600 bg-green-50 rounded-xl py-2.5 animate-scale-in">
              Thanks! We'll be in touch within 24 hours.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}