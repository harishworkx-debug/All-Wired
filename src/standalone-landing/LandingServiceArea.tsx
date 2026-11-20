import { MapPin, CheckCircle2, Phone, ArrowRight } from 'lucide-react';
import { LANDING_DATA, NearbyCityItem } from './landingData';

export default function LandingServiceArea() {
  return (
    <section id="service-area" className="section-pad border-t border-navy-100 bg-gray-50">
      <div className="container-x">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
            Local Coverage
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
            Serving {LANDING_DATA.location.city} & Nearby Communities
          </h2>
          <p className="mt-4 text-base text-navy-600 sm:text-lg text-pretty">
            Based directly in American Fork, Utah (ZIP 84003), we provide rapid electrical service throughout Utah County and south Salt Lake County.
          </p>
        </div>

        {/* Primary Hub Spotlight */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-electric-200 bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-electric-100 px-3 py-1 text-xs font-bold text-electric-800">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Primary Operating Base
              </span>
              <h3 className="font-display text-2xl font-bold text-navy-950">
                {LANDING_DATA.location.city}, {LANDING_DATA.location.state} ({LANDING_DATA.location.zip})
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-navy-600">
                Centrally located at {LANDING_DATA.location.street} for immediate local dispatch. Emergency assistance and same-day scheduling prioritized for American Fork residents.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={LANDING_DATA.contact.phoneHref}
                className="btn-call text-sm"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {LANDING_DATA.contact.phone}</span>
              </a>
              <a
                href="#contact"
                className="btn-outline text-sm"
              >
                <span>Check Availability</span>
              </a>
            </div>
          </div>
        </div>

        {/* Surrounding Areas Grid */}
        <div className="mt-8">
          <h4 className="font-display text-lg font-bold text-navy-950">
            Surrounding Utah County Communities We Genuinely Serve:
          </h4>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {LANDING_DATA.serviceAreas.map((area: NearbyCityItem) => (
              <div
                key={area.city}
                className="rounded-xl border border-navy-100 bg-white p-4 shadow-sm transition-all hover:border-electric-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-bold text-navy-950">
                    {area.city}, {area.state}
                  </span>
                  <span className="rounded bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-navy-600">
                    {area.zip}
                  </span>
                </div>
                <p className="mt-1 text-xs text-electric-600 font-medium">
                  {area.distance}
                </p>
                <p className="mt-1 text-xs text-navy-500">
                  {area.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Google Map Embed (Without company name / CID) */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-lg">
          <div className="p-4 bg-navy-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span className="text-sm font-semibold">
                Service Radius Centered on American Fork, UT 84003
              </span>
            </div>
            <span className="text-xs text-gray-300 hidden sm:inline">
              Serving a 20-Mile Radius Across Utah Valley
            </span>
          </div>
          <div className="aspect-[16/9] w-full max-h-[380px]">
            <iframe
              src={LANDING_DATA.mapEmbedUrl}
              title={`Map of electrical service area centered on ${LANDING_DATA.location.city}, ${LANDING_DATA.location.state}`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
