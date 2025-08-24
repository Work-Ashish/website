import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { servicesData } from "@/lib/data"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Our Services | Source One",
  description:
    "Explore our comprehensive suite of staffing and recruitment services, including full-time, contract, RPO, and talent automation.",
}

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">Our Services</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Tailored solutions to meet your unique workforce challenges and drive your business forward.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <Link href={`/services/${service.slug}`} key={service.slug} className="block group">
                <Card className="h-full flex flex-col group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300 dark:bg-gray-800">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">
                      {service.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-gray-600 dark:text-gray-300">{service.summary}</p>
                    <div className="mt-4 text-blue-600 dark:text-blue-400 font-semibold flex items-center">
                      Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
