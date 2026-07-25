import Hero from '@/components/Hero'
import ScrollProgress from '@/components/ScrollProgress'
import Reveal from '@/components/Reveal'
import HorizontalGallery from '@/components/HorizontalGallery'
import PinnedShowcase from '@/components/PinnedShowcase'

const STATS = [
  { k: '8+', v: 'Years crafting the web' },
  { k: '40+', v: 'Shipped products' },
  { k: '12', v: 'Awwwards & mentions' },
]

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />

      <Hero />

      {/* Intro statement with staggered word reveal */}
      <section className="px-6 py-32 md:px-12 md:py-48">
        <Reveal
          as="h2"
          stagger
          className="display mx-auto max-w-5xl text-4xl leading-tight md:text-6xl"
        >
          <span className="mr-3 inline-block">I&nbsp;design</span>
          <span className="mr-3 inline-block text-muted">interfaces</span>
          <span className="mr-3 inline-block">that</span>
          <span className="mr-3 inline-block">respond,</span>
          <span className="mr-3 inline-block">breathe,</span>
          <span className="mr-3 inline-block">and</span>
          <span className="mr-3 inline-block" style={{ color: 'var(--accent)' }}>
            reward
          </span>
          <span className="mr-3 inline-block">curiosity.</span>
        </Reveal>
      </section>

      <HorizontalGallery />

      <PinnedShowcase />

      {/* Stat strip */}
      <section className="border-y border-line px-6 py-28 md:px-12">
        <Reveal stagger className="grid gap-12 md:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.k}>
              <div className="display text-7xl md:text-8xl">{s.k}</div>
              <div className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
                {s.v}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Let&apos;s build something
          </p>
          <h2 className="display mt-6 text-6xl md:text-[8vw]">Say hello.</h2>
          <a
            href="mailto:work.faisalamin@gmail.com"
            className="mt-10 inline-block rounded-full border border-line px-8 py-4 font-mono text-sm uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background"
          >
            work.faisalamin@gmail.com
          </a>
        </Reveal>
        <footer className="mt-24 font-mono text-xs uppercase tracking-[0.25em] text-muted">
          © {new Date().getFullYear()} — Built with Next.js, Lenis &amp; GSAP
        </footer>
      </section>
    </main>
  )
}
