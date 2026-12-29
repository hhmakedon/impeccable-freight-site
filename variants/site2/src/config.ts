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
  phone: '224-204-9700',
  /** E.164 for tel: links. */
  phoneHref: '+12242049700',
  /** Format used in schema.org markup. */
  phoneSchema: '+1-224-204-9700',
  secondaryPhone: '773-519-6281',
  secondaryPhoneHref: '+17735196281',
  email: 'quotes@impeccablefreight.com',
  hours: 'Daily 8 AM–8 PM CT',
  /** No public street address by design: schema uses service area only. */
  serviceAreaNote: 'Based near Lombard, IL. Serving Chicagoland and the contiguous U.S.',
  googleBusinessProfileUrl: '',
};

export const credentials = {
  brokerMC: '[MC # PENDING]',
  brokerUSDOT: '5789745',
  /** FMCSA SAFER company snapshot. The listing and operating authority are separate. */
  brokerSaferUrl: 'https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=5789745',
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
  previewLeadNotice: '[PREVIEW BUILD: FormSubmit is not activated yet. This request was saved only in this browser and was not sent.]',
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

export const leads = {
  /**
   * TODO(leads): FormSubmit endpoint for the quote form.
   * FormSubmit issues a random-string path only after the activation
   * email is clicked. Use that URL here, e.g. https://formsubmit.co/abc123.
   * Never put an email address in this value — it would appear in the HTML.
   * Activation (and the email click) is pending and must be done by the site owner.
   * Do not submit a test form or call formsubmit.co from this project.
   *
   * Until this placeholder is replaced, the quote form does not POST to
   * FormSubmit; it falls back to a local thank-you redirect.
   */
  formAction: 'https://formsubmit.co/[FORMSUBMIT_RANDOM_STRING]',
  /** Path for FormSubmit's `_next` redirect. Domain is TBD; the quote
   *  form script expands this to an absolute URL from the current origin. */
  nextPath: '/quote/thank-you/',
};

/** Helper: is this value still a placeholder? */
export const isPlaceholder = (v: string | undefined | null) => !v || /^\[.*\]$/.test(v.trim());
