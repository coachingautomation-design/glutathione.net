'use client';

import { Children, useState, type ReactNode } from 'react';
import { Chevron } from './icons';

/**
 * Ranked rows with an in-place "show more". Collapsed rows stay in the HTML
 * (hidden), so crawlers and the ItemList schema still see the whole list.
 */
export function HjRankedList({ children, visible = 10, moreLabel, fewerLabel }: { children: ReactNode; /** `null` shows every row. */ visible?: number | null; moreLabel: string; fewerLabel: string }) {
  const [open, setOpen] = useState(false);
  const rows = Children.toArray(children);
  const limit = visible ?? rows.length;
  const hasMore = rows.length > limit;
  return (
    <>
      <ol className="space-y-3 sm:space-y-4">
        {rows.map((row, i) => (
          <li key={i} className={hasMore && !open && i >= limit ? 'hidden' : undefined}>{row}</li>
        ))}
      </ol>
      {hasMore && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="hj-btn-quiet mt-5 w-full">
          {open ? fewerLabel : moreLabel}
          <Chevron className={`h-4 w-4 ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
    </>
  );
}
