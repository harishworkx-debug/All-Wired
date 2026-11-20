import { ShieldCheck, Award, Building2, CheckCircle2, Zap } from 'lucide-react';
import { LANDING_DATA } from './landingData';

export default function LandingAbout() {
  return (
    <section id="about" className="section-pad border-t border-navy-100 bg-white">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Image with Trust Card */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.pexels.com/photos/5691495/pexels-photo-5691495.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
                alt="Licensed electrician inspecting residential wiring in American Fork, UT"
                className="h-[420px] w-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Overlay Experience Card */}
            <div className="absolute -bottom-6 -right-4 max-w-xs rounded-2xl border border-navy-100 bg-navy-950 p-5 text-white shadow-2xl sm:bottom-6 sm:right-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-navy-950 font-extrabold text-xl">
                  40+
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Years of Utah Electrical Experience
                  </p>
                  <p className="mt-0.5 text-xs text-amber-300">
                    Utah DOPL Lic #{LANDING_DATA.contact.licenseNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Craftsmanship & Code Compliance */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
              Local Utah Electrical Craftsmanship
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
              Decades of Master Electrical Experience in {LANDING_DATA.location.city}, Utah
            </h2>

            <p className="mt-4 text-base leading-relaxed text-navy-700">
              Electrical safety is non-negotiable. Whether you are living in an established mid-century neighborhood in American Fork or finishing a new construction basement in nearby Lehi or Highland, our team brings over four decades of deep code and troubleshooting expertise to every call.
            </p>

            <p className="mt-3 text-base leading-relaxed text-navy-700">
              Homes in Utah County face distinct demands: heavy winter heating loads, central air requirements in hot summers, and increasing residential charging needs for electric vehicles. We ensure your breaker panel, grounding system, and branch circuits are correctly engineered to meet current National Electrical Code (NEC) standards.
            </p>

            {/* Turnkey Features Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-navy-100 bg-gray-50/70 p-4">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-electric-600" aria-hidden="true" />
                  <h4 className="font-display text-sm font-bold text-navy-950">
                    City Permit & Code Handling
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-navy-600">
                  We prepare documentation, pull city electrical permits with American Fork Building Inspection, and schedule all required inspections.
                </p>
              </div>

              <div className="rounded-xl border border-navy-100 bg-gray-50/70 p-4">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <h4 className="font-display text-sm font-bold text-navy-950">
                    Rocky Mountain Power Coordination
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-navy-600">
                  Panel replacements and service heavy-ups require utility meter unlocks. We coordinate disconnects and reconnects directly with Rocky Mountain Power.
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="mt-6 space-y-2">
              {[
                'Direct communication with licensed master electricians — no sales reps',
                'Comprehensive troubleshooting identifying root-cause circuit faults',
                'Zero hidden trip charges and transparent written estimates',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm font-medium text-navy-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
