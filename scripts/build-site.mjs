// Builds a fully self-contained dist/index.html:
// inlines Thunder + Instrument Sans (base64), GSAP + ScrollTrigger + Lenis,
// sharp-compressed webp images, an ffmpeg-compressed video, and the FAISAL.svg wordmark.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import sharp from 'sharp'
import ffmpegPath from 'ffmpeg-static'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const p = (...s) => path.join(root, ...s)
const b64 = (buf) => buf.toString('base64')
const readB64 = async (rel) => b64(await readFile(p(rel)))

// ---- fonts ----
const THUNDER = [
  ['Thunder-BlackLC.ttf', 900],
  ['Thunder-ExtraBoldLC.ttf', 800],
  ['Thunder-BoldLC.ttf', 700],
  ['Thunder-SemiBoldLC.ttf', 600],
  ['Thunder-MediumLC.ttf', 500],
]
async function fontFaces() {
  let css = ''
  for (const [file, weight] of THUNDER) {
    const data = await readB64(`src/fonts/thunder/${file}`)
    css += `@font-face{font-family:"Thunder";font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/ttf;base64,${data}) format("truetype")}\n`
  }
  // Bebas Neue — the secondary/UI face (nav, buttons, labels, tags). Single weight.
  const bebas = await readB64('node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2')
  css += `@font-face{font-family:"Bebas Neue";font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${bebas}) format("woff2")}\n`
  return css
}

// ---- images via sharp -> webp ----
async function img(rel, width, quality) {
  const buf = await sharp(p(rel)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toBuffer()
  return `data:image/webp;base64,${b64(buf)}`
}

const IMG = 'public/images'
async function buildMedia() {
  const media = {}
  media.hero = await img(`${IMG}/Person.jpg`, 1600, 66)
  media.p1 = await img(`${IMG}/f31b3acf18f423125bf9d429b24cb110.jpg`, 1700, 64)
  media.p3 = await img(`${IMG}/b0cdb2d617f836e042049ea082b3a1e0.jpg`, 1500, 64)
  media.p4 = await img(`${IMG}/f1e65886b5a42470225d89bc36a943e5.jpg`, 1700, 64)

  const svcFiles = [
    '6666430b02d09c107431bb83d90c2955.jpg', '98be2b43b7b1ab1d428bd2735262ab49.jpg',
    '2828851645a082388683aff322f2e012.jpg', 'b6fb0943ed64bdb431df114453750d37.jpg',
    'e2ad9190acf03116d0847c9ec44d9811.jpg', 'cb2fe44984644ba0f7f25bfb82535106.jpg',
  ]
  media.svc = []
  for (const f of svcFiles) media.svc.push(await img(`${IMG}/${f}`, 900, 64))

  const testiFiles = [
    '642bc1cafe8a196fec5c20140ee137b4.jpg', '9f3f2b5b9cf7327757193409e89fe807.jpg',
    'a38cd4e93e0792b88f15e431aa4f56d7.jpg',
  ]
  media.testi = []
  for (const f of testiFiles) media.testi.push(await img(`${IMG}/${f}`, 1100, 66))

  const trailFiles = [
    '05e7a9cfe3eb98860e28b61adcc35eea.jpg', '1119f0d0b55fe08b6c91303940c58c45.jpg',
    'b3d534dec359d44e4b9405d94c514d68.jpg', '6666430b02d09c107431bb83d90c2955.jpg',
    '98be2b43b7b1ab1d428bd2735262ab49.jpg', '2828851645a082388683aff322f2e012.jpg',
    'b6fb0943ed64bdb431df114453750d37.jpg', 'e2ad9190acf03116d0847c9ec44d9811.jpg',
    '642bc1cafe8a196fec5c20140ee137b4.jpg', '9f3f2b5b9cf7327757193409e89fe807.jpg',
  ]
  media.trail = []
  for (const f of trailFiles) media.trail.push(await img(`${IMG}/${f}`, 540, 60))

  // compress videos (no audio, scaled, web-optimised) so the page stays light
  await mkdir(p('dist'), { recursive: true })
  const compressVideo = async (rel, scale, crf, seconds) => {
    const tmp = p(`dist/_v${Math.random().toString(36).slice(2)}.mp4`)
    execFileSync(ffmpegPath, [
      '-y', '-i', p(rel), '-an', ...(seconds ? ['-t', String(seconds)] : []),
      '-vf', `scale=${scale}:-2`, '-c:v', 'libx264',
      '-crf', String(crf), '-preset', 'veryfast', '-movflags', '+faststart', tmp,
    ], { stdio: 'ignore' })
    const data = b64(await readFile(tmp))
    await rm(tmp, { force: true })
    console.log(`  ${rel}: ${(data.length / 1024 / 1024).toFixed(2)} MB (base64)`)
    return `data:video/mp4;base64,${data}`
  }
  // short looping clips keep the page light
  media.feral = await compressVideo('public/videos/gladiator.mp4', 800, 32, 8)   // Feral card
  media.p1video = await compressVideo('public/videos/feral.mp4', 640, 34, 6)     // Northbound card
  return media
}

async function main() {
  let html = await readFile(p('artifact/template.html'), 'utf8')
  let nameSvg = await readFile(p('public/images/FAISAL.svg'), 'utf8')
  nameSvg = nameSvg.replace(/\swidth="\d+"/, '').replace(/\sheight="\d+"/, '') // let CSS size it

  const [fonts, media, gsap, st, lenis] = await Promise.all([
    fontFaces(),
    buildMedia(),
    readFile(p('node_modules/gsap/dist/gsap.min.js'), 'utf8'),
    readFile(p('node_modules/gsap/dist/ScrollTrigger.min.js'), 'utf8'),
    readFile(p('node_modules/lenis/dist/lenis.min.js'), 'utf8'),
  ])

  html = html.replace('/*__FONTS__*/', () => fonts)
  html = html.replace('<!--__NAME_SVG__-->', () => nameSvg)
  html = html.replace('/*__MEDIA__*/{}', () => JSON.stringify(media))
  html = html.replace('/*__LENIS__*/', () => lenis)
  html = html.replace('/*__GSAP__*/', () => gsap)
  html = html.replace('/*__SCROLLTRIGGER__*/', () => st)

  await mkdir(p('dist'), { recursive: true })
  await writeFile(p('dist/index.html'), html, 'utf8')

  // also emit to docs/ — this is what GitHub Pages serves (main branch, /docs)
  await mkdir(p('docs'), { recursive: true })
  await writeFile(p('docs/index.html'), html, 'utf8')
  await writeFile(p('docs/.nojekyll'), '', 'utf8')

  const bytes = Buffer.byteLength(html, 'utf8')
  console.log(`dist/index.html written: ${(bytes / 1024 / 1024).toFixed(2)} MB`)
  console.log(`video: ${(media.feral.length / 1024 / 1024).toFixed(2)} MB (base64)`)
}

main().catch((e) => { console.error(e); process.exit(1) })
