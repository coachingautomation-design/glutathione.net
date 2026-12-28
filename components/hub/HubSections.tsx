import SmartLink from '@/components/SmartLink';

/**
 * Methodology and disclosure bands at the foot of each landing page — the top of
 * bestdebtoptions.com's footer ("How We Rate", "How We Make Money"), plus the
 * byline and medical disclaimer this site needs.
 */

export const AFFILIATE_DISCLOSURE =
  'Glutathione.net may receive compensation when readers visit or purchase through links on this page. This does not increase the cost to the reader. Provider rankings are based on our published evaluation criteria, including pricing, transparency, treatment access, support and overall value.';

const MEDICAL_DISCLAIMER =
  'The information on Glutathione.net is provided for educational and comparison purposes only. It is not medical advice and does not replace consultation with a qualified healthcare professional. Glutathione therapy requires evaluation by a licensed clinician, and a prescription is not guaranteed. Compounded medications are not FDA-approved, and treatment availability varies by state and provider.';

const DEFAULT_CRITERIA = [
  { title: 'Pricing & transparency', body: 'whether the entry price and the renewal price are both published before intake, and whether consultation and shipping sit inside them' },
  { title: 'Clinical oversight', body: 'a licensed clinician reviews every intake, and is reachable again when a dose needs to change' },
  { title: 'Formats & dosing', body: 'which delivery routes a provider can prescribe, and whether the dose and supply are stated up front' },
  { title: 'Access & convenience', body: 'state availability, shipping speed and cost, and how easy it is to pause or cancel' },
];

export function HubFooterBands({ criteria = DEFAULT_CRITERIA }: { criteria?: { title: string; body: string }[] }) {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  return (
    <section id="methodology" className="scroll-mt-24">
      <h2 className="hj-h2">How We Rank Providers</h2>
      <p className="mt-4">Our editors score every provider on Glutathione.net using the same criteria, then rank them by their combined score:</p>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {criteria.map((c) => (
          <li key={c.title}>
            <strong>{c.title}</strong> - {c.body}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        We use only figures a provider publishes on its own site; numbers we cannot verify are shown as “not
        published”. These are editorial scores, not customer ratings, and rankings are never paid placement. Lists show
        at most five providers.
      </p>
      <p className="mt-4 text-[0.95rem] text-hj-slate">
        By the <strong>Glutathione.net Editorial Team</strong> (independent, non-clinical provider research) · Last updated{' '}
        {lastUpdated}.{' '}
        <SmartLink href="/about/" className="font-bold underline">
          About us →
        </SmartLink>
      </p>
      <div className="mt-6 space-y-4 rounded-xl bg-hj-soft p-5 text-[0.92rem] leading-relaxed text-hj-slate">
        <div>
          <h3 className="hj-sans text-hj-navy">How We Make Money</h3>
          <p className="mt-1">
            {AFFILIATE_DISCLOSURE}{' '}
            <SmartLink href="/advertising-disclosure/" className="underline">
              Read our advertising disclosure.
            </SmartLink>
          </p>
        </div>
        <div>
          <h3 className="hj-sans text-hj-navy">Medical Disclaimer</h3>
          <p className="mt-1">{MEDICAL_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
