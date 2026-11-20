import { Wrench, Zap, BatteryCharging, Home, Lightbulb, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { LANDING_DATA, LandingServiceItem } from './landingData';

const ICONS: Record<string, typeof Wrench> = {
  Wrench,
  Zap,
  BatteryCharging,
  Home,
  Lightbulb,
  ShieldCheck,
};

interface LandingServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function LandingServices({ onSelectService }: LandingServicesProps) {
  return (
    <section id="services" className="section-pad bg-gray-50">
      <div className="container-x">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
            Professional Electrical Solutions
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
            Complete Electrical Services in {LANDING_DATA.location.city}, UT
          </h2>
          <p className="mt-4 text-base text-navy-600 sm:text-lg text-pretty">
            From minor breaker fixes to full 200A service heavy-ups and Level 2 EV charging, our master-level electricians deliver code-compliant craftsmanship with upfront pricing.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_DATA.services.map((service: LandingServiceItem) => {
            const Icon = ICONS[service.icon] ?? Wrench;
            return (
              <div
                key={service.id}
                className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-electric-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Service Card Image */}
                <div className="relative h-48 overflow-hidden bg-navy-900">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/30 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-navy-950 shadow-md">
                    <Icon className="h-5 w-5 text-navy-950" aria-hidden="true" />
                  </span>
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-sm">
                    {LANDING_DATA.location.city}, UT
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-navy-950 transition-colors group-hover:text-electric-600">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    {service.shortDesc}
                  </p>

                  {/* Feature Checkpoints */}
                  <ul className="mt-4 space-y-2 border-t border-navy-100 pt-4 flex-1">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-navy-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-600" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Direct Action Link */}
                  <div className="mt-6 border-t border-navy-100 pt-4">
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.title)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition-all group-hover:border-electric-600 group-hover:bg-electric-50 group-hover:text-electric-700"
                    >
                      <span>Inquire About {service.title.split('&')[0]}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 rounded-2xl bg-navy-950 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <span className="inline-block rounded-md bg-amber-400/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                Custom Electrical Projects
              </span>
              <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                Need Hot Tub Wiring, Subpanels, or Light Commercial Power?
              </h3>
              <p className="mt-1 text-sm text-gray-300">
                We handle non-standard loads, trenching conduit, and commercial electrical tenant improvements.
              </p>
            </div>
            <a
              href={LANDING_DATA.contact.phoneHref}
              className="btn-call shrink-0 text-sm"
            >
              <span>Call {LANDING_DATA.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
