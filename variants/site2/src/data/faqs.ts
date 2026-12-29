import { credentials, terms } from '../config';
// Answers may include placeholder tokens like [X BUSINESS HOURS]; the Faq component renders them visibly.
export const generalFaqs = [
  { q: 'Are you a broker or a carrier?', a: 'Impeccable Freight’s brokerage model pairs customers with independent enclosed carriers. Before pickup, you receive the assigned carrier\'s name, USDOT number and certificate of insurance.' },
  { q: 'How do I verify you?', a: `Use USDOT ${credentials.brokerUSDOT} to look up Impeccable Freight’s record in FMCSA SAFER and check its current operating authority. You can look up an assigned carrier using its own USDOT number.` },
  { q: 'How do you choose carriers?', a: 'Every carrier must have active FMCSA operating authority, current cargo insurance that fits your vehicle\'s value, a satisfactory safety record and enclosed equipment suited to the car (including a liftgate when needed). We re-check authority and insurance at dispatch, not just at onboarding.' },
  { q: 'Is my car insured during transport?', a: 'Your vehicle is covered by the assigned carrier\'s cargo insurance. We match coverage to the value you declare and send you the certificate before pickup. Personal items left in the car are generally not covered.' },
  { q: 'How quickly will I get a price?', a: `We confirm a firm, all-in price ${terms.quoteResponseTime} of your request.` },
  { q: 'Do you require a deposit?', a: `${terms.depositPolicy}` },
  { q: 'Can you load a low-clearance car?', a: 'Yes. Tell us about ride height, splitters or aero in the quote form and we book a carrier with a hydraulic liftgate.' },
  { q: 'What if something goes wrong?', a: 'Any issue is noted on the Bill of Lading at delivery, with photos. Claims are made against the carrier\'s cargo insurance, and we coordinate the process with you and the carrier.' },
  { q: 'Do you offer single-car (exclusive) transport?', a: 'Yes. Choose "Single-car enclosed" in the quote form, or ask us to quote both shared and single-car options.' },
];
