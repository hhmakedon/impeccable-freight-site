import { brokerAuthorityListed, credentials, terms } from '../config';
// Answers may include placeholder tokens like [X BUSINESS HOURS]; the Faq component renders them visibly.
export const generalFaqs = [
  { q: 'Are you a broker or a carrier?', a: 'Impeccable Freight’s brokerage model pairs customers with independent enclosed carriers. Before pickup, customers receive the assigned carrier’s name, USDOT number and certificate of insurance.' },
  { q: 'How do I verify you?', a: brokerAuthorityListed ? `Look up MC ${credentials.brokerMC} and USDOT ${credentials.brokerUSDOT} in the FMCSA SAFER database. Verify the assigned carrier the same way before pickup.` : 'Impeccable Freight’s broker credentials are pending publication. You can check an assigned carrier’s record in the FMCSA SAFER database using its USDOT number.' },
  { q: 'How do you choose carriers?', a: 'Every carrier must have active FMCSA operating authority, current cargo insurance that fits your vehicle\'s value, a satisfactory safety record and enclosed equipment suited to the car (including a liftgate when needed). We re-check authority and insurance at dispatch, not just at onboarding.' },
  { q: 'Is my car insured during transport?', a: 'Your vehicle is covered by the assigned carrier\'s cargo insurance. We match coverage to the value you declare and send you the certificate before pickup. Personal items left in the car are generally not covered.' },
  { q: 'How quickly will I get a price?', a: `We confirm a firm, all-in price ${terms.quoteResponseTime} of your request.` },
  { q: 'Do you require a deposit?', a: `${terms.depositPolicy}` },
  { q: 'Can you load a low-clearance car?', a: 'Yes. Tell us about ride height, splitters or aero in the quote form and we book a carrier with a hydraulic liftgate.' },
  { q: 'What if something goes wrong?', a: 'Any issue is noted on the Bill of Lading at delivery, with photos. Claims are made against the carrier\'s cargo insurance, and we coordinate the process with you and the carrier.' },
  { q: 'Do you offer single-car (exclusive) transport?', a: 'Yes. Ask for a dedicated trailer in the quote notes, or request pricing for both shared and dedicated enclosed transport.' },
  { q: 'How do I know my vehicle will fit in an enclosed trailer?', a: 'Share its height, width and ground clearance when you request a quote. Include any modifications that affect loading, such as a widebody kit, lowered suspension or a front splitter. Trailer dimensions and loading equipment vary by carrier.' },
  { q: 'What if a trailer cannot reach my address?', a: 'Tell us about narrow streets, low overhangs, weight limits or gates before booking. A nearby lot or other accessible meeting point can give the driver room to load or unload.' },
  { q: 'Can I pack personal items inside the car?', a: 'Empty the car before pickup and ask about any items that need to travel with it. The assigned carrier can confirm whether it accepts those items and what coverage applies.' },
];
