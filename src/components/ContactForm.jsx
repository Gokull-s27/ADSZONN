"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/app/actions";
import { site } from "@/content/site";

const inputClass =
  "w-full mt-1.5 px-4 py-3 rounded-xl bg-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-600";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, { ok: false });

  const errors = state.errors ?? {};
  const values = state.values ?? {};

  // Small helper: props shared by every field
  const field = (name) => ({
    id: name,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorText = (name) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1 text-xs text-red-600">{errors[name]}</p>
    ) : null;

  return (
    <section id="contact" className="px-6 md:px-8 py-24 bg-ink-900/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left side: contact details */}
        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[#D35A27]">— GET IN TOUCH</span>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-3 leading-tight">
            Let&apos;s Make Your Brand Visible
          </h2>
          <p className="text-gray-400 mt-4 max-w-md">
            Tell us about your campaign and we&apos;ll get back to you within 24 hours with a
            customized quote and site recommendations.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg aria-hidden="true" className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-gray-300 hover:text-white">
                {site.phone}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg aria-hidden="true" className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <a href={`mailto:${site.email}`} className="text-gray-300 hover:text-white">
                {site.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <svg aria-hidden="true" className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-gray-300">
                {site.city}, {site.region}, India
              </span>
            </div>
          </div>

          <div className="mt-8 bg-ink-900 rounded-2xl px-6 py-4 text-sm text-gray-400">
            Serving across Tamil Nadu — Chennai, Coimbatore, Madurai, Trichy, Salem, and 10+ more cities.
          </div>
        </div>

        {/* Right side: the form, or a thank-you message once sent */}
        {state.ok ? (
          <div role="status" className="bg-white rounded-3xl p-8 shadow-2xl text-ink-950 flex flex-col justify-center">
            <h3 className="font-display font-black text-2xl">Thanks, we&apos;ve got your enquiry.</h3>
            <p className="text-gray-600 mt-3">We&apos;ll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form
            action={formAction}
            noValidate
            // key makes React rebuild the form with the returned values after an error
            key={JSON.stringify(values)}
            className="relative bg-white rounded-3xl p-8 shadow-2xl flex flex-col gap-4 text-ink-950"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="text-xs font-bold">Name</label>
                <input {...field("name")} type="text" autoComplete="name" maxLength={80}
                  className={inputClass} placeholder="Your name" />
                {errorText("name")}
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-bold">Email</label>
                <input {...field("email")} type="email" autoComplete="email" maxLength={254}
                  className={inputClass} placeholder="you@company.com" />
                {errorText("email")}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="text-xs font-bold">Phone</label>
                <input {...field("phone")} type="tel" autoComplete="tel" maxLength={20}
                  className={inputClass} placeholder="+91 00000 00000" />
                {errorText("phone")}
              </div>
              <div>
                <label htmlFor="company" className="text-xs font-bold">
                  Company <span className="font-normal text-gray-500">(optional)</span>
                </label>
                <input {...field("company")} type="text" autoComplete="organization" maxLength={100}
                  className={inputClass} placeholder="Company name" />
                {errorText("company")}
              </div>
            </div>

            <div>
              <label htmlFor="service" className="text-xs font-bold">Service Interested In</label>
              <select {...field("service")} className={`${inputClass} text-gray-700`}>
                <option value="">Not sure yet</option>
                {site.services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errorText("service")}
            </div>

            <div>
              <label htmlFor="message" className="text-xs font-bold">
                Message <span className="font-normal text-gray-500">(optional)</span>
              </label>
              <textarea {...field("message")} rows={3} maxLength={2000} className={inputClass}
                placeholder="Tell us about your campaign — locations, duration, budget..." />
              {errorText("message")}
            </div>

            {/* Honeypot: hidden from people and screen readers. Bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label htmlFor="hp_extra">Leave this empty</label>
              <input id="hp_extra" name="hp_extra" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {state.message && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-xl p-3">{state.message}</p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-brand-500 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-brand-600 transition-all disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send Inquiry"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}