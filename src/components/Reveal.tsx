'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type RevealProps = {
  children: ReactNode
  /** Rendered wrapper tag. Defaults to a div. */
  as?: ElementType
  className?: string
  /** Animate direct children in sequence instead of the wrapper as one unit. */
  stagger?: boolean
  y?: number
}

/**
 * Fades/slides content up as it scrolls into view. Set `stagger` to sequence
 * its direct children (great for lists, word spans, card grids).
 */
export default function Reveal({
  children,
  as,
  className,
  stagger = false,
  y = 40,
}: RevealProps) {
  const Tag: ElementType = as ?? 'div'
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const targets = stagger
        ? (root.current?.children ?? [])
        : root.current
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.9,
        ease: 'power3.out',
        stagger: stagger ? 0.09 : 0,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 85%',
        },
      })
    },
    { scope: root },
  )

  return (
    <Tag ref={root} className={className}>
      {children}
    </Tag>
  )
}
