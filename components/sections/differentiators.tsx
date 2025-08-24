import { CheckCircle } from "lucide-react"

export default function Differentiators({ content }: { content: string[] }) {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight">The Source One Advantage</h2>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {content.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <p className="text-body text-gray-700 dark:text-gray-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
