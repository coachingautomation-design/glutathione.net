import type { ReactNode } from 'react';
import SmartLink from '@/components/SmartLink';
import { ED_HEADING, ED_CTA, ED_TEXT } from './theme';

/**
 * Building blocks for the long-form guide section of an ED hub page.
 *
 * `/best-ed-providers/` had this markup inline. Every other ED hub needs the
 * same section — different words, same page — so the styling lives here and the
 * pages supply only copy. That is what stops nine ED pages from slowly drifting
 * into nine different-looking guides.
 *
 * All of these are server components: no state, no hooks, no `use client`.
 */

/** "What is on this page" jump list that opens the guide. */
export function EdGuideContents({ items }: { items: { href: string; label: string }[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Guide contents" className="mt-4 bg-white p-4" style={{ border: '1px solid #e5e7eb', borderRadius: 2 }}>
      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: ED_HEADING }}>
        What is on this page
      </p>
      <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href} className="flex items-start gap-2 text-sm">
            <span className="mt-2 h-1 w-1 flex-none rounded-full" style={{ backgroundColor: ED_CTA }} aria-hidden="true" />
            <a href={item.href} className="font-medium underline underline-offset-2 hover:opacity-80" style={{ color: ED_HEADING }}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Section heading inside the guide. Pass `id` when it is a contents target. */
export function EdGuideHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 {...(id ? { id } : {})} className={id ? 'mt-8 scroll-mt-16' : 'mt-7'} style={{ fontSize: 20, fontWeight: 600, color: ED_HEADING }}>
      {children}
    </h3>
  );
}

/** Body paragraph. `first` tightens the gap under a heading. */
export function EdGuideText({ children, first = false }: { children: ReactNode; first?: boolean }) {
  return (
    <p className={first ? 'mt-2 leading-relaxed' : 'mt-3 leading-relaxed'} style={{ fontSize: 22, color: ED_TEXT }}>
      {children}
    </p>
  );
}

/** Bulleted list, one or two columns. */
export function EdGuideList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`mt-3 grid gap-2 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[22px] leading-snug text-neutral-700">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ backgroundColor: ED_CTA }} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Grid of bordered cards — the "causes" and "treatment options" pattern. */
export function EdGuideCards({
  items,
  columns = 3,
}: {
  items: { title: string; note?: string; body?: string; points?: string[] }[];
  columns?: 1 | 2 | 3;
}) {
  const grid = columns === 3 ? 'md:grid-cols-3' : columns === 2 ? 'md:grid-cols-2' : '';
  return (
    <div className={`mt-4 grid gap-4 ${grid}`}>
      {items.map((item) => (
        <div key={item.title} className="bg-white p-4 sm:p-5" style={{ border: '1px solid #e5e7eb', borderRadius: 2 }}>
          <h4 className="text-base font-bold" style={{ color: ED_HEADING }}>
            {item.title}
          </h4>
          {item.note && <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">{item.note}</p>}
          {item.body && <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700">{item.body}</p>}
          {item.points && item.points.length > 0 && (
            <ul className="mt-2.5 space-y-1.5">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm leading-snug text-neutral-700">
                  <span className="mt-1.5 h-1 w-1 flex-none rounded-full" style={{ backgroundColor: ED_CTA }} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

/** Row-and-column facts written out as a list. Guides carry no comparison tables. */
export function EdGuideTable({ headers, rows }: { headers: string[]; rows: string[][]; minWidth?: string }) {
  return (
    <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
      {rows.map((row) => (
        <li key={row[0]} className="py-3">
          <p className="text-sm font-bold" style={{ color: ED_HEADING }}>{row[0]}</p>
          {row.slice(1).map((cell, index) => (
            <p key={index} className="text-sm text-neutral-700">
              <span className="font-semibold">{headers[index + 1]}: </span>
              {cell}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

/** Safety / caveat box. Amber is the "read this before you buy" tone. */
export function EdGuideCallout({
  title,
  children,
  tone = 'amber',
}: {
  title: string;
  children: ReactNode;
  tone?: 'amber' | 'neutral';
}) {
  if (tone === 'neutral') {
    return (
      <div className="mt-6 bg-white p-5" style={{ border: '1px solid #e5e7eb', borderRadius: 2 }}>
        <h3 className="text-base font-bold text-neutral-900">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{children}</p>
      </div>
    );
  }
  return (
    <div className="mt-6 border border-amber-200 bg-amber-50 p-5" style={{ borderRadius: 2 }}>
      <h3 className="text-base font-bold text-amber-900">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-amber-900/90">{children}</p>
    </div>
  );
}

/** Inline on-site link — SmartLink, so stored ad params survive the hop. */
export function EdGuideLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className="font-semibold underline underline-offset-2" style={{ color: ED_HEADING }}>
      {children}
    </SmartLink>
  );
}

/**
 * Outbound link to an authority source (FDA, NIH, CDC). Deliberately a plain
 * anchor: these are citations, not affiliate links, and must never be routed
 * through `OutboundLink`.
 */
export function EdAuthorityLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold underline underline-offset-2"
      style={{ color: ED_HEADING }}
    >
      {children}
    </a>
  );
}
