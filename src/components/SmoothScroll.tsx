'use client'

import { ReactLenis, type LenisRef } from 'lenis/react'
import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * App-wide smooth scrolling (Lenis) driven by GSAP's ticker, with ScrollTrigger
 * kept in perfect sync.
 *
 * The integration, the way GSAP + Lenis are meant to be wired:
 *   1. Lenis's own requestAnimationFrame loop is disabled (`autoRaf: false`).
 *   2. GSAP's ticker drives `lenis.raf(...)` instead, so scroll interpolation
 *      and every ScrollTrigger animation share one clock (no jitter/desync).
 *   3. `lenis.on('scroll', ScrollTrigger.update)` updates triggers the instant
 *      the smoothed scroll position changes.
 *
 * Opt an element out of smooth scroll with `data-lenis-prevent`.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      // GSAP ticker time is in seconds; Lenis expects milliseconds.
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    const lenis = lenisRef.current?.lenis
    lenis?.on('scroll', ScrollTrigger.update)

    return () => {
      gsap.ticker.remove(update)
      lenis?.off('scroll', ScrollTrigger.update)
    }
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false, // GSAP ticker drives raf instead — see above
        lerp: 0.1, // 0–1: lower = smoother/heavier, higher = snappier
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}
