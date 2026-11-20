export interface LandingServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  icon: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface NearbyCityItem {
  city: string;
  state: string;
  zip: string;
  distance: string;
  highlight: string;
}

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export const LANDING_DATA = {
  niche: 'Electrician',
  location: {
    city: 'American Fork',
    state: 'UT',
    stateFull: 'Utah',
    zip: '84003',
    county: 'Utah County',
    fullAddress: '282 N 300 E, Unit 307, American Fork, UT 84003',
    street: '282 N 300 E, Unit 307',
    lat: 40.3804,
    lng: -111.7925,
  },
  contact: {
    phone: '(801) 800-2828',
    phoneHref: 'tel:+18018002828',
    licenseNumber: '123184-5502',
    licenseState: 'UT',
    experienceYears: '40+',
    experienceClaim: 'Over 40 years of local electrical craftsmanship',
    rating: '5.0',
    reviewCount: '12+',
    hours: [
      { days: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
      { days: 'Saturday', time: '9:00 AM – 2:00 PM' },
      { days: 'Sunday', time: 'Emergency Service Available' },
    ],
    emergencyAvailability: 'Same-Day & 24/7 Urgent Dispatch Available',
  },
  identity: {
    display: 'Electrician in American Fork',
    tagline: 'Licensed & Insured Local Electrical Contractor',
    heroH1: 'Licensed Electrician in American Fork, UT',
    heroSub:
      'Master-level electrical repairs, 200-amp panel upgrades, certified EV charger installations, and whole-home rewiring for homeowners and businesses in American Fork and northern Utah County.',
  },
  services: [
    {
      id: 'repairs-troubleshooting',
      title: 'Electrical Repairs & Troubleshooting',
      shortDesc:
        'Fast diagnostics and precision fixes for tripping breakers, flickering lights, faulty outlets, and sudden power losses.',
      icon: 'Wrench',
      features: [
        'Circuit breaker diagnostic & replacement',
        'Dead or warm outlet troubleshooting',
        'Arc-fault & GFCI code compliance fixes',
        'Burned or loose wire repairs',
      ],
      image:
        'https://images.pexels.com/photos/20500461/pexels-photo-20500461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Licensed electrician diagnosing residential circuit breaker',
    },
    {
      id: 'panel-upgrades',
      title: '200A Electrical Panel Upgrades',
      shortDesc:
        'Replace obsolete, dangerous, or overloaded electrical panels with modern 200-amp service to safely power modern high-draw appliances.',
      icon: 'Zap',
      features: [
        '100A to 200A/400A service heavy-ups',
        'Rocky Mountain Power coordination & meter release',
        'City electrical permitting & inspection sign-offs',
        'Whole-home surge protection included',
      ],
      image:
        'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Modern 200-amp electrical panel installation',
    },
    {
      id: 'ev-chargers',
      title: 'Certified Level 2 EV Charger Installation',
      shortDesc:
        'Dedicated 240-volt charging circuits and wall connectors installed for Tesla, Rivian, Ford Lightning, and all standard EV models.',
      icon: 'BatteryCharging',
      features: [
        'Hardwired & NEMA 14-50 receptacle setups',
        'Garage & outdoor weather-resistant conduit runs',
        'Panel load calculation & capacity verification',
        'Turnkey city permitting & inspection handling',
      ],
      image:
        'https://images.pexels.com/photos/9800030/pexels-photo-9800030.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Electric vehicle charging station installed in residential garage',
    },
    {
      id: 'home-wiring',
      title: 'Whole-Home Wiring & Remodels',
      shortDesc:
        'Complete rough-in and finish electrical wiring for basement finishing, kitchen remodels, home additions, and detached garages.',
      icon: 'Home',
      features: [
        'Basement subpanel & circuit distribution',
        'Kitchen appliance & dedicated circuit wiring',
        'Old cloth-wiring & aluminum wire remediation',
        'Code-certified smoke & CO detector networks',
      ],
      image:
        'https://images.pexels.com/photos/5691495/pexels-photo-5691495.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Rough-in electrical wiring during residential remodel',
    },
    {
      id: 'lighting-upgrades',
      title: 'Modern LED & Recessed Lighting',
      shortDesc:
        'Transform your living spaces with ultra-thin canless LED recessed downlighting, dimmers, chandeliers, and exterior security lighting.',
      icon: 'Lightbulb',
      features: [
        'Canless ultra-thin LED recessed downlights',
        'Multi-way smart dimmer & switch setups',
        'Exterior floodlights & landscape power',
        'Under-cabinet and ambient cove lighting',
      ],
      image:
        'https://images.pexels.com/photos/1123260/pexels-photo-1123260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Modern recessed LED lighting in residential living room',
    },
    {
      id: 'generators-backup',
      title: 'Backup Generators & Transfer Switches',
      shortDesc:
        'Keep your critical heat, refrigeration, and medical devices powered during Utah winter storms with whole-home generator solutions.',
      icon: 'ShieldCheck',
      features: [
        'Manual transfer switch & interlock installations',
        'Automatic standby generator connections',
        'Safe backfeed prevention meeting NEC code',
        'Outdoor weather-sealed power inlet boxes',
      ],
      image:
        'https://images.pexels.com/photos/33829074/pexels-photo-33829074.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      imageAlt: 'Home backup generator and transfer switch setup',
    },
  ] as LandingServiceItem[],
  serviceAreas: [
    { city: 'American Fork', state: 'UT', zip: '84003', distance: 'Primary Base', highlight: 'Home Base & Immediate Local Dispatch' },
    { city: 'Lehi', state: 'UT', zip: '84043', distance: '4 miles', highlight: 'Silicon Slopes & Traverse Mountain' },
    { city: 'Highland', state: 'UT', zip: '84003', distance: '3 miles', highlight: 'Custom Homes & 200A Heavy-Ups' },
    { city: 'Alpine', state: 'UT', zip: '84004', distance: '5 miles', highlight: 'Estate Electrical & Backup Power' },
    { city: 'Pleasant Grove', state: 'UT', zip: '84062', distance: '3 miles', highlight: 'Historic Homes & Modern Remodels' },
    { city: 'Cedar Hills', state: 'UT', zip: '84062', distance: '4 miles', highlight: 'Basement Wiring & EV Charging' },
    { city: 'Lindon', state: 'UT', zip: '84042', distance: '5 miles', highlight: 'Residential & Light Commercial' },
    { city: 'Saratoga Springs', state: 'UT', zip: '84045', distance: '8 miles', highlight: 'New Construction & Fast Charging' },
    { city: 'Orem', state: 'UT', zip: '84057', distance: '9 miles', highlight: 'Mid-Century Panel Replacements' },
    { city: 'Provo', state: 'UT', zip: '84604', distance: '13 miles', highlight: 'Utah Valley Electrical Service' },
    { city: 'Draper', state: 'UT', zip: '84020', distance: '12 miles', highlight: 'Point of the Mountain Border' },
  ] as NearbyCityItem[],
  whyChooseUs: [
    {
      title: 'Utah State Licensed & Insured',
      description:
        'Fully licensed with the Utah Division of Occupational and Professional Licensing (DOPL #123184-5502) and carrying comprehensive liability and workers’ compensation coverage.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Over 40 Years Local Experience',
      description:
        'Decades of master-level troubleshooting experience across Utah County homes. We accurately diagnose issues on the first visit without expensive guesswork.',
      icon: 'Award',
    },
    {
      title: 'Upfront Pricing & Free Estimates',
      description:
        'Clear, written quotes before any work begins. No hidden travel surcharges, no surprise fees, and honest recommendations tailored to your electrical load needs.',
      icon: 'FileText',
    },
    {
      title: 'Turnkey Permitting & Utility Coordination',
      description:
        'Zero homeowner headaches. We handle all city permits with American Fork or surrounding building departments and schedule meter disconnects with Rocky Mountain Power.',
      icon: 'CheckCircle2',
    },
  ],
  faqs: [
    {
      question: 'Do I need a city permit for an electrical panel upgrade or EV charger in American Fork?',
      answer:
        'Yes. Both American Fork City and neighboring Utah County municipalities require a standard electrical permit and city inspection for service heavy-ups and dedicated 240V circuits. As licensed electrical contractors, we pull the required permits, schedule the meter release with Rocky Mountain Power, and coordinate final city inspection sign-offs.',
    },
    {
      question: 'What are the most common signs that my electrical panel needs replacement?',
      answer:
        'Warning signs include circuit breakers that frequently trip, crackling or buzzing sounds from the breaker box, flickering lights when major appliances kick on, scorch marks or warm panel covers, and older panels with insufficient physical space for new circuits.',
    },
    {
      question: 'Can my existing electrical panel support a Level 2 EV charger?',
      answer:
        'It depends on your current panel capacity and total household demand. A Level 2 EV charger typically requires a dedicated 40A to 60A double-pole breaker. If your home has a 100A or 125A panel and runs central air and electric appliances, a 200A service upgrade may be recommended to avoid overloading.',
    },
    {
      question: 'How quickly can an electrician arrive in American Fork or Lehi?',
      answer:
        'Because our primary shop is based on 300 East in American Fork, local dispatch to American Fork, Lehi, Highland, and Pleasant Grove is rapid. For urgent safety emergencies like sparking panels, burning smells, or sudden power loss, we prioritize same-day arrival.',
    },
    {
      question: 'Do you provide free estimates for electrical projects?',
      answer:
        'Yes. We offer free on-site or phone estimates for panel upgrades, EV chargers, basement finishing, rewiring, and lighting installations. Call (801) 800-2828 to discuss your project.',
    },
  ] as LandingFaqItem[],
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48618.39708764835!2d-111.83407985!3d40.37691885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x874d8174f76269df%3A0x6b8bc79fbdf2d8a5!2sAmerican%20Fork%2C%20UT!5e0!3m2!1sen!2sus!4v1716000000000!5m2!1sen!2sus',
};
