import type { HjLocale } from './types';

/** Interface labels. French is Québec French (fr-CA). */
export const HJ_LABELS = {
  en: {
    visit: 'Visit site',
    review: 'Read review',
    details: 'Pros, cons and details',
    more: 'More details',
    hide: 'Hide details',
    standsOut: 'What stands out',
    check: 'What to check',
    bestFor: 'Best for',
    offers: 'About',
    price: 'Published price',
    votes: 'User votes',
    code: 'Use code',
    position: 'Position',
    outOf: 'out of 10',
    topThree: 'First three in this list',
    updated: 'Updated',
    disclosure: 'We earn commissions from providers.',
    disclosureLink: 'How we make money',
    unavailable: 'Not available now',
    words: ['Outstanding', 'Excellent', 'Great', 'Very good', 'Good'],
    howWeRank: 'How we rank',
    method: 'See the method',
    showMore: 'Show more providers',
    showFewer: 'Show fewer providers',
    questions: 'Common questions',
    topPick: 'Best overall',
  },
  fr: {
    visit: 'Visiter le site',
    review: 'Lire l’avis',
    details: 'Avantages, inconvénients et détails',
    more: 'Plus de détails',
    hide: 'Masquer les détails',
    standsOut: 'Points forts',
    check: 'À vérifier',
    bestFor: 'Idéal pour',
    offers: 'À propos',
    price: 'Prix affiché',
    votes: 'Votes',
    code: 'Code',
    position: 'Position',
    outOf: 'sur 10',
    topThree: 'Les trois premiers de la liste',
    updated: 'Mis à jour le',
    disclosure: 'Nous touchons des commissions des fournisseurs.',
    disclosureLink: 'Comment nous gagnons de l’argent',
    unavailable: 'Non disponible',
    words: ['Exceptionnel', 'Excellent', 'Très bien', 'Très bon', 'Bon'],
    howWeRank: 'Notre classement',
    method: 'Voir la méthode',
    showMore: 'Afficher plus de fournisseurs',
    showFewer: 'Afficher moins de fournisseurs',
    questions: 'Questions fréquentes',
    topPick: 'Meilleur choix',
  },
} as const satisfies Record<HjLocale, object>;

export function hjScoreWord(rating: number, locale: HjLocale = 'en'): string {
  const [a, b, c, d, e] = HJ_LABELS[locale].words;
  return rating >= 9.8 ? a : rating >= 9.4 ? b : rating >= 9 ? c : rating >= 8.5 ? d : e;
}

/** One decimal, cut rather than rounded, so 9.99 never reads 10.0. */
export const hjScore = (rating: number) => (Math.floor(rating * 10 + 1e-6) / 10).toFixed(1);
