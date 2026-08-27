const CITIES = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Vellore"];
const SERVICE_LINKS = [
  "Billboards",
  "Temporary Boards",
  "Look Walkers",
  "Direction Boards",
  "Auto Branding",
  "Road Show Vans",
];

export default function Footer() {
  return (
    <footer className="bg-ink-deep text-gray-400 py-12 px-6 md:px-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <span className="font-extrabold text-lg text-white">Adszonn</span>
          <p className="text-sm mt-3 max-w-xs">
            Premium outdoor advertising across Tamil Nadu. We make your brand unmissable — on
            highways, streets, and everywhere your customers are.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm tracking-wide mb-4">SERVICES</h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            {SERVICE_LINKS.map((s) => (
              <li key={s}>
                <a href="#services" className="hover:text-brand-400 transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm tracking-wide mb-4">COMPANY</h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
            <li><a href="#portfolio" className="hover:text-brand-400 transition-colors">Portfolio</a></li>
            <li><a href="#process" className="hover:text-brand-400 transition-colors">Process</a></li>
            <li><a href="#customers" className="hover:text-brand-400 transition-colors">Customers</a></li>
            <li><a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm tracking-wide mb-4">CITIES</h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            {CITIES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-900 text-xs text-gray-600 flex flex-col sm:flex-row justify-between gap-2">
        <span>© 2026 Adszonn Advertising. All rights reserved.</span>
        <span>Chennai, Tamil Nadu, India</span>
      </div>
    </footer>
  );
}