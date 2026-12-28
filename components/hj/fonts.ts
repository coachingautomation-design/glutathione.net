import localFont from 'next/font/local';

/**
 * Gilda Display (headings) and Lato (everything else), the His Health Journey
 * type pair. Self-hosted, and only in scope under `HjPage`.
 */
const gilda = localFont({ src: './fonts/gilda-400.woff2', weight: '400', display: 'swap', variable: '--font-hj-display' });
const lato = localFont({
  src: [
    { path: './fonts/lato-400.woff2', weight: '400' },
    { path: './fonts/lato-700.woff2', weight: '700' },
  ],
  display: 'swap',
  variable: '--font-hj-sans',
});

export const HJ_FONT_VARIABLES = `${gilda.variable} ${lato.variable}`;
