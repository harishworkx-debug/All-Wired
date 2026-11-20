import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { LANDING_DATA, LandingFaqItem } from './landingData';

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-pad border-t border-navy-100 bg-gray-50">
      <div className="container-x">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
            Got Questions?
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
            Frequently Asked Electrical Questions
          </h2>
          <p className="mt-4 text-base text-navy-600 sm:text-lg text-pretty">
            Helpful answers from licensed electricians on local permits, panel sizing, EV charging, and costs in American Fork.
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {LANDING_DATA.faqs.map((faq: LandingFaqItem, idx: number) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-gray-50/80"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-bold text-navy-950 sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-electric-50 text-electric-600' : ''
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-navy-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-navy-700 sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Help Callout */}
        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-sm text-navy-600">
            Have a question specific to your home's breaker panel or remodel?
          </p>
          <a
            href={LANDING_DATA.contact.phoneHref}
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-electric-600 hover:text-electric-700 underline"
          >
            Call {LANDING_DATA.contact.phone} to speak with an electrician
          </a>
        </div>
      </div>
    </section>
  );
}
