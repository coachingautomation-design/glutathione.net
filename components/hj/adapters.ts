import type { EdHubProvider } from '@/components/ed/types';
import type { HjCard } from './types';

/** Maps a ranked roster entry onto the card. Never invent a rating or a vote count here. */
export function cardFromEd(p: EdHubProvider): HjCard {
  return {
    slug: p.slug,
    name: p.name,
    logoUrl: p.logoUrl || undefined,
    logoText: p.logoText,
    headline: p.tagline,
    points: p.differentiators,
    bestFor: p.bestFor,
    rating: p.rating,
    votes: p.userVotes,
    affiliateUrl: p.affiliateUrl,
    reviewPath: p.reviewPath,
    rank: p.rank,
  };
}
