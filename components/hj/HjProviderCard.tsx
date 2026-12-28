import OutboundLink from '@/components/OutboundLink';
import SmartLink from '@/components/SmartLink';
import { Alert, Arrow, Award, Check, Chevron, Tag } from './icons';
import { HJ_LABELS, hjScore, hjScoreWord } from './labels';
import type { HjCard, HjLocale, HjPlacement } from './types';

/**
 * The His Health Journey provider cards. The affiliate button's hit area is
 * stretched over the whole card (`hj-card-link` in globals.css), so a click
 * anywhere opens the provider through one `OutboundLink`: ad params and
 * analytics fire once, with no nested links and no click handlers. Controls
 * that must keep their own click (review link, details) carry `z-10`.
 *
 * The button must not get `position`, `transform` or `filter`: any of them
 * would shrink the stretched area back to the button.
 */

function Logo({ card }: { card: HjCard }) {
  return (
    <span className="flex h-10 min-w-0 items-center">
      {card.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.logoUrl} alt="" className="h-10 w-[9.5rem] max-w-full object-contain object-left" loading={card.rank && card.rank <= 3 ? 'eager' : 'lazy'} />
      ) : (
        <span className="text-xl font-bold leading-tight tracking-tight text-hj-navy" aria-hidden="true">{card.logoText || card.name}</span>
      )}
    </span>
  );
}

export function HjVisit({
  card,
  vertical,
  placement = 'card',
  label,
  locale = 'en',
  stretch = true,
  className = 'w-full',
}: {
  card: HjCard;
  vertical: string;
  placement?: HjPlacement;
  label?: string;
  locale?: HjLocale;
  /** Stretch the link over the nearest `relative` ancestor. */
  stretch?: boolean;
  className?: string;
}) {
  const t = HJ_LABELS[locale];
  if (card.unavailable) {
    return <span className={`inline-flex min-h-11 items-center justify-center rounded-md bg-hj-soft px-4 py-2 text-center font-bold text-hj-slate ${className}`}>{t.unavailable}</span>;
  }
  const text = label ?? t.visit;
  return (
    <OutboundLink
      href={card.affiliateUrl}
      payload={{ vertical, provider: card.name, providerSlug: card.slug, placement, rank: card.rank ?? null }}
      ariaLabel={`${text}: ${card.name}`}
      className={`hj-btn-gold ${stretch ? 'hj-card-link' : ''} ${className}`}
    >
      {text}
      <Arrow />
    </OutboundLink>
  );
}

function ScoreLine({ rating, locale }: { rating: number; locale: HjLocale }) {
  return (
    <p className="flex items-center justify-end gap-2 md:justify-center">
      <span className="text-right text-[0.82rem] font-bold leading-tight text-hj-steel">{hjScoreWord(rating, locale)}</span>
      <span className="text-[1.75rem] font-bold leading-none text-hj-navy">
        {hjScore(rating)}
        <span className="sr-only"> {HJ_LABELS[locale].outOf}</span>
      </span>
    </p>
  );
}

