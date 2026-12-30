# Impeccable Freight: website

Static marketing site for Impeccable Freight (enclosed exotic, luxury and collector car transport, Chicago and nationwide). Built with [Astro](https://astro.build). Fonts and illustrations are served with the site.

## Run locally

```bash
npm install
npm run dev          # dev server with hot reload → http://localhost:4321
```

## Build and preview

```bash
npm run build        # outputs static files to dist/
npm run check-links  # verifies every internal link in dist/ resolves
npm run preview -- --host 0.0.0.0 --port 4321   # serves dist/
```

The quote test intercepts the FormSubmit POST in the browser and checks the submitted fields and confirmation redirect. Build and start the preview with a test endpoint before running it:

```bash
QUOTE_FORM_ENDPOINT=https://formsubmit.co/test-quote-endpoint npm run build
npm run preview -- --port 4321
python scripts/e2e-quote.py
```

## GitHub Pages

The [GitHub Pages preview](https://hhmakedon.github.io/impeccable-freight-site/) rebuilds when changes are pushed to `main`. The workflow passes the Pages URL to Astro as `PUBLIC_SITE_URL` so links and assets work under the repository path.

The [Chicago website](https://hhmakedon.github.io/impeccable-freight-site/) is served directly at the repository address.

Use `PUBLIC_SITE_URL` to change the address used for canonical URLs and internal links. Without it, Astro uses the domain in `src/config.ts`. Before using a custom domain as the production site, fill in the applicable company and legal placeholders and activate the lead forms.

## Where things live

- `src/config.ts`: **the single source of every placeholder** (credentials, contact, pricing ranges, terms, legal text flags, lead destination). Any value in `[BRACKETS]` renders on the site as a visible dashed-gold placeholder.
- `src/company-details.ts`: the phone numbers and federal registration fields.
- `src/data/`: services, Chicago routes, FAQs, navigation, sitemap page list.
- `src/pages/`: page templates; `sitemap.xml.ts`, `robots.txt.ts` and `llms.txt.ts` generate those files.
- `src/styles/global.css`: palette (Obsidian, Graphite, Porcelain, Champagne Gold `#C8A96A`), type (Cormorant Garamond and Inter), camo texture utilities.
- `public/patterns/`: the camo signature texture (full-tone, overlay and pale variants, 600px seamless tiles). The master tile is `../brand/camo-tile.svg`.
- `scripts/gen-camo.py`: regenerates all camo tiles. Edit the colors, `TARGET` shares, seed or scale, then run `python scripts/gen-camo.py` (needs numpy and scikit-image).
- `public/og-image.png`: social share image (1200×630), rendered from `scripts/og.html`.

## Pricing display

`pricing` in `src/config.ts` drives every price table: per-route Off-peak / Peak × Shared / Single-car ranges, add-ons, and the "What affects your price" factors. Set `showRanges: false` to hide all ranges site-wide; every table then shows "Rates vary by season. Request a firm quote."

## Leads (TODO)

The quote form posts to FormSubmit, which delivers submissions to the activated mailbox. Activate the form for `quotes@impeccablefreight.com` and set the random-string URL from the confirmation message as the `QUOTE_FORM_ENDPOINT` GitHub Actions repository variable. Then run the **Deploy website** workflow. For local builds, set the same environment variable before building.

When the endpoint is missing or invalid, the quote page offers email and phone links. FormSubmit redirects to the confirmation page after receiving a submission.

The dealer and contact forms still use the local preview fallback (`impeccable_dealer_leads` and `impeccable_messages`). Search the code for `TODO(leads)`.

## Placeholder checklist (all in `src/config.ts`)

**Credentials and legal entity**
- [ ] `site.legalName`: legal entity name
- [x] `credentials.brokerMC`: assigned broker MC number
- [ ] `credentials.brokerAuthorityStatus`: confirm operating authority after the pending application is approved
- [x] `credentials.brokerUSDOT`: USDOT number
- [x] `credentials.brokerSaferUrl`: FMCSA SAFER company record
- [ ] `credentials.bond`: BMC-84 bond amount
- [ ] `credentials.contingentCargo`: only if a policy is actually purchased; otherwise remove the line
- [ ] `credentials.minPartnerCargoLimit`: minimum cargo limit required of carriers

**Site and contact**
- [ ] `site.url` and `site.domainLabel`: real domain
- [ ] `site.launchNote`: launch date
- [ ] `contact.email`: business email
- [ ] `contact.hours`: business hours
- [ ] `contact.googleBusinessProfileUrl`: once the profile exists
- [x] `contact.phone` and `contact.secondaryPhone`: both phone numbers
- [x] No street address, by design (schema uses service area only)

**Terms**
- [ ] `terms.quoteResponseTime`
- [ ] `terms.depositPolicy`
- [ ] `terms.quoteValidity`
- [ ] `terms.cancellationPolicy`
- [ ] `terms.paymentMethods`
- [ ] `ops.dealerTerms` and `ops.dealerInvoicing`
- [ ] `ops.transitWindow`: typical transit per route
- [ ] `ops.claimsProcess`

**Pricing**
- [ ] `pricing.routeRates`: 6 routes × 2 trailer types × 2 seasons, all `[$X–$Y]`
- [ ] `pricing.addOns`: liftgate, expedited, non-running, oversize
- [ ] `pricing.rangesAsOf`: date the ranges were last updated

**Proof (add only real, permissioned content)**
- [ ] `proof.teamExperience`
- [ ] `proof.testimonials`: 3 slots
- [ ] `proof.reviewsSummary`: only after real Google reviews exist
- [ ] `founder.note`: 2–3 sentences in the founder's own words
- [ ] `social`: profile links

**Legal (counsel review)**
- [ ] `legal.effectiveDate` and `legal.reviewFlag` (remove the review notice in `src/layouts/Legal.astro` after review)
- [ ] `legal.tcpaConsent`: quote form consent text
- [ ] `legal.brokerDisclosureCounselNote`
- [ ] `legal.analyticsTool`, `legal.serviceProviders`, `legal.smsLanguage`, `legal.retention`, `legal.statePrivacy`
- [ ] `legal.guaranteedTerms`, `legal.claimsDeadlines`, `legal.liability`

**Leads**
- [ ] Set `QUOTE_FORM_ENDPOINT` after FormSubmit activation and verify receipt at the quote mailbox.

**Imagery**
- [ ] Add Impeccable Freight photos as they become available.
