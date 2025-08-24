import { Button } from "@/components/ui/button"
import { Award } from "lucide-react"

type HeroContent = {
  headline: string
  subhead: string
  primary_cta: string
  secondary_cta: string
  trust_badges: string[]
  trusted_by: string
}

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-16 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-headline font-extrabold tracking-tight text-gray-900 dark:text-white">
          {content.headline}
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-subhead text-gray-600 dark:text-gray-300">{content.subhead}</p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">{content.primary_cta}</Button>
          <Button size="lg" variant="outline">
            {content.secondary_cta}
          </Button>
        </div>
        <div className="mt-16">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Trusted by {content.trusted_by}
          </p>
          <div className="mt-4 flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            {content.trust_badges.map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <Award className="h-5 w-5 text-yellow-500" />
                <span className="text-sm font-medium">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
