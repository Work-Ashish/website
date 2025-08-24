import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import * as Icons from "lucide-react"

type Service = {
  title: string
  desc: string
  icon: keyof typeof Icons
}

export default function ServicesGrid({ content }: { content: Service[] }) {
  return (
    <section className="w-full bg-white dark:bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight">A Fully-Managed Global Workforce Platform</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            One partner for all your talent, payroll, and compliance needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((service) => {
            const Icon = Icons[service.icon] || Icons.Briefcase
            return (
              <Card key={service.title} className="flex flex-col h-full dark:bg-gray-900">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardDescription className="p-6 pt-0">{service.desc}</CardDescription>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
