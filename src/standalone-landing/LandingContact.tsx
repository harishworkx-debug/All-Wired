import { useState } from 'react';
import { Phone, MapPin, Clock, ShieldCheck, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { LANDING_DATA } from './landingData';

interface LandingContactProps {
  selectedService?: string;
}

export default function LandingContact({ selectedService }: LandingContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: selectedService || 'Electrical Repair & Troubleshooting',
    address: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Keep service updated if passed from parent
  if (selectedService && formData.service !== selectedService && status === 'idle') {
    setFormData((prev) => ({ ...prev, service: selectedService }));
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate reliable submission
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <section id="contact" className="section-pad border-t border-navy-100 bg-white">
      <div className="container-x">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
            Contact & Estimates
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl text-balance">
            Speak With an Electrician in {LANDING_DATA.location.city}
          </h2>
          <p className="mt-4 text-base text-navy-600 sm:text-lg text-pretty">
            Call directly for immediate emergency dispatch or submit our online form for a fast, free estimate on your electrical project.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Call & Physical Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Phone Card */}
            <div className="rounded-2xl bg-navy-950 p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-navy-950 shadow-md">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Direct Phone Line
                  </p>
                  <p className="font-display text-2xl font-extrabold sm:text-3xl">
                    {LANDING_DATA.contact.phone}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                Call anytime during operating hours for immediate assistance, questions about city code, or urgent same-day diagnostics.
              </p>

              <div className="mt-6">
                <a
                  href={LANDING_DATA.contact.phoneHref}
                  className="btn-call w-full text-center"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {LANDING_DATA.contact.phone} Now</span>
                </a>
              </div>
            </div>

            {/* Operating Address Card */}
            <div className="rounded-2xl border border-navy-100 bg-gray-50 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-electric-600" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-sm font-bold text-navy-950">
                    Physical Operating Base
                  </h4>
                  <p className="mt-1 text-sm text-navy-700">
                    {LANDING_DATA.location.fullAddress}
                  </p>
                  <p className="mt-1 text-xs text-navy-500">
                    Centrally dispatched across American Fork, Lehi, Highland, and Utah County.
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="rounded-2xl border border-navy-100 bg-gray-50 p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-electric-600" aria-hidden="true" />
                <div className="w-full">
                  <h4 className="font-display text-sm font-bold text-navy-950">
                    Business & Emergency Hours
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-xs text-navy-700">
                    {LANDING_DATA.contact.hours.map((h, i) => (
                      <li key={i} className="flex justify-between border-b border-navy-100/60 pb-1">
                        <span className="font-medium">{h.days}:</span>
                        <span className="font-semibold text-navy-900">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[11px] font-semibold text-amber-700 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {LANDING_DATA.contact.emergencyAvailability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Estimate Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-xl sm:p-8">
              <h3 className="font-display text-xl font-bold text-navy-950 sm:text-2xl">
                Request a Free Estimate or Service Visit
              </h3>
              <p className="mt-1 text-xs text-navy-600 sm:text-sm">
                Fill out the details below and an experienced electrician will contact you promptly.
              </p>

              {status === 'success' ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-center border border-emerald-200">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-emerald-950">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="mt-2 text-sm text-emerald-800">
                    Thank you. A licensed electrician will review your details and contact you at {formData.phone || 'your phone number'} shortly.
                  </p>
                  <p className="mt-4 text-xs text-emerald-700">
                    Need immediate assistance right now? Please call directly at{' '}
                    <a href={LANDING_DATA.contact.phoneHref} className="font-bold underline">
                      {LANDING_DATA.contact.phone}
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(801) 000-0000"
                        className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                        Service Needed *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                      >
                        {LANDING_DATA.services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="General Inspection or Other">General Inspection or Other Electrical Need</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                      Service Address or City (e.g. American Fork, Lehi, Highland)
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Main St, American Fork, UT"
                      className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-navy-700">
                      Project Description or Issue Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe what you are experiencing or what you would like to have installed..."
                      className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 shadow-sm focus:border-electric-600 focus:outline-none focus:ring-1 focus:ring-electric-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-call w-full text-base font-bold"
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-navy-900 border-t-transparent animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Submit Request for Free Estimate
                      </span>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-navy-500">
                    Your information is confidential and used solely to schedule your service. No spam.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
