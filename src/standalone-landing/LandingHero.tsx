import { Phone, ArrowRight, ShieldCheck, Award, Clock, Star, MapPin } from 'lucide-react';
import { LANDING_DATA } from './landingData';

export default function LandingHero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-navy-950 text-white">
      {/* Background with Dark Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2898199/pexels-photo-2898199.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
          alt="Professional electrician on site in American Fork, Utah"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/90 to-navy-900/75" />
      </div>

      <div className="container-x relative py-16 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Hero Left Column */}
          <div className="lg:col-span-8">
            {/* Location & License Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {LANDING_DATA.location.city}, {LANDING_DATA.location.state} & Utah County
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gray-200 ring-1 ring-white/15">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Utah DOPL Lic #{LANDING_DATA.contact.licenseNumber}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gray-200 ring-1 ring-white/15">
                <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                40+ Years Experience
              </span>
            </div>

            {/* Main H1 - Strictly Niche + Location */}
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
              {LANDING_DATA.identity.heroH1}
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl text-pretty">
              {LANDING_DATA.identity.heroSub}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={LANDING_DATA.contact.phoneHref}
                className="btn-call text-base"
                aria-label={`Call ${LANDING_DATA.contact.phone}`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Call {LANDING_DATA.contact.phone}</span>
              </a>
              <a
                href="#contact"
                className="btn-secondary text-base"
              >
                <span>Request Free Estimate</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            {/* Value Checkpoints */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Same-Day Service</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Code-Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>5.0 Star Rating</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Award className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Upfront Pricing</span>
              </div>
            </div>
          </div>

          {/* Hero Right Quick Call Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-navy-900/90 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-navy-950 font-bold">
                  24/7
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Emergency Electrical Help
                  </h3>
                  <p className="text-xs text-gray-400">American Fork & Nearby</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-gray-300">
                Experiencing buzzing panels, power failure, or burning smells? Speak directly with an experienced local electrician right now.
              </p>
              <div className="mt-5 space-y-2.5">
                <a
                  href={LANDING_DATA.contact.phoneHref}
                  className="block w-full rounded-xl bg-amber-400 py-3 text-center text-sm font-bold text-navy-950 shadow-md transition-all hover:bg-amber-500"
                >
                  {LANDING_DATA.contact.phone}
                </a>
                <a
                  href="#contact"
                  className="block w-full rounded-xl border border-white/20 py-2.5 text-center text-xs font-semibold text-white transition-all hover:bg-white/10"
                >
                  Send Online Inquiry →
                </a>
              </div>
              <div className="mt-4 border-t border-white/10 pt-3 text-[11px] text-gray-400 flex justify-between">
                <span>Dispatch: American Fork, UT</span>
                <span>Response: Immediate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
