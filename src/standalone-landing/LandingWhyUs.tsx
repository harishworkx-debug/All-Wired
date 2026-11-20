import { ShieldCheck, Award, FileText, CheckCircle2, Phone, ArrowRight } from 'lucide-react';
import { LANDING_DATA } from './landingData';

export default function LandingWhyUs() {
  return (
    <section id="why-us" className="section-pad border-t border-navy-100 bg-white">
      <div className="container-x">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
            Trust & Quality
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
            Why Homeowners in {LANDING_DATA.location.city} Trust Our Electricians
          </h2>
          <p className="mt-4 text-base text-navy-600 sm:text-lg text-pretty">
            We hold ourselves to the highest standards of safety, honesty, and workmanship on every service call.
          </p>
        </div>

        {/* 4 Verifiable Pillars */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LANDING_DATA.whyChooseUs.map((pillar, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-navy-100 bg-gray-50/80 p-6 transition-all hover:border-electric-300 hover:bg-white hover:shadow-lg"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-navy-950 shadow-md">
                  {idx === 0 && <ShieldCheck className="h-6 w-6" aria-hidden="true" />}
                  {idx === 1 && <Award className="h-6 w-6" aria-hidden="true" />}
                  {idx === 2 && <FileText className="h-6 w-6" aria-hidden="true" />}
                  {idx === 3 && <CheckCircle2 className="h-6 w-6" aria-hidden="true" />}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-950">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-12 rounded-2xl bg-navy-950 p-8 text-white shadow-xl">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">
                40+
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-300">
                Years Experience
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">
                100%
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-300">
                Code Compliant
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">
                #123184
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-300">
                Utah State License
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">
                5.0 ★
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-300">
                Verified Reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
