"use client"
import { useInView } from "react-intersection-observer"
import AnimatedCounter from "@/components/animated-counter"

type Metric = {
  value: number
  label: string
}

type MetricsContent = {
  cost_reduction: Metric
  sla: Metric
  partners: Metric
}

export default function MetricsBar({ content }: { content: MetricsContent }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="w-full bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <span className="text-headline font-bold">
              {inView && <AnimatedCounter to={content.cost_reduction.value} />}
              {content.cost_reduction.label.substring(0, 2)}
            </span>
            <p className="text-body">{content.cost_reduction.label.substring(2)}</p>
          </div>
          <div>
            <span className="text-headline font-bold">
              {inView && <AnimatedCounter to={content.sla.value} />}
              {content.sla.label.substring(0, 1)}
            </span>
            <p className="text-body">{content.sla.label.substring(1)}</p>
          </div>
          <div>
            <span className="text-headline font-bold">
              {inView && <AnimatedCounter to={content.partners.value} />}
              {content.partners.label.substring(0, 1)}
            </span>
            <p className="text-body">{content.partners.label.substring(1)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
