"use client"

import { useSpring, animated } from "@react-spring/web"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

export default function AnimatedCounter({ to }: { to: number }) {
  const [hasAnimated, setHasAnimated] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { number } = useSpring({
    from: { number: 0 },
    to: { number: inView ? to : 0 },
    delay: 200,
    config: { mass: 1, tension: 20, friction: 10 },
    onRest: () => {
      if (inView) setHasAnimated(true)
    },
  })

  // Fallback to show final number if animation completes
  const [displayNumber, setDisplayNumber] = useState(0)

  useEffect(() => {
    if (inView && !hasAnimated) {
      const timer = setTimeout(() => {
        setDisplayNumber(to)
        setHasAnimated(true)
      }, 2000) // Show final number after animation duration
      return () => clearTimeout(timer)
    }
  }, [inView, hasAnimated, to])

  return (
    <span ref={ref}>
      <animated.span>{hasAnimated ? to : number.to((n) => Math.max(0, Math.floor(n)))}</animated.span>
    </span>
  )
}
