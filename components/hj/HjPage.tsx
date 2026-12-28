import type { ReactNode } from 'react';
import SmartLink from '@/components/SmartLink';
import { HJ_FONT_VARIABLES } from './fonts';
import { Arrow, Check } from './icons';
import { HJ_LABELS } from './labels';
import { HjProviderCard, HjTopThree } from './HjProviderCard';
import { HjRankedList } from './HjRankedList';
import type { HjCard, HjLink, HjLocale } from './types';

/**
 * The His Health Journey comparison page, as building blocks:
 *
 *   HjPage      palette and fonts for everything inside
 *   HjListing   navy photo hero, top three over it, ranked cards, side boxes
 *   HjBody      white reading column with an "On this page" box
 *
 * Every comparison page on the site is these three in this order. Pages supply
 * a roster and copy, never layout, and put no comparison table under the cards
 * (use `HjFacts` for row-and-column facts).
 */

/** Repaints the shared guide (`--hub-*`) and review (`--review-*`) components. */
const VARS = {
  '--hub-heading': '#00283E',
  '--hub-card-header': '#3B6784',
  '--hub-cta': '#3B6784',
  '--hub-accent': '#00283E',
  '--hub-hero-bg': '#EAF3F9',
  '--hub-hero-overlay-rgb': '0, 40, 62',
  '--review-heading': '#00283E',
  '--review-card-header': '#3B6784',
  '--review-cta': '#3B6784',
  '--review-accent': '#00283E',
  '--review-hero-bg': '#EAF3F9',
  '--review-star-fill': '#F5A40C',
  '--review-btn': '#00283E',
  '--review-brand': '#00283E',
  '--review-surface': '#EAF3F9',
  '--review-surface-text': '#00283E',
} as React.CSSProperties;

export function HjPage({ children, lang }: { children: ReactNode; lang?: string }) {
  return (
    <div className={`hj min-h-screen bg-hj-mist text-hj-ink ${HJ_FONT_VARIABLES}`} style={VARS} lang={lang}>
      {children}
    </div>
  );
}

export type HjHeroProps = {
  title: ReactNode;
  intro?: ReactNode;
  updated?: string;
  image: string;
  crumbs?: { name: string; url: string }[];
  locale?: HjLocale;
  /** Leave room for the top-three cards that overlap the hero. */
  overlap?: boolean;
};

/**
 * Title, intro and date only. No row of check marks and no paragraph about how
 * the order was set; the commission disclosure is the strip above the photo.
 */
