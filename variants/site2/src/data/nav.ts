export const services = [
  { slug: 'enclosed-car-transport', label: 'Enclosed Car Transport' },
  { slug: 'single-car-enclosed', label: 'Single-Car Enclosed' },
  { slug: 'exotic-car-shipping', label: 'Exotic Car Shipping' },
  { slug: 'classic-collector-car-shipping', label: 'Classic & Collector Cars' },
  { slug: 'dealer-auction-transport', label: 'Dealer & Auction Transport' },
  { slug: 'event-concours-track-transport', label: 'Events, Concours & Track' },
  { slug: 'expedited-enclosed', label: 'Expedited Enclosed' },
];
export const mainNav = [
  { href: '/services/', label: 'Services', children: services.map((s) => ({ href: `/services/${s.slug}/`, label: s.label })) },
  { href: '/how-it-works/', label: 'How It Works' },
  { href: '/why-impeccable/', label: 'Why Impeccable' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/dealers/', label: 'Dealers' },
  { href: '/faq/', label: 'FAQ' },
];
