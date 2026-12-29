import { services } from './services';
import { routes } from './routes';
import { pricing } from '../config';
/** Canonical list of indexable pages (used by sitemap.xml and llms.txt). */
export const staticPages = [
  { path: '/', title: 'Home', priority: 1.0 },
  { path: '/quote/', title: 'Get a quote', priority: 0.9 },
  { path: '/services/', title: 'Services', priority: 0.8 },
  ...services.map((s) => ({ path: `/services/${s.slug}/`, title: s.title, priority: 0.8 })),
  { path: '/locations/chicago-exotic-car-transport/', title: 'Chicago exotic car transport', priority: 0.9 },
  ...routes.map((r) => ({ path: `/routes/${r.slug}/`, title: `Chicago to ${r.destFull} enclosed car transport`, priority: 0.7 })),
  { path: '/how-it-works/', title: 'How it works', priority: 0.7 },
  { path: '/why-impeccable/', title: 'Why Impeccable (carrier vetting standard)', priority: 0.7 },
  { path: '/pricing/', title: pricing.showRanges ? 'Pricing (seasonal ranges)' : 'Pricing (firm, all-in quotes)', priority: 0.7 },
  { path: '/dealers/', title: 'Dealer & auction program', priority: 0.6 },
  { path: '/faq/', title: 'FAQ', priority: 0.6 },
  { path: '/about/', title: 'About', priority: 0.5 },
  { path: '/contact/', title: 'Contact', priority: 0.5 },
  { path: '/legal/broker-disclosure/', title: 'Broker disclosure', priority: 0.3 },
  { path: '/legal/privacy/', title: 'Privacy policy', priority: 0.2 },
  { path: '/legal/terms/', title: 'Terms of service', priority: 0.2 },
];
