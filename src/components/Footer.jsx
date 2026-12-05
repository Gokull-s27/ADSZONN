import { site, telHref, mailHref } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-ink-deep text-gray-400 py-12 px-6 md:px-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <span className="font-extrabold text-lg text-white">{site.name}</span>
          <p className="text-sm mt-3 max-w-xs">{site.description}</p>
        </div>

        <nav aria-label="Services">
          <h2 className="text-white font-bold text-sm tracking-wide mb-4">SERVICES</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {site.services.map((s) => (
              <li key={s.title}>
                <a href={`#${s.folder}`} className="hover:text-brand-400 transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-white font-bold text-sm tracking-wide mb-4">COMPANY</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li><a href="#portfolio" className="hover:text-brand-400 transition-colors">Portfolio</a></li>
            <li><a href="#process" className="hover:text-brand-400 transition-colors">Process</a></li>
            <li><a href="#customers" className="hover:text-brand-400 transition-colors">Customers</a></li>
            <li><a href="#faq" className="hover:text-brand-400 transition-colors">FAQ</a></li>
            <li><a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-white font-bold text-sm tracking-wide mb-4">CONTACT</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li><a href={telHref} className="hover:text-brand-400 transition-colors">{site.phone}</a></li>
            <li><a href={mailHref} className="hover:text-brand-400 transition-colors">{site.email}</a></li>
            <li>{site.cities.join(" · ")}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-900 text-xs text-gray-600 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
        <span>{site.city}, {site.region}, India</span>
      </div>
    </footer>
  );
}