export function HjHero({ title, intro, updated, image, crumbs, locale = 'en', overlap = false }: HjHeroProps) {
  const t = HJ_LABELS[locale];
  return (
    <>
    <p className="border-b border-hj-line bg-hj-soft px-4 py-1.5 text-center text-[0.8rem] text-hj-slate">
      {t.disclosure}{' '}
      <SmartLink href="/advertising-disclosure/" className="font-bold underline underline-offset-2">{t.disclosureLink}</SmartLink>
    </p>
    <div className="relative isolate overflow-hidden bg-hj-navy text-white">
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[56%]" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className="h-full w-full object-cover object-[50%_35%]" loading="eager" fetchPriority="high" />
        <div className="absolute inset-0 bg-hj-navy/85 md:bg-transparent md:bg-gradient-to-r md:from-hj-navy md:via-hj-navy/30 md:via-45% md:to-transparent" />
      </div>
      <div className={`hj-wrap pb-6 pt-5 md:pt-6 ${overlap ? 'md:pb-[6.5rem]' : 'md:pb-10'}`}>
        <div className="md:max-w-[56%]">
          {crumbs && crumbs.length > 1 && (
            <nav aria-label="Breadcrumb" className="mb-2.5 hidden text-sm opacity-90 sm:block">
              <ol className="flex flex-wrap gap-x-2">
                {crumbs.map((c, i) => (
                  <li key={i} className="flex gap-x-2">
                    {i < crumbs.length - 1 ? <><SmartLink href={c.url} className="hover:underline">{c.name}</SmartLink><span aria-hidden="true">/</span></> : <span aria-current="page">{c.name}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem]">{title}</h1>
          {intro && <p className="mt-2 hidden max-w-xl text-base leading-snug text-white/90 sm:block sm:text-lg">{intro}</p>}
          {updated && <p className="mt-2.5 text-[0.82rem] text-white/90 sm:text-sm">{t.updated} {updated}</p>}
        </div>
      </div>
    </div>
    </>
  );
}

export function HjSideBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="hj-card border border-hj-line p-5 text-[0.95rem] leading-snug text-hj-slate">
      <h2 className="mb-3 text-[1.35rem] text-hj-navy">{title}</h2>
      {children}
    </section>
  );
}

export function HjLinkBox({ title, links }: { title: string; links: HjLink[] }) {
  if (!links.length) return null;
  return (
    <HjSideBox title={title}>
      <ul className="divide-y divide-hj-line">
        {links.map((l) => (
          <li key={l.href}>
            <SmartLink href={l.href} className="flex justify-between gap-3 py-2.5 font-bold text-hj-steel hover:underline">
              <span>{l.label}</span><Arrow className="mt-1 h-4 w-4" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </HjSideBox>
  );
}

export type HjListingProps = Omit<HjHeroProps, 'overlap'> & {
  cards: HjCard[];
  vertical: string;
  /** Label on the #1 card. `null` hides it. */
  topBadge?: string | null;
  /** Label per provider slug, for lists where the pick is not simply #1. */
  badges?: Record<string, string>;
  ctaLabel?: string;
  /** Rows shown before "Show more". `null` shows all. */
  visible?: number | null;
  /** Wording of the "show more" button. */
  moreLabel?: string;
  /** Section id for in-page links. */
  listId?: string;
  topThree?: boolean;
  /** What the ranking looks at; first three show in the side box. */
  criteria?: string[];
  guides?: { title: string; links: HjLink[] };
  /** Renders above the cards, e.g. a clarification notice. */
  notice?: ReactNode;
  /** Renders right under the cards. */
  after?: ReactNode;
};

const DEFAULT_CRITERIA = ['Published price and plan terms', 'Licensed clinician oversight', 'Shipping, refunds and cancellation'];

export function HjListing({
  cards,
  vertical,
  topBadge,
  badges = {},
  ctaLabel,
  visible,
  moreLabel,
  listId = 'providers',
  topThree = true,
  criteria = DEFAULT_CRITERIA,
  guides,
  notice,
  after,
  locale = 'en',
  ...hero
}: HjListingProps) {
  const t = HJ_LABELS[locale];
  const strip = topThree && cards.length > 1;
  const reviews = cards.filter((c) => c.reviewPath).slice(0, 6).map((c) => ({ href: c.reviewPath!, label: c.name }));
  return (
    <>
      <HjHero {...hero} locale={locale} overlap={strip} />
      {strip && (
        <div className="hj-wrap relative z-10 -mt-20 hidden md:block">
          <HjTopThree cards={cards} vertical={vertical} ctaLabel={ctaLabel} locale={locale} />
        </div>
      )}
      <div className="hj-wrap grid gap-8 pb-10 pt-5 md:pt-8 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
        <section id={listId} className="min-w-0 scroll-mt-20">
          {notice && <div className="mb-4">{notice}</div>}
          <HjRankedList visible={visible} moreLabel={moreLabel ?? t.showMore} fewerLabel={t.showFewer}>
            {cards.map((card) => (
              <HjProviderCard
                key={card.slug}
                card={card}
                vertical={vertical}
                badge={badges[card.slug] ?? (card.rank === 1 && cards.length > 1 ? (topBadge === undefined ? t.topPick : topBadge) : null)}
                ctaLabel={ctaLabel}
                locale={locale}
              />
            ))}
          </HjRankedList>
          {after}
        </section>
        <aside className="hidden space-y-5 lg:block">
          {locale === 'en' && (
            <HjSideBox title={t.howWeRank}>
              <ul className="space-y-2">
                {criteria.slice(0, 3).map((c) => <li key={c} className="flex gap-2"><Check className="mt-1 h-4 w-4 text-hj-steel" />{c}</li>)}
              </ul>
              <a href="#methodology" className="hj-btn-quiet mt-4 w-full">{t.method}</a>
            </HjSideBox>
          )}
          {guides && <HjLinkBox title={guides.title} links={guides.links.slice(0, 10)} />}
          {locale === 'en' && <HjLinkBox title="Provider reviews" links={reviews} />}
        </aside>
      </div>
    </>
  );
}

/** White reading column under the cards, with the page contents beside it. */
export function HjBody({ children, contents = [], contentsTitle = 'On this page' }: { children: ReactNode; contents?: HjLink[]; contentsTitle?: string }) {
  return (
    <div className="border-t border-hj-line bg-white">
      <div className="hj-wrap grid gap-14 py-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="hj-prose min-w-0 max-w-[46rem] space-y-10 sm:space-y-14">{children}</div>
        {contents.length > 1 && (
          <aside className="hidden lg:block">
            <nav aria-label={contentsTitle} className="hj-card sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto border border-hj-line p-6">
              <p className="hj-display text-xl text-hj-navy">{contentsTitle}</p>
              <ul className="mt-2 text-[0.95rem]">
                {contents.map((c) => <li key={c.href}><a href={c.href} className="block py-1.5 text-hj-steel hover:underline">{c.label}</a></li>)}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </div>
  );
}

export function HjSection({ id, title, children }: { id?: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="hj-h2">{title}</h2>
      {children}
    </section>
  );
}

export function HjFaqs({ items, title }: { items: { q: string; a: string }[]; title: string }) {
  if (!items.length) return null;
  return (
    <HjSection id="faq" title={title}>
      <div className="hj-card mt-6 divide-y divide-hj-line border border-hj-line px-5 sm:px-7">
        {items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-hj-navy [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="text-xl leading-none text-hj-steel transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 leading-relaxed text-hj-ink/90">{f.a}</p>
          </details>
        ))}
      </div>
    </HjSection>
  );
}

/**
 * Row-and-column facts written out as a list. Replaces every comparison table
 * in the guides: nothing scrolls sideways and nothing repeats the cards.
 */
export function HjFacts({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return (
    <ul className="mt-4 divide-y divide-hj-line border-y border-hj-line">
      {rows.map((row, i) => (
        <li key={i} className="py-3.5">
          <p className="font-bold text-hj-navy">{row[0]}</p>
          <dl className="mt-1 space-y-0.5 text-[0.98rem] leading-relaxed text-hj-ink/90">
            {row.slice(1).map((cell, j) => (
              <div key={j}>
                <dt className="inline font-bold text-hj-slate">{headers[j + 1]}: </dt>
                <dd className="inline">{cell}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

export function HjLinks({ title, links }: { title: string; links: HjLink[] }) {
  if (!links.length) return null;
  return (
    <section>
      <h2 className="hj-h2">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <SmartLink href={l.href} className="hj-card flex h-full items-start justify-between gap-3 border border-hj-line p-4 font-bold text-hj-steel transition-shadow hover:shadow-hj-lift">
              <span>{l.label}</span><Arrow className="mt-1 h-4 w-4" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
