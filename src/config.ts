import { brokerRegistration, phoneNumbers } from './company-details';

/**
 * ===================================================================
 *  IMPECCABLE FREIGHT: SINGLE SOURCE OF TRUTH FOR ALL PLACEHOLDERS
 * ===================================================================
 *  Every value wrapped in [BRACKETS] is a PLACEHOLDER and is rendered
 *  on the site with a visible dashed-gold "placeholder" style so it
 *  cannot be mistaken for real information.
 *
 *  To go live: replace each value with verified, real information.
 *  Once a value no longer starts with "[", it renders as normal text.
 *
 *  RULES: never enter an MC/USDOT number until it shows as ACTIVE on
 *  FMCSA SAFER. Never enter insurance amounts that are not on a
 *  current certificate. Never enter reviews or testimonials that are
 *  not real and permissioned.
 * ===================================================================
 */


/**
 * VISIBILITY FLAGS (cleanup of Dec 29, 2026).
 * false = hidden. To restore an item, fill in its real value in this file and set its flag to true.
 */
export const show = {
  /** Photo placeholder blocks (ImgPh) and the home hero photo label. */
  photos: false,
  /** Home "Gallery / Recent moves" section (three photo placeholders). */
  gallery: false,
  /** Testimonial cards on Home and Why Impeccable. */
  testimonials: false,
  /** Reviews summary line on Home and Why Impeccable. */
  reviews: false,
  /** Founder note paragraphs on About and Why Impeccable (Christopher's name stays). */
  founderNote: false,
  /** "Team experience" line on About. */
  teamExperience: false,
  /** BMC-84 bond amount (credential strip, footer, Why Impeccable, broker disclosure). */
  bond: false,
  /** Contingent cargo coverage (Why Impeccable, broker disclosure). */
  contingentCargo: false,
  /** Minimum partner cargo limit line on Why Impeccable. */
  minPartnerCargoLimit: false,
  /** Quote validity period (How it works, Pricing, Terms). */
  quoteValidity: false,
  /** "Ranges last updated" date under price tables (only relevant when pricing.showRanges is true). */
  rangesAsOf: false,
  /** Dealer "Invoicing" card on the Dealers page and the dealer-terms clause on the dealer service page. */
  dealerTerms: false,
  /** Claims process details line on How it works. */
  claimsProcess: false,
  /** Detailed setup notes on the contact and dealer forms. */
  formPreviewNotices: false,
  /** "DRAFT TEMPLATE ... legal review" notice on the legal pages. */
  legalDraftNotice: false,
  /** "Effective: [EFFECTIVE DATE]" line on the legal pages. */
  legalEffectiveDate: false,
  /** Bracketed legal clauses (analytics, service providers, SMS language, retention, state privacy,
   *  guaranteed terms, claims deadlines, liability, counsel note, TCPA consent). */
  legalPlaceholders: false,
};

export const site = {
  name: 'Impeccable Freight',
  legalName: 'Impeccable Freight LLC',
  /** Used for canonical URLs, sitemap, OG tags. Must be absolute. */
  url: 'https://impeccablefreight.com',
  domainLabel: 'impeccablefreight.com',
  tagline: 'Arrives exactly as it left.',
  description:
    'Enclosed, door-to-door transport for exotic, luxury and collector cars, with a focus on vetted enclosed carriers.',
  launchNote: '',
};

export const contact = {
  ...phoneNumbers,
  email: 'quotes@impeccablefreight.com',
  hours: 'Daily 8 AM–8 PM CT',
  /** No public street address by design: schema uses service area only. */
  serviceAreaNote: 'Based in Chicago, Illinois. Serving Chicagoland and the contiguous U.S.',
  googleBusinessProfileUrl: '',
};

export const credentials = {
  ...brokerRegistration,
  bond: '[BMC-84 BOND AMOUNT PENDING]',
  contingentCargo: '[CONTINGENT CARGO COVERAGE, ONLY IF PURCHASED]',
  minPartnerCargoLimit: '[MINIMUM PARTNER CARGO LIMIT]',
};

export const terms = {
  quoteResponseTime: 'within 24 hours',
  depositPolicy: 'Deposit due upon quote agreement; remainder due at pickup.',
  quoteValidity: '[QUOTE VALIDITY PERIOD]',
  cancellationPolicy: 'Deposit is non-refundable once the quote is accepted; however, you may reschedule to a different shipping date.',
  paymentMethods: 'Zelle, wire transfer, and ACH / bank transfer',
};

/**
 * PRICING: season-aware, data-driven.
 * - Ranges are shown first; the firm all-in quote follows the form.
 * - Every number is a PLACEHOLDER ([$X–$Y]). Fill only from real bookings.
 * - Rename/add seasons in `seasons`; every table updates automatically.
 * - Set `showRanges: false` to hide all numbers site-wide; tables then show
 *   the `fallback` message instead.
 */
