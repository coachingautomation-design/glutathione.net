/**
 * Design tokens for the live comparison layout: bestdebtoptions.com's
 * structure in glutathione.net's blue palette. The original EdHubPage
 * palette is frozen in components/ed/theme.ts for the -v1 pages.
 *
 * Plain values (no CSS variables), so they are safe as SVG attributes too.
 */

/** Headings, links, table header, sidebar accents. */
export const HUB_HEADING = '#1e40af';
/** Score tile on the rating box. */
export const HUB_SCORE = '#1e40af';
/** Every call to action: blue, AA against white text. */
export const HUB_CTA = '#2563eb';
/** Score wording / small accent text. */
export const HUB_ACCENT = '#1d4ed8';
/** Featured-pick banner gradient: light blue, carries dark text. */
export const HUB_BANNER_GRADIENT = 'linear-gradient(120deg, #eff6ff 0%, #dbeafe 100%)';

export const HUB_TEXT = '#1a1a1a';
export const HUB_STAR_FILL = '#F3B42C';
export const HUB_STAR_EMPTY = '#E5E5E5';
export const HUB_BORDER = '#d1d1d1';

export function scoreWording(rating: number): string {
  if (rating >= 9.8) return 'Outstanding';
  if (rating >= 9.4) return 'Excellent';
  if (rating >= 9.0) return 'Great';
  if (rating >= 8.5) return 'Very Good';
  return 'Good';
}
