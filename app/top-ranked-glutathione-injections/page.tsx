import {
  GuideCallout,
  GuideCardLabel,
  GuideCard,
  GuideContents,
  GuideHeading,
  GuideLink,
  GuideList,
  GuideNote,
  GuideFacts,
  GuideText,
} from '@/components/hub/HubGuide';
import { HubPage } from '@/components/hub/HubPage';
import { scoreWording } from '@/components/hub/theme';
import { factsFor, injectionProviders } from '@/data/providers/glutathione-facts';
import { hubProvidersFromProviders } from '@/data/providers/hub-cards';
import { generateBaseMetadata } from '@/lib/seo-schema';

/**
 * /top-ranked-glutathione-injections/ — injection providers strictly by
 * editorial score, with the scoring explained: what each criterion looks at,
 * and the standout and trade-off behind every provider's position.
 */

const VERTICAL_SLUG = 'glutathione-injections-top-ranked';
const CANONICAL = '/top-ranked-glutathione-injections/';
const META_TITLE = 'Top Ranked Glutathione Injections (2026): Scores Explained';
const META_DESCRIPTION =
  'Top ranked glutathione injection providers for 2026, scored on pricing transparency, clinical oversight, dosing and convenience, with the reason behind every position.';

export async function generateMetadata() {
  return generateBaseMetadata({ title: META_TITLE, description: META_DESCRIPTION, canonical: CANONICAL });
}

const ranked = [...injectionProviders].sort((a, b) => b.rating - a.rating);

/** Why each provider sits where it does: its standout, then its trade-off. */
const REASONS: Record<string, { standout: string; tradeOff: string }> = {
  embody: {
    standout: '$49 first month, then $99, with 200–2,000mg dosing',
    tradeOff: 'Winter Sale pricing; regularly $149/month',
  },
  agelessrx: {
    standout: 'Most established platform (220,000+ customers), three formats',
    tradeOff: '$99 starting price applies to the 3-month plan',
  },
  readyrx: {
    standout: '$99/month locked in, up to $80 off today',
    tradeOff: 'Holiday Offer is limited-time',
  },
  system: {
    standout: '2000mg monthly supply with supplies included, $59 first month on 6-month plan',
    tradeOff: 'Renews higher: $133/month, or $679 per 6 months',
  },
  rugiet: {
    standout: 'Consult, meds and unlimited follow-ups in one $149/month price',
    tradeOff: 'Highest monthly price among the injections ranked here',
  },
};

const POSITIONING: Record<string, string> = Object.fromEntries(
  ranked.map((p) => [p.slug, `${p.rating.toFixed(2)} · ${scoreWording(p.rating)}`])
);

const FAQS = [
  {
    q: 'Which glutathione injection provider is ranked #1?',
    a: `Embody, with an editorial score of ${ranked[0].rating.toFixed(2)}. Its Winter Sale opens at $49, then $99/month, with personalised dosing from 200mg to 2,000mg, free 1–2 day shipping and no membership fees. AgelessRx follows as the most established platform, with three formats.`,
  },
  {
    q: 'How are glutathione injection providers ranked?',
    a: 'On a documentary review of what each provider publishes: pricing and transparency, clinical oversight, formats and dosing, and access and convenience. We do not run clinical trials, test medication or collect patient outcome data, so the scores are editorial, not clinical ratings.',
  },
  {
    q: 'Are the rankings paid for?',
    a: 'No. We may earn a commission when a reader clicks through and buys, at no extra cost to them, but placement is set by our editorial scoring, not by payment.',
  },
  {
    q: 'Why is the cheapest provider not ranked first?',
    a: 'Price is one criterion of four. Embody ranks first and also has the lowest standard first month, but the order below it weighs clinical oversight, formats and convenience alongside price.',
  },
  {
    q: 'How often are the rankings updated?',
    a: 'We re-check published prices and terms regularly and update the page when they change. Always confirm the current price and terms on the provider’s own site before you buy.',
  },
];