export const pricing = {
  showRanges: false,
  note: 'Rates vary by season, route and vehicle. Your firm, all-in quote follows the form.',
  fallback: 'Rates vary by season. Request a firm quote.',
  rangesAsOf: '[RANGES LAST UPDATED: DATE]',
  seasons: [
    { key: 'offpeak', label: 'Off-peak', when: 'Outside snowbird season' },
    { key: 'peak', label: 'Peak', when: 'Snowbird season: Oct–Jan southbound, spring northbound' },
  ],
  trailerTypes: [
    { key: 'shared', label: 'Shared enclosed' },
    { key: 'single', label: 'Single-car enclosed' },
  ],
  /** Per-route ranges: routeRates[routeSlug][trailerKey][seasonKey] */
  routeRates: {
    'chicago-to-miami-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
    'chicago-to-naples-fl-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
    'chicago-to-scottsdale-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
    'chicago-to-los-angeles-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
    'chicago-to-new-york-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
    'chicago-to-dallas-enclosed-car-transport': { shared: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' }, single: { offpeak: '[$X–$Y]', peak: '[$X–$Y]' } },
  } as Record<string, Record<string, Record<string, string>>>,
  /** Optional add-ons (also hidden when showRanges is false). */
  addOns: [
    { name: 'Hydraulic liftgate (low clearance)', price: '[$X–$Y]' },
    { name: 'Expedited pickup', price: '[$X–$Y]' },
    { name: 'Non-running vehicle (winch)', price: '[$X–$Y]' },
    { name: 'Oversize vehicle', price: '[$X–$Y]' },
  ],
  factors: [
    { title: 'Season', text: 'Demand peaks in snowbird season (Oct–Jan southbound, spring northbound). Off-peak dates usually cost less.' },
    { title: 'Route & distance', text: 'Longer lanes cost more overall; busy lanes can cost less per mile than remote ones.' },
    { title: 'Single-car vs. shared enclosed', text: 'A dedicated trailer costs more than a shared one because your car pays for the whole trip.' },
    { title: 'Vehicle size & clearance', text: 'Oversize vehicles and low-clearance cars that need a liftgate narrow the pool of suitable carriers.' },
    { title: 'Timing & flexibility', text: 'Flexible pickup windows cost less than exact or expedited dates.' },
  ],
};

export const proof = {
  teamExperience: '[TEAM EXPERIENCE: e.g. years in enclosed exotic transport, only if verifiable]',
  testimonials: [
    { quote: '[TESTIMONIAL PLACEHOLDER: real, permissioned customer quote]', name: '[CUSTOMER NAME]', role: '[CITY / DEALER]' },
    { quote: '[TESTIMONIAL PLACEHOLDER: real, permissioned dealer quote]', name: '[DEALER CONTACT]', role: '[DEALERSHIP]' },
    { quote: '[TESTIMONIAL PLACEHOLDER: real, permissioned customer quote]', name: '[CUSTOMER NAME]', role: '[VEHICLE]' },
  ],
  reviewsSummary: '[REVIEWS: add only after real Google reviews exist]',
};

export const founder = {
  name: 'Christopher Merentie',
  title: 'Founder',
  note: '[FOUNDER NOTE: 2-3 sentences in Christopher\'s own words]',
};

export const social = {
  instagram: '',
  facebook: '',
  linkedin: '',
};

/** Operational copy that is still undecided. */
export const ops = {
  transitWindow: '3–7 business days (varies by route)',
  dealerTerms: '[DEALER TERMS PLACEHOLDER]',
  dealerInvoicing: '[DEALER INVOICING / NET TERMS PLACEHOLDER]',
  claimsProcess: '[CLAIMS PROCESS DETAILS: confirm with counsel/insurer]',
  saferLinkMissing: '[FMCSA SAFER LINK, add once authority is active]',
  previewDealerNotice: '[PREVIEW: saved in this browser only; lead destination TODO]',
  previewContactNotice: '[PREVIEW: saved in this browser only; message destination TODO]',
};

/** Legal pages and consent text: all require review by counsel before launch. */
export const legal = {
  effectiveDate: '[EFFECTIVE DATE]',
  reviewFlag: '[LEGAL REVIEW REQUIRED]',
  tcpaConsent: '[TCPA CONSENT LANGUAGE: legal review]',
  brokerDisclosureCounselNote: '[COUNSEL: confirm required broker disclosures (49 CFR Part 371) and state-specific language]',
  analyticsTool: '[ANALYTICS TOOL]',
  serviceProviders: '[LIST OF SERVICE PROVIDERS: CRM, form, email, analytics]',
  smsLanguage: '[TCPA / A2P 10DLC LANGUAGE]',
  retention: '[RETENTION PERIOD AND SECURITY PRACTICES]',
  statePrivacy: '[STATE PRIVACY RIGHTS, e.g. CCPA/Illinois, if applicable]',
  guaranteedTerms: '[GUARANTEED SERVICE TERMS, if offered]',
  claimsDeadlines: '[CLAIMS DEADLINES AND PROCESS]',
  liability: '[LIMITATION OF LIABILITY; GOVERNING LAW: ILLINOIS; DISPUTE RESOLUTION]',
};

const quoteEndpoint = import.meta.env.QUOTE_FORM_ENDPOINT?.trim() ?? '';
const quoteInboxEndpoint = `https://formsubmit.co/${contact.email}`;

export const leads = {
  /** The quote mailbox endpoint or the public FormSubmit URL issued after activation. */
  formAction: quoteEndpoint === quoteInboxEndpoint || /^https:\/\/formsubmit\.co\/[a-z0-9_-]{16,}$/i.test(quoteEndpoint)
    ? quoteEndpoint
    : '',
  nextPath: '/quote/thank-you/',
};

/** Helper: is this value still a placeholder? */
export const isPlaceholder = (v: string | undefined | null) => !v || /^\[.*\]$/.test(v.trim());
