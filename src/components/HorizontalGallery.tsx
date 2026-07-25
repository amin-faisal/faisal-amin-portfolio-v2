'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const PANELS = [
  { n: '01', title: 'Kinetic Type', tag: 'Motion' },
  { n: '02', title: 'Spatial UI', tag: 'Product' },
  { n: '03', title: 'Generative', tag: 'Art Direction' },
  { n: '04', title: 'Realtime 3D', tag: 'WebGL' },
  { n: '05', title: 'Brand Systems', tag: 'Identity' },
]

/**
 * A pinned section that scrolls horizontally: the track translates on X while
 * the section stays fixed, for the full width of the panels.
 */
export default function HorizontalGallery() {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = track.current
      if (!el) return
      const distance = el.scrollWidth - window.innerWidth

      gsap.to(el, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    },
    { scope: section },
  )

  return (
    <div ref={section} className="relative overflow-hidden">
      <div ref={track} className="flex h-screen w-max items-center gap-6 px-6 md:px-12">
        <div className="flex w-[70vw] shrink-0 flex-col justify-center md:w-[38vw]">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Selected work
          </p>
          <h2 className="display mt-4 text-6xl md:text-7xl">
            Drag your <br /> eyes across.
          </h2>
          <p className="mt-6 max-w-sm text-muted">
            This section is pinned — vertical scroll becomes horizontal travel.
          </p>
        </div>

        {PANELS.map((p) => (
          <article
            key={p.n}
            className="group relative flex h-[62vh] w-[74vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card p-8 md:w-[30vw]"
          >
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
              <span>{p.n}</span>
              <span>{p.tag}</span>
            </div>
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
              style={{ background: 'var(--accent)' }}
            />
            <h3 className="display text-4xl md:text-5xl">{p.title}</h3>
          </article>
        ))}
      </div>
    </div>
  )
}
