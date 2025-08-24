"use client"
import { useSpring, animated } from "@react-spring/web"

export default function AnimatedCounter({ to }: { to: number }) {
  const { number } = useSpring({
    from: { number: 0 },
    to: to,
    delay: 200,
    config: { mass: 1, tension: 20, friction: 10 },
  })

  return <animated.span>{number.to((n) => n.toFixed(0))}</animated.span>
}
