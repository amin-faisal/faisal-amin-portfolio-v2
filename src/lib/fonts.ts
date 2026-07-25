import { Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'

/**
 * Type system for the site.
 *
 *  --font-display : big brutalist headlines — real **Thunder** (local files in
 *                   `src/fonts/thunder/`). Full weight range, Thin → Black.
 *  --font-mono    : micro-labels, indices, metadata (monospace, letter-spaced).
 *
 * Only the weights actually used in a render are downloaded by the browser, so
 * declaring the whole family here is cheap.
 */

// --- Thunder (display) — the real deal -------------------------------------
const thunder = localFont({
  variable: '--font-display',
  display: 'swap',
  src: [
    { path: '../fonts/thunder/Thunder-LC.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/thunder/Thunder-MediumLC.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/thunder/Thunder-SemiBoldLC.ttf', weight: '600', style: 'normal' },
    { path: '../fonts/thunder/Thunder-BoldLC.ttf', weight: '700', style: 'normal' },
    { path: '../fonts/thunder/Thunder-ExtraBoldLC.ttf', weight: '800', style: 'normal' },
    { path: '../fonts/thunder/Thunder-BlackLC.ttf', weight: '900', style: 'normal' },
  ],
})

// --- Monospace for micro-typography ----------------------------------------
const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

/** The display face used across the site. */
export const display = thunder
export { mono }
