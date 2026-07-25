# Thunder font — drop your files HERE

Place the **Thunder** font files in this exact folder:

```
personal-website/src/fonts/thunder/
```

## What to put here

Whatever format you have works (in order of preference for the web):
`.woff2` → `.woff` → `.otf` / `.ttf`.

Thunder ships in one of two ways — either is fine:

### A) Variable font (one file) — preferred
Rename the file to:

```
Thunder-VF.woff2   (or Thunder-VF.ttf)
```

### B) Static weights (several files)
Name them like this so I can wire each weight:

```
Thunder-Regular.woff2     (400)
Thunder-Medium.woff2      (500)
Thunder-Semibold.woff2    (600)
Thunder-Bold.woff2        (700)
Thunder-Black.woff2       (800/900)   ← the big-display weight you want
```

(If your files are `.otf`/`.ttf`, keep those extensions — I'll handle it.)

## After you drop the files
Tell me: **"Thunder is in"** (and paste the exact filenames if they differ).
I'll flip the loader in `src/lib/fonts.ts` from the Inter Tight fallback over to
Thunder — no other changes needed on your side.

## No Thunder yet?
The site already runs on the fallback: **Inter Tight** (heavy grotesque, loaded
from Google Fonts). It reads close to Thunder for layout/spacing work, so we can
design now and swap the real face in later with zero layout churn.
