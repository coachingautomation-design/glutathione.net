import type { ReactNode } from 'react';
import { PageEvent } from '@/components/tracking/PageEvent';
import type { EdHubProvider } from '@/components/ed/types';
import { HjBody, HjFaqs, HjLinks, HjListing, HjPage, HjSection } from '@/components/hj/HjPage';
import { cardFromEd } from '@/components/hj/adapters';
import {
  generateMedicalWebPageSchema,
  generateItemListSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  SITE_CONFIG,
} from '@/lib/seo-schema';
import { HubFooterBands } from './HubSections';
import { HubStickyCta } from './HubStickyCta';

/**
 * The landing-page template, in the His Health Journey comparison design
 * (`components/hj`). Pages supply copy and a roster, never layout:
 *
 *   1. Disclosure strip and photo hero (H1, intro, updated date)
 *   2. Top three, then up to five ranked cards; a card is one affiliate link
 *   3. "Which option is right for me", the guide, reviews and FAQs
 *   4. "How we rank", "How we make money" and the medical disclaimer
 *
 * No comparison table anywhere under the cards. The previous EdHubPage template
 * is frozen under app/v1 for the -v1 URLs.
 */

export type HubPageProps = {
  /** Tracking vertical for every affiliate payload on the page. */
  vertical: string;
  /** Canonical path with leading and trailing slash, for schema URLs. */
  canonical: string;
  metaTitle: string;
  metaDescription: string;
  /** H1. Defaults to `metaTitle`. */
  heading?: string;

  /** Already ordered; rank is the position in this array. */
  providers: EdHubProvider[];
  /** Badge on the #1 card and flashcard, e.g. "Lowest Price". */
  topBadge?: string;

  /** "Which option is right for me?" cards. */
  options?: {
    heading: string;
    intro: string;
    items: { name: string; body: string; onPage?: string }[];
    callout?: { heading: string; body: string };
  } | null;

  /** Long-form guide; the body uses the primitives in HubGuide. */
  guide?: {
    heading: string;
    children: ReactNode;
    moreGuides?: { href: string; label: string }[];
  } | null;

  faqs: { q: string; a: string }[];
  faqHeading?: string;


  schema?: {
    medicalCondition?: string;
    breadcrumbName?: string;
    itemListName?: string;
    itemListDescription?: string;
  };
};

/** Every landing page, for the "more guides" grid and the footer. */
export const HUB_PAGES = [
  { href: '/', label: 'Best Glutathione Injections 2026' },
  { href: '/best-glutathione-injections/', label: 'Best Glutathione Injections' },
  { href: '/top-ranked-glutathione-injections/', label: 'Top Ranked Glutathione Injections' },
  { href: '/affordable-glutathione-injections/', label: 'Affordable Glutathione Injections' },
  { href: '/cheapest-glutathione-injections/', label: 'Cheapest Glutathione Injections' },
  { href: '/best-sites-to-get-glutathione-injections/', label: 'Best Sites to Get Glutathione Injections' },
  { href: '/best-glutathione-nasal-spray/', label: 'Best Glutathione Nasal Spray' },
  { href: '/best-glutathione-patch/', label: 'Best Glutathione Patch Providers' },
];

export function HubPage({
  vertical,
  canonical,
  metaTitle,
  metaDescription,
  heading,
  providers,
  topBadge = 'Best Overall',
  options,
  guide,
  faqs,
  faqHeading = 'Frequently Asked Questions',
  schema,
}: HubPageProps) {
  const h1 = heading ?? metaTitle;
  const topPick = providers[0];
  const url = `${SITE_CONFIG.domain}${canonical}`;
  const cards = providers.map(cardFromEd);
  const updated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const schemas = [
    generateMedicalWebPageSchema({ name: metaTitle, description: metaDescription, url, medicalCondition: schema?.medicalCondition }),
    generateBreadcrumbSchema([
      { name: 'Home', url: SITE_CONFIG.domain },
      ...(canonical === '/' ? [] : [{ name: schema?.breadcrumbName ?? h1, url }]),
    ]),
    generateItemListSchema({
      name: schema?.itemListName ?? metaTitle,
      description: schema?.itemListDescription ?? metaDescription,
      items: providers.map((provider) => ({ name: provider.name, position: provider.rank })),
    }),
    generateFAQSchema(faqs.map(({ q, a }) => ({ question: q, answer: a }))),
  ];

  const reviews = providers.filter((p) => p.reviewPath);
  const moreGuides = (guide?.moreGuides ?? HUB_PAGES).filter((link) => link.href !== canonical);

  return (
    <HjPage>
      <PageEvent eventName="vertical_page_viewed" payload={{ vertical }} />

      <div id="hero-section">
        <HjListing
          title={h1}
          intro={metaDescription}
          updated={updated}
          image="/images/hub/peptides.webp"
          crumbs={canonical === '/' ? undefined : [{ name: 'Home', url: '/' }, { name: schema?.breadcrumbName ?? h1, url: canonical }]}
          vertical={vertical}
          cards={cards}
          topBadge={topBadge}
          visible={null}
          listId="rankings"
          criteria={['Published price and plan terms', 'Licensed clinician oversight', 'Formats, dosing and access']}
          guides={{ title: 'More guides', links: moreGuides }}
        />
      </div>

      <HjBody>
        {options && (
          <HjSection id="options" title={options.heading}>
            <p className="mt-4">{options.intro}</p>
            <div className="mt-6 space-y-6">
              {options.items.map((item) => (
                <div key={item.name}>
                  <h3 className="text-[1.45rem] leading-snug text-hj-navy">{item.name}</h3>
                  <p className="mt-2">{item.body}</p>
                  {item.onPage && (
                    <p className="mt-2 text-[0.98rem] text-hj-slate">
                      <strong>On this page:</strong> {item.onPage}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {options.callout && (
              <div className="mt-6 rounded-xl bg-hj-goldSoft p-5">
                <h3 className="hj-sans text-hj-navy">{options.callout.heading}</h3>
                <p className="mt-2">{options.callout.body}</p>
              </div>
            )}
          </HjSection>
        )}

        {guide && (
          <HjSection id="education" title={guide.heading}>
            <div className="mt-4">{guide.children}</div>
          </HjSection>
        )}

        <HjFaqs items={faqs} title={faqHeading} />
        <HjLinks
          title="Provider Reviews"
          links={reviews.map((p) => ({ href: p.reviewPath!, label: `${p.name} Review` }))}
        />
        <HjLinks title="Keep Reading" links={moreGuides} />
        <HubFooterBands />
      </HjBody>

      {topPick && <HubStickyCta provider={topPick} vertical={vertical} />}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
    </HjPage>
  );
}
