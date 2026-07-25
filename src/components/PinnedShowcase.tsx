'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * A pinned block: a central card scales from small to fill the viewport while a
 * word cycles, so the user scrolls "into" the panel.
 */
export default function PinnedShowcase() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 1,
        },
      })

      tl.fromTo(
        '[data-panel]',
        { scale: 0.35, borderRadius: '32px' },
        { scale: 1, borderRadius: '0px', ease: 'power2.inOut' },
      )
        .fromTo('[data-panel-copy]', { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, '>-0.3')
        .to('[data-panel-word]', { yPercent: -100, ease: 'none' }, '<')
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative h-screen w-full overflow-hidden">
      <div
        data-panel
        className="absolute inset-0 flex flex-col items-center justify-center bg-card"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          The approach
        </p>
        <div className="mt-4 h-[1.1em] overflow-hidden text-center">
          <div data-panel-word className="display text-6xl md:text-8xl">
            <span className="block">Immersive.</span>
            <span className="block" style={{ color: 'var(--accent)' }}>
              Intentional.
            </span>
          </div>
        </div>
        <p data-panel-copy className="mt-8 max-w-md px-6 text-center text-muted">
          Every transition earns its place. Motion guides attention, sets rhythm,
          and makes the interface feel alive under your fingertips.
        </p>
      </div>
    </div>
  )
}
