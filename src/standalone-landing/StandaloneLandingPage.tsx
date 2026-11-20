import { useState, useEffect } from 'react';
import LandingHeader from './LandingHeader';
import LandingHero from './LandingHero';
import LandingServices from './LandingServices';
import LandingAbout from './LandingAbout';
import LandingServiceArea from './LandingServiceArea';
import LandingWhyUs from './LandingWhyUs';
import LandingFaq from './LandingFaq';
import LandingContact from './LandingContact';
import LandingFooter from './LandingFooter';
import { LANDING_DATA } from './landingData';

interface StandaloneLandingPageProps {
  isRoot?: boolean;
}

export default function StandaloneLandingPage({ isRoot = false }: StandaloneLandingPageProps) {
  const [selectedService, setSelectedService] = useState<string>('');

  const pageTitle = `${LANDING_DATA.identity.display}, ${LANDING_DATA.location.state} | Professional ${LANDING_DATA.niche} Services & Repairs`;
  const pageDescription = `Looking for a licensed electrician in ${LANDING_DATA.location.city}, UT? Master-level panel upgrades, EV chargers, wiring & emergency repairs. Call ${LANDING_DATA.contact.phone} for prompt local service.`;
  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${isRoot ? '/' : '/home-page'}`
      : `${isRoot ? '/' : '/home-page'}`;

  useEffect(() => {
    // 1. Dynamic Title
    document.title = pageTitle;

    // 2. Helper to upsert meta tags
    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', pageDescription);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', pageDescription);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', pageDescription);

    // 3. Upsert Canonical Link
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    // 4. Inject Dynamic JSON-LD Schema (Zero Company Name - strictly Niche + Location)
    const schemaId = 'standalone-landing-schema';
    let schemaEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (schemaEl) schemaEl.remove();

    schemaEl = document.createElement('script');
    schemaEl.id = schemaId;
    schemaEl.type = 'application/ld+json';
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Electrician',
      name: `${LANDING_DATA.identity.display}`,
      description: pageDescription,
      telephone: '+1-801-800-2828',
      url: canonicalUrl,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: LANDING_DATA.location.street,
        addressLocality: LANDING_DATA.location.city,
        addressRegion: LANDING_DATA.location.state,
        postalCode: LANDING_DATA.location.zip,
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: LANDING_DATA.location.lat,
        longitude: LANDING_DATA.location.lng,
      },
      areaServed: [
        { '@type': 'City', name: 'American Fork' },
        { '@type': 'City', name: 'Lehi' },
        { '@type': 'City', name: 'Highland' },
        { '@type': 'City', name: 'Alpine' },
        { '@type': 'City', name: 'Pleasant Grove' },
        { '@type': 'City', name: 'Lindon' },
        { '@type': 'City', name: 'Cedar Hills' },
        { '@type': 'City', name: 'Saratoga Springs' },
        { '@type': 'AdministrativeArea', name: 'Utah County' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          opens: '09:00',
          closes: '14:00',
        },
      ],
    });
    document.head.appendChild(schemaEl);

    // Cleanup on unmount
    return () => {
      const el = document.getElementById(schemaId);
      if (el) el.remove();
    };
  }, [pageTitle, pageDescription, canonicalUrl]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-navy-950 font-sans antialiased selection:bg-amber-400/30 selection:text-navy-950">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingServices onSelectService={(service) => setSelectedService(service)} />
        <LandingAbout />
        <LandingServiceArea />
        <LandingWhyUs />
        <LandingFaq />
        <LandingContact selectedService={selectedService} />
      </main>
      <LandingFooter />
    </div>
  );
}
