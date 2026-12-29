export interface RoutePage {
  slug: string; dest: string; destFull: string; destZip?: string; miles: string;
  h1: string; metaDescription: string; intro: string; season: string; notes: string[]; faqs: { q: string; a: string }[]; photo: string;
}
// Distances are approximate road miles and labeled as such on the page.
// Transit windows and prices are PLACEHOLDERS until confirmed from real bookings.
export const routes: RoutePage[] = [
  {
    slug: 'chicago-to-miami-enclosed-car-transport', dest: 'Miami', destFull: 'Miami, FL', miles: '≈1,380',
    h1: 'Chicago to Miami enclosed car transport',
    metaDescription: 'Enclosed car transport from Chicago to Miami for exotic, luxury and collector cars. Vetted carriers, verified insurance, door to door.',
    intro: 'One of the busiest exotic lanes out of Chicagoland. Owners send cars south for the winter, dealers move inventory to South Florida buyers, and collectors ship for events on the coast.',
    season: 'Southbound demand typically peaks in autumn and early winter as owners head south, and northbound demand rises in spring. Booking early in peak season helps secure the right equipment.',
    notes: ['Coastal humidity and summer storms make enclosed transport especially worthwhile.', 'Many Miami high-rises have strict loading rules; we confirm building access before delivery.', 'Liftgate carriers are common on this lane but should be requested early.'],
    faqs: [
      { q: 'Can you deliver to a condo building in Miami?', a: 'Usually, yes. Share the building\'s loading rules or concierge contact and we will coordinate the handoff point.' },
      { q: 'Can I ship the car back north in spring?', a: 'Yes. Ask for a round-trip quote and we will plan both legs.' },
    ],
    photo: 'enclosed trailer arriving at a coastal residence',
  },
  {
    slug: 'chicago-to-naples-fl-enclosed-car-transport', dest: 'Naples', destFull: 'Naples, FL', miles: '≈1,330',
    h1: 'Chicago to Naples, FL enclosed car transport',
    metaDescription: 'Enclosed snowbird car transport from Chicago to Naples, Florida. Door-to-door delivery for exotic, luxury and classic cars.',
    intro: 'A classic snowbird route. Chicagoland owners send their favorite cars to Southwest Florida for the season, often to gated communities and private garages.',
    season: 'Expect strong demand from autumn into the holidays heading south, and again in spring heading north. Reserve early for preferred dates.',
    notes: ['Gated communities often need the driver\'s name in advance; we share it before pickup.', 'Combine multiple household vehicles into one booking where possible.', 'Round-trip planning keeps spring return dates on track.'],
    faqs: [
      { q: 'Can you deliver inside a gated community?', a: 'Yes, provided access is arranged. We send the carrier and driver details ahead so you can notify the gate.' },
      { q: 'Can two cars travel together?', a: 'Often, yes. Add both vehicles in the quote form.' },
    ],
    photo: 'covered classic arriving at a Southwest Florida garage',
  },
  {
    slug: 'chicago-to-scottsdale-enclosed-car-transport', dest: 'Scottsdale', destFull: 'Scottsdale, AZ', miles: '≈1,750',
    h1: 'Chicago to Scottsdale enclosed car transport',
    metaDescription: 'Enclosed car transport from Chicago to Scottsdale, AZ for winter residents, collectors and auction buyers.',
    intro: 'A favorite winter destination for Chicago collectors, and a busy lane around Scottsdale\'s winter collector-car auction season.',
    season: 'Winter brings both seasonal residents and auction traffic. Plan well ahead around major January events.',
    notes: ['Desert heat in warmer months makes enclosed transport valuable for paint and interiors.', 'Auction pickups require lot numbers and release paperwork. Include them in your request.', 'Mountain passes in winter can affect timing; we keep you updated.'],
    faqs: [
      { q: 'Do you handle auction purchases in Scottsdale?', a: 'Yes. Include the auction name and lot number; we coordinate release and pickup.' },
      { q: 'Can you ship to Scottsdale and back after the season?', a: 'Yes. Request a round trip.' },
    ],
    photo: 'enclosed trailer at a desert collector-car event',
  },
  {
    slug: 'chicago-to-los-angeles-enclosed-car-transport', dest: 'Los Angeles', destFull: 'Los Angeles, CA', miles: '≈2,015',
    h1: 'Chicago to Los Angeles enclosed car transport',
    metaDescription: 'Coast-to-coast enclosed car transport from Chicago to Los Angeles for exotic and collector cars. Verified carriers, photo inspections.',
    intro: 'A long-haul cross-country lane that connects Chicagoland owners and dealers with Southern California\'s exotic and collector market.',
    season: 'Weather across the Rockies and Plains can affect winter timing; spring and autumn tend to be steadier.',
    notes: ['On a trip this long, protection from weather and road debris matters most, which is why enclosed transport is the default.', 'Hillside and canyon homes may need a meeting point for large trailers.', 'California delivery rules for some vehicles may require paperwork; ask us.'],
    faqs: [
      { q: 'Is single-car enclosed worth it coast to coast?', a: 'For very high-value cars, many owners choose it on long hauls. We can quote shared and single-car side by side.' },
      { q: 'Can you deliver to a hillside home?', a: 'If the street is too tight for a large trailer, we arrange a safe nearby meeting point with you in advance.' },
    ],
    photo: 'enclosed trailer on a long-haul western highway at dusk',
  },
  {
    slug: 'chicago-to-new-york-enclosed-car-transport', dest: 'New York', destFull: 'New York, NY', miles: '≈790',
    h1: 'Chicago to New York enclosed car transport',
    metaDescription: 'Enclosed car transport from Chicago to New York City and the tri-state area. Door-to-door delivery for exotic and luxury cars.',
    intro: 'Connecting Chicago with Manhattan, the boroughs, Long Island, Westchester and the wider tri-state area: private garages, dealers and storage facilities alike.',
    season: 'Year-round demand, with winter weather occasionally affecting timing through the Midwest and Northeast.',
    notes: ['Manhattan deliveries often happen at a garage or designated location rather than curbside.', 'Tolls and access restrictions for large trailers are handled by the carrier.', 'Storage-facility deliveries need the facility\'s receiving hours.'],
    faqs: [
      { q: 'Can you deliver in Manhattan?', a: 'Usually to a garage or agreed location suitable for a large trailer. We coordinate the exact spot with you.' },
      { q: 'Do you serve Long Island and New Jersey?', a: 'Yes. Enter your exact destination ZIP in the quote form.' },
    ],
    photo: 'enclosed trailer at a city garage entrance',
  },
  {
    slug: 'chicago-to-dallas-enclosed-car-transport', dest: 'Dallas', destFull: 'Dallas, TX', miles: '≈925',
    h1: 'Chicago to Dallas enclosed car transport',
    metaDescription: 'Enclosed car transport from Chicago to Dallas–Fort Worth for exotic, luxury and collector vehicles. Vetted carriers and one point of contact.',
    intro: 'A busy dealer and relocation lane between two major exotic-car markets, serving Dallas, Fort Worth and the surrounding suburbs.',
    season: 'Generally steady year-round; spring storms in the Plains can occasionally shift timing.',
    notes: ['Hail season in North Texas is a strong argument for enclosed transport.', 'Dealer-to-dealer moves are common on this lane.', 'Suburban HOA rules may affect where a large trailer can stop.'],
    faqs: [
      { q: 'Do you handle dealer trades to Dallas?', a: 'Yes. See our Dealers page for account options.' },
      { q: 'Can you deliver in Fort Worth too?', a: 'Yes. Enter your exact ZIP in the quote form.' },
    ],
    photo: 'enclosed trailer at a Texas dealership',
  },
];
