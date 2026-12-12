import type { Metadata } from 'next';
import { generateBaseMetadata } from '@/lib/seo-schema';
import DomainInquiryForm from '@/components/DomainInquiryForm';

export const metadata: Metadata = generateBaseMetadata({
  title: 'Buy This Domain | Glutathione.net Is For Sale',
  description:
    'Glutathione.net is for sale. Contact us to discuss pricing and payment options.',
  canonical: '/buy-this-domain',
});

const CONTACT_EMAIL = 'glutathione@exploretreatments.com';
const contactMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Glutathione.net: Domain Inquiry')}`;

const HIGHLIGHTS = [
  'Exact-match .net for "glutathione", a widely searched wellness and longevity ingredient',
  'Short, memorable, easy to spell, and works for a brand, clinic, supplement line, or content site',
  'Ships with a live comparison site that already covers injections, nasal sprays and patches',
  'Secure, professional domain transfer once terms are agreed',
];

export default function BuyThisDomainPage() {
  return (
    <div className="container-shell py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">Premium domain for sale</p>
          <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Glutathione<span className="text-primary-600">.net</span> is for sale
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-700">
            Interested in this domain? Email us and we can discuss it.
          </p>
        </div>

        <div className="mt-10">
          <section
            aria-labelledby="contact-heading"
            className="mx-auto flex max-w-xl flex-col rounded-2xl border-2 border-primary-600 bg-white p-6 text-center shadow-md"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">Let&apos;s talk</p>
            <h2 id="contact-heading" className="mt-1 text-xl font-bold text-neutral-900">
              Contact Us About This Domain
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              Email us and we can discuss pricing, payment options, and next steps.
            </p>
            <a
              href={contactMailto}
              className="mt-6 block rounded-lg bg-primary-600 px-5 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-300"
            >
              Email Us
            </a>
          </section>
        </div>

        <section aria-labelledby="why-heading" className="mt-12">
          <h2 id="why-heading" className="text-xl font-bold text-neutral-900">
            Why Glutathione.net
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
            {HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="inquiry-heading" className="mt-12">
          <h2 id="inquiry-heading" className="text-xl font-bold text-neutral-900">
            Questions or an offer?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Send us a message and we&apos;ll reply by email.
          </p>
          <div className="mt-5">
            <DomainInquiryForm />
          </div>
        </section>

        <p className="mt-10 text-xs leading-relaxed text-neutral-500">
          Pricing, payment terms and transfer details are arranged by email.
        </p>
      </div>
    </div>
  );
}
