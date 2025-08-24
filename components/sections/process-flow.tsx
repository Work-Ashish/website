import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import * as Icons from "lucide-react"
import { ArrowRight } from "lucide-react"

type ProcessStep = {
  step: string
  desc: string
  icon: keyof typeof Icons
}

export default function ProcessFlow({ content }: { content: ProcessStep[] }) {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Our Proven Process</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Four steps to seamless global talent management.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.map((item, index) => {
            const Icon = Icons[item.icon] || Icons.CheckCircle
            return (
              <div key={item.step} className="relative flex flex-col items-center">
                <Card className="w-full text-center h-full flex flex-col dark:bg-gray-800">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{item.step}</CardTitle>
                  </CardHeader>
                  <CardDescription className="p-6 pt-0 flex-grow">{item.desc}</CardDescription>
                </Card>
                {index < content.length - 1 && (
                  <ArrowRight className="absolute top-1/2 -right-4 h-6 w-6 text-gray-300 dark:text-gray-600 hidden lg:block" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
