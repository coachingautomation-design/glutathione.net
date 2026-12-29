import type { Provider } from './types';

/**
 * Nasal-spray formats, isolated for the /best-glutathione-nasal-spray/ page.
 * Both AgelessRx and ReadyRx also carry entries in ./glutathione.ts that
 * cover their full formulary (AgelessRx: injection, spray, patch; ReadyRx:
 * injection, spray) with one shared tagline each; these are separate,
 * single-format Provider entries so the card headline and bullets on this
 * page can speak to the spray specifically. Pricing and the affiliate URLs
 * are the same ones each provider publishes on its shared entry — nothing
 * here is invented.
 */
export const glutathioneNasalSprayProviders: Provider[] = [
  {
    slug: 'agelessrx',
    name: 'AgelessRx',
    logoText: 'AgelessRx',
    logoUrl: '/logos/agelessrx.svg',
    rating: 9.78,
    stars: 4.9,
    tagline: '$90 First Month — Needle-Free Mental Clarity',
    shortDescription: 'AgelessRx\'s glutathione nasal spray is a once-daily, needle-free intranasal formulation built for mental clarity and focus rather than injection. It starts at $90 for the first month, renewing at $110/month, with a 100% online medical evaluation and free shipping from a US-licensed pharmacy — you pay only if a licensed provider approves.',
    badges: ['Needle-Free', 'Daily Routine'],
    affiliate: {
      url: 'https://join.agelessrx.com/energy/glutathione/ns/aff/?utm_source=everflow&utm_medium=affiliate&utm_campaign=GSHInjection_CPA_Evergreen_Affiliate&utm_content=glutathione&utm_term=aff10&_ef_transaction_id=&oid=6&affid=10',
      network: 'everflow',
    },
    features: [
      'Pay only if approved, free shipping',
      'Studied for raising brain glutathione',
      'Trusted by 220,000+ customers',
    ],
    pros: [
      'Needle-free — a spray, not an injection',
      'Intranasal route studied for raising glutathione levels in the brain specifically',
      'Simple once-daily routine, no self-injection technique to learn',
      'Pay only if a licensed provider approves, free shipping either way',
      'Backed by an established longevity platform with 220,000+ customers served',
    ],
    cons: [
      'Compounded glutathione, not an FDA-approved finished product',
      'Intranasal absorption differs from injection — a route trade, not a strict upgrade',
    ],
    priceRange: 'From $90 first month, then $110/month',
    bestFor: 'Patients who want a needle-free, once-daily glutathione routine built around mental clarity and focus rather than whole-body injection',
    faq: [
      {
        question: 'What is intranasal glutathione?',
        answer: 'It\'s glutathione delivered as a nasal spray rather than an injection — absorbed through the nasal mucosa once daily. AgelessRx positions its spray for mental clarity and focus, distinct from the whole-body support its injectable format targets.',
      },
      {
        question: 'How much does AgelessRx\'s nasal spray cost?',
        answer: 'The spray is $90 for the first month, then $110/month. That includes a 100% online medical evaluation and free shipping from a US-licensed pharmacy, and you pay only if a licensed provider approves your request.',
      },
      {
        question: 'Why choose the nasal spray over an injection?',
        answer: 'Intranasal glutathione has been studied for raising glutathione levels in the brain specifically, which is why AgelessRx markets the spray around mental clarity and focus. It\'s also needle-free and fits into a simple daily routine — the injection, by contrast, is the more direct route for whole-body antioxidant support.',
      },
      {
        question: 'Is AgelessRx\'s glutathione nasal spray FDA-approved?',
        answer: 'No. Like AgelessRx\'s other glutathione formats, the nasal spray is a compounded preparation from a licensed pharmacy, not an FDA-approved finished product. The FDA does not review compounded drugs for safety or effectiveness before they reach patients — a licensed provider evaluates your intake before anything ships.',
      },
    ],
  },
  {
    // Rating/stars carried over from ReadyRx's shared entry in ./glutathione.ts
    // (third place on the main comparison), not a hand-picked number.
    slug: 'readyrx',
    name: 'ReadyRx',
    logoText: 'ReadyRx',
    logoUrl: '/logos/readyrx.svg',
    rating: 9.74,
    stars: 4.87,
    tagline: 'From $104/mo, No Membership',
    shortDescription: 'ReadyRx offers clinician-prescribed glutathione nasal spray starting at $104/month, with no membership fee. Every order includes a 100% online consultation with a licensed provider and free 1–2 day shipping, and you can cancel anytime.',
    badges: ['No Membership', 'Format Choice'],
    affiliate: {
      url: 'https://www.dpy84ben.com/6MW5NB/SL1HB/',
      network: 'everflow',
    },
    features: [
      'Free 1–2 day shipping, HSA/FSA eligible',
      'Switch to injections anytime',
      '100% online licensed consult',
    ],
    pros: [
      'No membership fee, cancel anytime',
      '100% online consultation with a licensed provider',
      'Free shipping with 1–2 day delivery',
      'HSA/FSA eligible',
      'Also offers an injectable format if you want to switch routes later',
    ],
    cons: [
      'The $104 figure is a starting price; confirm yours at intake',
      'Compounded glutathione, not an FDA-approved finished product',
    ],
    priceRange: 'From $104/month',
    bestFor: 'Patients who want a needle-free nasal spray without committing to a recurring monthly membership',
    faq: [
      {
        question: 'How much does ReadyRx\'s nasal spray cost?',
        answer: 'ReadyRx lists its glutathione nasal spray from $104/month, with no membership fee. You can cancel anytime.',
      },
      {
        question: 'Does ReadyRx\'s nasal spray require a membership?',
        answer: 'No membership fee applies. Treatment plans are subscriptions that you can cancel at any time.',
      },
      {
        question: 'How fast does ReadyRx ship the nasal spray?',
        answer: 'ReadyRx includes free shipping with 1–2 day delivery on every order once a licensed provider approves your consultation.',
      },
      {
        question: 'Is ReadyRx\'s glutathione nasal spray FDA-approved?',
        answer: 'No. ReadyRx sources compounded glutathione from a licensed U.S. pharmacy; compounded drugs are not FDA-approved and are not reviewed for safety or effectiveness before reaching patients. A 100% online consultation with a licensed provider is required before anything ships.',
      },
    ],
  },
];
