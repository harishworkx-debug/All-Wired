import { Zap, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LANDING_DATA } from './landingData';

export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-900 bg-navy-950 text-white">
      <div className="container-x py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Identity Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-navy-950">
                <Zap className="h-5 w-5 text-navy-950" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                {LANDING_DATA.identity.display}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              Professional residential and commercial electrical services in {LANDING_DATA.location.city}, Utah and surrounding Utah County communities.
            </p>
            <p className="text-xs text-amber-300 font-semibold">
              Utah DOPL License #{LANDING_DATA.contact.licenseNumber}
            </p>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
              Direct Contact
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <a href={LANDING_DATA.contact.phoneHref} className="hover:text-amber-300 font-semibold">
                  {LANDING_DATA.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{LANDING_DATA.location.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Licensed & Insured Master Electrician</span>
              </li>
            </ul>
          </div>

          {/* Quick Anchor Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
              Quick Navigation
            </h4>
            <ul className="mt-3 space-y-1.5 text-xs text-gray-300">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Electrical Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Local Experience
                </a>
              </li>
              <li>
                <a href="#service-area" className="hover:text-white transition-colors">
                  Service Area Radius
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Request Free Estimate
                </a>
              </li>
            </ul>
          </div>

          {/* Service Area Cities */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
              Cities Served
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              American Fork, Lehi, Highland, Alpine, Pleasant Grove, Cedar Hills, Lindon, Saratoga Springs, Orem, and Provo.
            </p>
            <div className="mt-4 pt-3 border-t border-navy-800">
              <span className="block text-[11px] text-gray-500">
                Turnkey permits with American Fork City & meter coordination with Rocky Mountain Power.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Safe Links to Existing Privacy Policy & Terms */}
        <div className="mt-10 border-t border-navy-900 pt-6 flex flex-col items-center justify-between gap-4 text-xs text-gray-400 sm:flex-row">
          <p>
            © {currentYear} {LANDING_DATA.identity.display}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