function PointBox({ title, items, tone }: { title: string; items: string[]; tone: 'good' | 'check' }) {
  const Icon = tone === 'good' ? Check : Alert;
  return (
    <div className={`rounded-xl p-4 ${tone === 'good' ? 'bg-hj-soft' : 'bg-hj-goldSoft'}`}>
      <p className="font-bold text-hj-navy">{title}</p>
      <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-snug">
        {items.map((x) => (
          <li key={x} className="flex gap-2">
            <Icon className={`mt-0.5 h-4 w-4 ${tone === 'good' ? 'text-hj-steel' : 'text-hj-goldInk'}`} strokeWidth={2.5} />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HjProviderCard({
  card,
  vertical,
  badge,
  placement = 'card',
  ctaLabel,
  locale = 'en',
  anchorId = card.slug,
}: {
  card: HjCard;
  vertical: string;
  /** Short label at the right of the name bar. */
  badge?: string | null;
  placement?: HjPlacement;
  ctaLabel?: string;
  locale?: HjLocale;
  /** Element id for in-page links; `null` for a repeat of a card already on the page. */
  anchorId?: string | null;
}) {
  const t = HJ_LABELS[locale];
  const top = card.rank === 1;
  const strengths = card.pros?.length ? card.pros : card.points;
  const facts = [
    [t.bestFor, card.bestFor],
    [t.offers, card.about],
    [t.price, card.price],
    [t.votes, card.votes?.toLocaleString(locale === 'fr' ? 'fr-CA' : 'en-US')],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <article id={anchorId ?? undefined} aria-label={card.name} className="hj-card relative scroll-mt-24 overflow-hidden border border-hj-line transition-shadow hover:shadow-hj-lift">
      <div className={`flex items-stretch text-[0.95rem] ${top ? 'bg-hj-navy text-white' : 'bg-hj-soft text-hj-navy'}`}>
        {card.rank !== undefined && (
          <p className={`grid w-12 shrink-0 place-items-center font-bold ${top ? 'bg-hj-gold text-hj-navy' : 'bg-hj-navy text-white'}`}>
            <span><span className="sr-only">{t.position} </span>#{card.rank}</span>
          </p>
        )}
        <h3 className="hj-sans grow px-3.5 py-1.5 font-bold sm:px-4">{card.name}</h3>
        {badge && (
          <p className="flex shrink-0 items-center gap-1.5 px-3.5 text-[0.82rem] font-bold">
            <Award className="h-4 w-4 text-hj-gold" />
            {badge}
          </p>
        )}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2.5 p-3.5 sm:px-5 md:grid-cols-[10.5rem_minmax(0,1fr)_10.5rem] md:gap-x-6 md:py-4">
        <Logo card={card} />

        <div className="order-3 col-span-2 min-w-0 md:order-none md:col-span-1">
          <p className="text-[1.05rem] font-bold leading-snug text-hj-navy md:text-[1.12rem]">{card.headline}</p>
          <ul className="mt-2 space-y-1 text-[0.95rem] leading-snug">
            {card.price && (
              <li className="flex gap-2 font-bold text-hj-steel"><Tag className="mt-0.5 h-4 w-4" />{card.price}</li>
            )}
            {card.points.filter((p) => p !== card.headline).slice(0, 3).map((p, i) => (
              <li key={p} className={`gap-2 text-hj-slate ${i === 2 ? 'hidden md:flex' : 'flex'}`}>
                <Check className="mt-0.5 h-4 w-4 text-hj-steel" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {card.promoCode && <p className="mt-2 text-[0.92rem] text-hj-navy">{t.code} <strong>{card.promoCode}</strong></p>}
          {card.note && <p className="mt-2 text-[0.8rem] leading-snug text-hj-slate">{card.note}</p>}
        </div>

        {card.rating !== undefined && <div className="md:hidden"><ScoreLine rating={card.rating} locale={locale} /></div>}
        <div className="order-4 col-span-2 grid grid-cols-2 gap-2.5 md:order-none md:col-span-1 md:grid-cols-1 md:gap-1.5 md:text-center">
          {card.rating !== undefined && <div className="hidden md:block"><ScoreLine rating={card.rating} locale={locale} /></div>}
          <HjVisit card={card} vertical={vertical} placement={placement} label={ctaLabel} locale={locale} className={`w-full ${card.reviewPath ? '' : 'col-span-2 md:col-span-1'}`} />
          {card.reviewPath && (
            <SmartLink href={card.reviewPath} className="relative z-10 inline-flex min-h-11 items-center justify-center rounded-md border border-hj-navy/30 font-bold text-hj-navy hover:border-hj-navy md:min-h-7 md:border-0 md:text-[0.92rem] md:text-hj-steel md:underline md:underline-offset-4">
              {t.review}
              <span className="sr-only">: {card.name}</span>
            </SmartLink>
          )}
        </div>
      </div>

      <details className="group relative z-10 border-t border-hj-line bg-white">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 bg-hj-mist px-5 py-1 text-center text-[0.92rem] font-bold text-hj-steel transition-colors hover:bg-hj-soft hover:text-hj-navy md:min-h-9 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">{card.cons?.length ? t.details : t.more}</span>
          <span className="hidden group-open:inline">{t.hide}</span>
          <span className="sr-only">: {card.name}</span>
          <Chevron className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mx-auto max-w-4xl space-y-5 px-4 py-5 text-hj-ink sm:px-8 sm:py-7">
          {facts.length > 0 && (
            <dl className="space-y-1.5 leading-snug">
              {facts.map(([k, v]) => (
                <div key={k}><dt className="inline font-bold">{k}: </dt><dd className="inline">{v}</dd></div>
              ))}
            </dl>
          )}
          <div className={`grid gap-3 sm:gap-4 ${card.cons?.length ? 'sm:grid-cols-2' : ''}`}>
            {strengths.length > 0 && <PointBox title={t.standsOut} items={strengths} tone="good" />}
            {card.cons && card.cons.length > 0 && <PointBox title={t.check} items={card.cons} tone="check" />}
          </div>
          {card.secondary && !card.unavailable && (
            <OutboundLink
              href={card.secondary.url}
              payload={{ vertical, provider: card.name, providerSlug: card.slug, placement, rank: card.rank ?? null }}
              className="hj-btn-quiet w-full"
            >
              {card.secondary.label}
              <Arrow />
            </OutboundLink>
          )}
        </div>
      </details>
    </article>
  );
}

/** The first three in the list, pulled up over the hero on larger screens. */
export function HjTopThree({ cards, vertical, ctaLabel, locale = 'en' }: { cards: HjCard[]; vertical: string; ctaLabel?: string; locale?: HjLocale }) {
  const top = cards.slice(0, 3);
  if (top.length < 2) return null;
  return (
    <ol className={`grid gap-4 ${top.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`} aria-label={HJ_LABELS[locale].topThree}>
      {top.map((card) => (
        <li key={card.slug} className="hj-card relative flex flex-col border border-hj-line p-4 transition-shadow hover:shadow-hj-lift lg:p-5">
          <div className="flex items-center justify-between gap-3">
            <Logo card={card} />
            <span className="sr-only">{card.name}</span>
            {card.rating !== undefined && (
              <p className="shrink-0 text-right">
                <span className="block text-2xl font-bold leading-none text-hj-navy">{hjScore(card.rating)}</span>
                <span className="mt-1 block text-xs font-bold text-hj-steel">{hjScoreWord(card.rating, locale)}</span>
              </p>
            )}
          </div>
          <p className="mb-3 mt-2 line-clamp-2 text-[0.92rem] leading-snug text-hj-slate">{card.headline}</p>
          <HjVisit card={card} vertical={vertical} placement="hero" label={ctaLabel} locale={locale} className="mt-auto w-full" />
        </li>
      ))}
    </ol>
  );
}