export default function TopRankedGlutathioneInjectionsPage() {
  const providers = hubProvidersFromProviders(ranked, {
    reviewVertical: VERTICAL_SLUG,
    positioning: POSITIONING,
    fallbackBestFor: 'Top ranked glutathione injections',
  });

  return (
    <HubPage
      vertical={VERTICAL_SLUG}
      canonical={CANONICAL}
      metaTitle={META_TITLE}
      metaDescription={META_DESCRIPTION}
      heading="Top Ranked Glutathione Injections"
      providers={providers}
      topBadge="Top Ranked"
      faqs={FAQS}
      faqHeading="Glutathione Ranking FAQs"
      schema={{
        medicalCondition: 'Glutathione Injection Therapy',
        breadcrumbName: 'Top Ranked Glutathione Injections',
        itemListName: 'Top Ranked Glutathione Injection Providers',
        itemListDescription: 'Online glutathione injection providers ranked by editorial score',
      }}
      guide={{
        heading: 'How We Rank Glutathione Injection Providers',
        children: (
          <>
            <GuideContents
              items={[
                { href: '#scores', label: 'The scores, provider by provider' },
                { href: '#criteria', label: 'The four criteria' },
                { href: '#top-three', label: 'What separates the top three' },
                { href: '#rest', label: 'The rest of the list' },
                { href: '#limits', label: 'What a score can and cannot tell you' },
              ]}
            />

            <GuideHeading id="scores">The scores, provider by provider</GuideHeading>
            <GuideFacts
              headers={['Provider', 'Score', 'Standout', 'Trade-off']}
              rows={ranked.map((p, i) => [
                `${i + 1}. ${p.name}`,
                `${p.rating.toFixed(2)} (${scoreWording(p.rating)})`,
                REASONS[p.slug]?.standout ?? '',
                REASONS[p.slug]?.tradeOff ?? factsFor(p.slug).watchOut,
              ])}
            />

            <GuideHeading id="criteria">The four criteria</GuideHeading>
            <GuideList
              items={[
                { title: 'Pricing & transparency', body: 'Whether the entry price and the renewal price are both published before intake, and whether the consultation and shipping sit inside them.' },
                { title: 'Clinical oversight', body: 'A licensed clinician reviews every intake before anything ships, and is reachable again when a dose needs to change.' },
                { title: 'Formats & dosing', body: 'Whether the dose or monthly supply is stated up front, and whether the provider can move you to another format later.' },
                { title: 'Access & convenience', body: 'State availability, shipping speed and cost, signup time, and how easy it is to pause or cancel.' },
              ]}
            />

            <GuideCardLabel>Highest ranked</GuideCardLabel>
            <GuideCard provider={providers[0]} vertical={VERTICAL_SLUG} />

            <GuideHeading id="top-three">What separates the top three</GuideHeading>
            <GuideText>
              Embody, AgelessRx and ReadyRx all score above 9.7, and each earns it differently. Embody leads with a $49
              Winter Sale first month, then $99, and a dose set between 200mg and 2,000mg. AgelessRx is the most
              established name here, with 220,000+ customers and the only lineup that runs from a weekly injection to a
              nasal spray and a patch. ReadyRx locks in $99/month, with up to $80 off today and free 1–2 day shipping.
            </GuideText>

            <GuideHeading id="rest">The rest of the list</GuideHeading>
            <GuideText>
              System and Rugiet complete the list. System ships a 2000mg monthly supply with injection supplies, from $59
              for the first month on its 6-month plan. Rugiet is a flat $149/month with the consultation, medication and
              unlimited follow-ups included.
            </GuideText>
            <GuideNote title="Ranking by price instead?">
              See the <GuideLink href="/cheapest-glutathione-injections/">cheapest glutathione injections</GuideLink> for
              the lowest first month, or{' '}
              <GuideLink href="/affordable-glutathione-injections/">affordable glutathione injections</GuideLink> for the
              lowest six-month cost.
            </GuideNote>

            <GuideHeading id="limits">What a score can and cannot tell you</GuideHeading>
            <GuideText>
              Our scores reflect a provider&apos;s published pricing, terms and process. They are not clinical ratings and
              do not measure how well glutathione will work for you; nobody can promise that, and no provider here
              should. Whether glutathione is appropriate for you is a question for a licensed clinician with your full
              medical history.
            </GuideText>

            <GuideCallout title="Before you start treatment">
              Glutathione injections are compounded medications, not FDA-approved finished products, and are not approved
              to treat, cure or prevent any disease. Consult a licensed clinician first, particularly if you are pregnant
              or breastfeeding, managing a chronic condition, or taking medication that affects liver metabolism.
            </GuideCallout>
          </>
        ),
      }}
    />
  );
}
