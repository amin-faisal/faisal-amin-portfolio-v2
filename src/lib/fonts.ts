import { Inter_Tight, Geist_Mono } from 'next/font/google'
// import localFont from 'next/font/local' // ← uncomment when Thunder files are added

/**
 * Type system for the site.
 *
 *  --font-display : big brutalist headlines (Thunder). Falls back to Inter Tight
 *                   Black until the real Thunder files are dropped into
 *                   `src/fonts/thunder/` (see the README there).
 *  --font-mono    : micro-labels, indices, metadata (monospace, letter-spaced).
 *
 * ── To switch the display face to real Thunder ──────────────────────────────
 * 1. Put the font files in `src/fonts/thunder/` (see that folder's README).
 * 2. Uncomment the `localFont` import above and the `thunder` block below.
 * 3. Change the exported `display` to point at `thunder` instead of `interTight`.
 * That's it — everything downstream reads the `--font-display` CSS variable.
 */

// --- Fallback display face (active now) ------------------------------------
const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
})

// --- Real Thunder (enable once files exist) --------------------------------
// const thunder = localFont({
//   variable: '--font-display',
//   display: 'swap',
//   // VARIABLE FONT (one file):
//   src: '../fonts/thunder/Thunder-VF.woff2',
//   // …or STATIC WEIGHTS (several files) — use this shape instead:
//   // src: [
//   //   { path: '../fonts/thunder/Thunder-Medium.woff2',   weight: '500', style: 'normal' },
//   //   { path: '../fonts/thunder/Thunder-Semibold.woff2', weight: '600', style: 'normal' },
//   //   { path: '../fonts/thunder/Thunder-Bold.woff2',     weight: '700', style: 'normal' },
//   //   { path: '../fonts/thunder/Thunder-Black.woff2',    weight: '800', style: 'normal' },
//   // ],
// })

// --- Monospace for micro-typography ----------------------------------------
const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

/** The display face used across the site. Swap `interTight` → `thunder` later. */
export const display = interTight
export { mono }
