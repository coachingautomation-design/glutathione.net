/** What one provider card renders. Built by the adapters in `./adapters.ts`, never by hand-inventing fields. */
export type HjCard = {
  slug: string;
  name: string;
  logoUrl?: string;
  logoText?: string;
  /** Bold first line. */
  headline: string;
  /** Price line, next to the tag icon. */
  price?: string;
  /** Check-marked points; the first three show on the card, all of them in the details. */
  points: string[];
  bestFor?: string;
  about?: string;
  pros?: string[];
  cons?: string[];
  /** Offer code shown on the card. */
  promoCode?: string;
  /** Partner-required small print; always visible. */
  note?: string;
  secondary?: { label: string; url: string };
  /** Editorial score out of 10. Omitted when we have not published one. */
  rating?: number;
  votes?: number;
  affiliateUrl: string;
  unavailable?: boolean;
  reviewPath?: string | null;
  /** 1-based list position. Omit on pages that do not rank. */
  rank?: number;
};

export type HjPlacement = 'hero' | 'list' | 'card' | 'sticky' | 'footer' | 'sidebar';
export type HjLocale = 'en' | 'fr';
export type HjLink = { href: string; label: string };
