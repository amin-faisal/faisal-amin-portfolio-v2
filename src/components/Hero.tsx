'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Full-screen hero. The headline masks up on load, then the whole hero
 * parallaxes and fades as you scroll past it.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Intro: masked line-by-line reveal on load.
      gsap.from('[data-hero-line]', {
        yPercent: 120,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
        delay: 0.15,
      })
      gsap.from('[data-hero-fade]', {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.1,
        delay: 0.7,
      })

      // Scroll-out parallax + fade.
      gsap.to('[data-hero-inner]', {
        yPercent: -18,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      className="relative flex min-h-screen flex-col justify-between px-6 pb-10 pt-28 md:px-12"
    >
      <div data-hero-inner className="flex flex-1 flex-col justify-center">
        <p
          data-hero-fade
          className="mb-8 font-mono text-xs uppercase tracking-[0.35em] text-muted"
        >
          Faisal Amin — Designer & Developer
        </p>

        <h1 className="display text-[15vw] leading-[0.9] md:text-[11vw]">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              Design that
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              <span style={{ color: 'var(--accent)' }}>moves</span> you.
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="mt-10 max-w-xl text-lg leading-relaxed text-muted"
        >
          I build tactile, motion-led web experiences where scrolling isn&apos;t a
          chore — it&apos;s the whole show.
        </p>
      </div>

      <div
        data-hero-fade
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted"
      >
        <span className="inline-block h-8 w-px animate-pulse bg-muted" />
        Scroll to explore
      </div>
    </section>
  )
}
