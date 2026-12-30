import { ops, show } from '../config';
export interface Service {
  slug: string; title: string; h1: string; metaDescription: string; eyebrow: string;
  intro: string; whoFor: string[]; included: string[]; details: { title: string; body: string }[];
  factors: string[]; faqs: { q: string; a: string }[]; photo: string; quoteType?: string;
}

const commonIncluded = [
  'Enclosed, hard-sided trailer: no open carriers, ever',
  'Carrier authority and insurance verified before dispatch',
  'Carrier name, USDOT number and certificate of insurance sent to you before pickup',
  'Photo-documented condition inspection at pickup and delivery',
  'Wheel-only soft-strap tie-downs requested on every booking',
  'One dedicated point of contact from quote to delivery',
];

export const services: Service[] = [
  {
    slug: 'enclosed-car-transport',
    title: 'Enclosed Car Transport',
    h1: 'Enclosed car transport, arranged with precision',
    metaDescription: 'Door-to-door enclosed car transport for exotic, luxury and collector vehicles. Vetted enclosed carriers, verified insurance, and one point of contact.',
    eyebrow: 'Core service',
    intro: 'Enclosed transport keeps your car out of the weather, off the road spray and out of sight from pickup to delivery. We match each vehicle with a vetted enclosed carrier running your lane, and we confirm every detail before the car is loaded.',
    whoFor: ['Owners of exotic, luxury, classic and collector cars', 'Buyers taking delivery of an out-of-state purchase', 'Seasonal relocations and second homes', 'Anyone who wants the car to arrive exactly as it left'],
    included: commonIncluded,
    details: [
      { title: 'Shared enclosed trailer', body: 'Your car travels inside a multi-car enclosed trailer alongside other high-value vehicles. It is the most common way to ship a fine car enclosed, and usually the best value.' },
      { title: 'Low-clearance loading', body: 'For lowered cars, front splitters and aftermarket aero, we book a carrier with a hydraulic liftgate so the car is raised level, not driven up a steep ramp.' },
      { title: 'Door to door', body: 'Pickup and delivery as close to your addresses as a large trailer can legally and safely reach. If a street is too tight, we arrange a nearby meeting point with you in advance.' },
    ],
    factors: ['Distance and lane', 'Shared or single-car trailer', 'Liftgate requirement', 'Declared value and insurance limits', 'Timing and flexibility', 'Vehicle size and condition'],
    faqs: [
      { q: 'Is enclosed transport really safer than open?', a: 'Both move cars every day, but enclosed transport shields the vehicle from weather, road debris and public view for the whole trip. For high-value, low-clearance or freshly detailed cars it is the standard.' },
      { q: 'Will my car be loaded with a liftgate?', a: 'Tell us about ride height and any splitter or aero in the quote form. When a liftgate is needed, we book only carriers that have one.' },
    ],
    photo: 'enclosed trailer interior with a covered car',
  },
  {
    slug: 'single-car-enclosed',
    title: 'Single-Car Enclosed Transport',
    h1: 'Single-car enclosed: your car, alone on the trailer',
    metaDescription: 'Exclusive single-car enclosed transport for exceptional vehicles. A dedicated trailer, a direct schedule and maximum discretion.',
    eyebrow: 'Exclusive service',
    intro: 'For cars where nothing should be shared, not the trailer and not the schedule. A single-car enclosed booking dedicates the trailer to your vehicle, typically with a more direct route and tighter timing.',
    whoFor: ['Hypercars, one-offs and concours vehicles', 'Time-critical deliveries and events', 'Owners who value privacy and discretion', 'Vehicles with unusual dimensions or loading needs'],
    included: [...commonIncluded, 'Dedicated trailer with no other vehicles aboard', 'Direct routing whenever possible'],
    details: [
      { title: 'Discretion', body: 'An enclosed trailer keeps the car out of view on the road and at every stop. A dedicated trailer also means fewer stops and fewer people around your car.' },
      { title: 'Schedule built around you', body: 'Because the trailer is not waiting on other customers, pickup and delivery windows can be planned around your calendar, an event or a flight.' },
      { title: 'Insurance matched to value', body: 'Tell us the approximate value. We place the car only with a carrier whose cargo coverage fits, and we send you the certificate before pickup.' },
    ],
    factors: ['Distance', 'Dedicated equipment (it costs more than shared, because your car pays for the whole trip)', 'Liftgate', 'Declared value', 'Exact-date requirements'],
    faqs: [
      { q: 'How is single-car different from shared enclosed?', a: 'Shared enclosed puts several vehicles in one trailer. Single-car dedicates the trailer and the schedule to your vehicle alone.' },
      { q: 'Is it worth the extra cost?', a: 'For extremely valuable, rare or time-critical cars, many owners decide it is. We will quote both options so you can compare.' },
    ],
    photo: 'single car secured inside a dedicated enclosed trailer',
    quoteType: 'single',
  },
  {
    slug: 'exotic-car-shipping',
    title: 'Exotic Car Shipping',
    h1: 'Exotic car shipping for low, wide and irreplaceable cars',
    metaDescription: 'Enclosed exotic car shipping for Ferrari, Lamborghini, McLaren, Porsche and more. Liftgate loading, soft straps, verified carriers.',
    eyebrow: 'Exotic & supercar',
    intro: 'Low noses, wide tires and expensive paint change how a car should be loaded and who should carry it. We plan exotic shipments around the car itself: the equipment, the insurance and the people.',
    whoFor: ['Supercars and hypercars', 'Lowered, widebody and modified builds', 'New deliveries from dealers and private sellers', 'Cars headed to storage, service or a second home'],
    included: commonIncluded,
    details: [
      { title: 'Equipment matched to the car', body: 'Hydraulic liftgate for low clearance, soft straps over the wheels only, and enough interior height and width for the vehicle.' },
      { title: 'Pre-pickup briefing', body: 'Ride-height settings, nose-lift systems, transport modes and battery care are noted in your booking so the carrier knows what it is loading.' },
      { title: 'Documented condition', body: 'Detailed photo inspection at pickup and delivery, recorded on the Bill of Lading.' },
    ],
    factors: ['Distance', 'Liftgate need', 'Shared or single-car', 'Declared value', 'Timing'],
    faqs: [
      { q: 'My car has a nose-lift system. What should I do?', a: 'Note it in the quote form. We include it in the carrier briefing so the driver uses it during loading.' },
      { q: 'Can you ship a car that is not road-registered?', a: 'Often, yes. Tell us the situation and we will confirm what paperwork the carrier needs.' },
    ],
    photo: 'low-clearance exotic on a hydraulic liftgate',
  },
  {
    slug: 'classic-collector-car-shipping',
    title: 'Classic & Collector Car Shipping',
    h1: 'Classic and collector car shipping with the care they deserve',
    metaDescription: 'Enclosed classic and collector car transport. Careful handling, non-running vehicles, documentation and verified carriers.',
    eyebrow: 'Classic & collector',
    intro: 'Collector cars carry history: original paint, numbers-matching drivetrains and restorations measured in years. We arrange enclosed transport with carriers who handle vintage vehicles routinely.',
    whoFor: ['Concours and restoration-quality vehicles', 'Barn finds and non-running projects', 'Museum, collection and estate moves', 'Auction purchases and consignments'],
    included: [...commonIncluded, 'Non-running vehicles accepted with winch-equipped carriers (please disclose)'],
    details: [
      { title: 'Non-running? Tell us', body: 'If the car does not run, roll, steer or brake, we book a carrier equipped to winch and load it safely.' },
      { title: 'Fluids and batteries', body: 'We share preparation guidance for older vehicles, including fuel level, leaks and battery disconnect.' },
      { title: 'Paperwork', body: 'Condition notes and photos go on the Bill of Lading, which is useful for collectors who track provenance.' },
    ],
    factors: ['Distance', 'Running or non-running', 'Declared value', 'Liftgate or winch', 'Timing'],
    faqs: [
      { q: 'Can I ship parts or accessories in the car?', a: 'Carrier cargo insurance typically covers the vehicle, not loose contents. Ask us before packing anything inside.' },
      { q: 'Do you handle multiple cars from one collection?', a: 'Yes. Add each vehicle in the quote form or contact us for a collection move.' },
    ],
    photo: 'vintage car under a fitted cover inside an enclosed trailer',
  },
  {
    slug: 'dealer-auction-transport',
    title: 'Dealer & Auction Transport',
    h1: 'Enclosed transport for dealers, brokers and auction buyers',
    metaDescription: 'Enclosed dealer-to-dealer, customer-delivery and auction transport for high-line inventory. Recurring lanes and a dedicated contact.',
    eyebrow: 'For the trade',
    intro: 'High-line inventory should arrive showroom-ready. We arrange enclosed dealer trades, customer deliveries and auction pickups, and we keep one person accountable for every unit.',
    whoFor: ['Exotic, luxury and pre-owned specialty dealers', 'Wholesale and broker accounts', 'Auction buyers and consignors', 'Customer home deliveries'],
    included: [...commonIncluded, 'Lot number, gate pass and release coordination for auctions', 'Multi-vehicle and recurring-lane scheduling'],
    details: [
      { title: 'Auction pickups', body: 'Share the lot number, release and gate-pass details, and we coordinate the pickup with the auction and the carrier.' },
      { title: 'Customer deliveries', body: 'Enclosed delivery to your buyer\'s home or office, with photos at handoff.' },
      { title: 'Account terms', body: show.dealerTerms ? `Recurring-volume and invoicing options are available: ${ops.dealerTerms}.` : 'Recurring-volume and invoicing options are available.' },
    ],
    factors: ['Volume and frequency', 'Lanes', 'Single or multi-car loads', 'Timing'],
    faqs: [
      { q: 'Do you offer dealer accounts?', a: 'Yes. Apply through the Dealers page and we will set up your account details.' },
      { q: 'Can you pick up from auctions?', a: 'Yes. Include the auction name, lot number and release details in your request.' },
    ],
    photo: 'enclosed trailer loading at a dealership',
    quoteType: 'dealer',
  },
  {
    slug: 'event-concours-track-transport',
    title: 'Event, Concours & Track Transport',
    h1: 'Event, concours and track transport, on time',
    metaDescription: 'Enclosed transport to concours, auto shows, track days and photo shoots, planned around fixed arrival times.',
    eyebrow: 'Events',
    intro: 'Events do not move. We plan backwards from your arrival time, building in buffer, and keep you updated through every leg.',
    whoFor: ['Concours d\'elegance entrants', 'Auto shows and private exhibitions', 'Track days and driving events', 'Film, photo and launch events'],
    included: [...commonIncluded, 'Arrival planned around your event schedule', 'Round-trip booking available'],
    details: [
      { title: 'Plan backwards', body: 'Give us the event date and staging window. We book pickup early enough to protect it.' },
      { title: 'Round trips', body: 'Book outbound and return together so the car comes home on schedule.' },
      { title: 'Show-ready arrival', body: 'Enclosed transport protects detailing and paint correction done before the event.' },
    ],
    factors: ['Distance', 'Fixed arrival time', 'Round trip', 'Single-car vs shared'],
    faqs: [
      { q: 'Can you guarantee an arrival time?', a: 'We build schedules with buffer and confirm windows in writing. Exact guarantees depend on route and carrier, and we will be clear about what is and is not guaranteed before you book.' },
    ],
    photo: 'car being unloaded at an event lawn at dawn',
  },
  {
    slug: 'expedited-enclosed',
    title: 'Expedited Enclosed Transport',
    h1: 'Expedited enclosed transport when timing matters',
    metaDescription: 'Expedited enclosed car transport with compressed pickup windows for purchases, events and relocations.',
    eyebrow: 'Expedited',
    intro: 'When a purchase, an event or a move cannot wait, we prioritize your booking and compress the pickup window, without compromising carrier vetting.',
    whoFor: ['Time-sensitive purchases', 'Last-minute event entries', 'Relocations on a deadline'],
    included: [...commonIncluded, 'Priority dispatch and compressed pickup window'],
    details: [
      { title: 'Faster, not looser', body: 'Every carrier still passes the same authority, insurance and equipment checks.' },
      { title: 'Clear expectations', body: 'We tell you up front what pickup window is realistic on your lane.' },
    ],
    factors: ['How soon pickup is needed', 'Lane availability', 'Single-car vs shared', 'Distance'],
    faqs: [
      { q: 'How fast can you pick up?', a: 'It depends on the lane and equipment needed. Submit a quote with your earliest date and we will tell you honestly what is achievable.' },
    ],
    photo: 'enclosed trailer departing at night',
  },
];
