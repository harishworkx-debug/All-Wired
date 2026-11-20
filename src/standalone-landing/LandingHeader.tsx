import { useState } from 'react';
import { Zap, Phone, Menu, X, ShieldCheck } from 'lucide-react';
import { LANDING_DATA } from './landingData';

export default function LandingHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Service Area', href: '#service-area' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container-x">
        <div className="flex h-20 items-center justify-between">
          {/* Text-based Identity: Service Niche + Location (No company name) */}
          <a
            href="#hero"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
            aria-label={LANDING_DATA.identity.display}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-navy-950 shadow-md">
              <Zap className="h-6 w-6 text-navy-950" aria-hidden="true" />
            </span>
            <div>
              <span className="block font-display text-lg font-extrabold tracking-tight text-navy-950 sm:text-xl">
                {LANDING_DATA.identity.display}
              </span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-electric-600">
                {LANDING_DATA.location.city}, {LANDING_DATA.location.state} · Lic #{LANDING_DATA.contact.licenseNumber}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-navy-700 transition-colors hover:text-electric-600"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Phone CTA */}
          <div className="hidden items-center gap-4 sm:flex">
            <div className="hidden text-right xl:block">
              <span className="block text-xs font-semibold text-emerald-600 flex items-center justify-end gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Available Now
              </span>
              <span className="block text-xs text-navy-500">Same-Day Dispatch</span>
            </div>
            <a
              href={LANDING_DATA.contact.phoneHref}
              className="btn-call text-sm"
              aria-label={`Call ${LANDING_DATA.contact.phone}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{LANDING_DATA.contact.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={LANDING_DATA.contact.phoneHref}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-navy-950 shadow-sm"
              aria-label={`Call ${LANDING_DATA.contact.phone}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy-200 text-navy-900 transition-colors hover:bg-navy-50"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-navy-100 bg-white py-4 shadow-xl lg:hidden">
            <div className="flex flex-col space-y-3 px-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-semibold text-navy-800 transition-colors hover:bg-navy-50 hover:text-electric-600"
                >
                  {link.name}
                </a>
              ))}
              <div className="border-t border-navy-100 pt-3">
                <a
                  href={LANDING_DATA.contact.phoneHref}
                  className="btn-call w-full"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {LANDING_DATA.contact.phone}</span>
                </a>
                <p className="mt-2 text-center text-xs text-navy-500">
                  Utah DOPL License #{LANDING_DATA.contact.licenseNumber} · Free Estimates
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
