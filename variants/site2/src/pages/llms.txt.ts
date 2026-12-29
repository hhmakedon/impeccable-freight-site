import { sitePath } from '../urls';
import type { APIRoute } from 'astro';
import { staticPages } from '../data/pages';
import { site, contact, credentials, pricing } from '../config';
export const GET: APIRoute = ({ site: base }) => {
  const u = (p: string) => new URL(sitePath(p), base).href;
  const body = `# ${site.name}

> ${site.description}

${site.name} is based near Lombard, Illinois (Chicagoland) and focuses on enclosed transport for exotic, luxury and collector cars across the contiguous United States.

## Key facts
- Service: enclosed car transport only (shared enclosed or single-car enclosed), door to door
- Carrier vetting: cargo insurance verified and matched to declared value; active FMCSA authority checked at onboarding and at dispatch; enclosed hard-sided equipment; liftgate for low-clearance cars; safety record review
- Before pickup the customer receives the carrier's company name, USDOT number and certificate of insurance
- One point of contact from quote to delivery; photo inspection at pickup and delivery
- Pricing: ${pricing.note} Peak season is snowbird season (Oct–Jan southbound, spring northbound).
- Phone: ${contact.phone} or ${contact.secondaryPhone}
- Broker MC: ${credentials.brokerMC} · USDOT: ${credentials.brokerUSDOT} · Broker authority: ${credentials.brokerAuthorityStatus}
- Service area: ${contact.serviceAreaNote}

## Pages
${staticPages.map((p) => `- [${p.title}](${u(p.path)})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
