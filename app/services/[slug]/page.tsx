import { servicesData } from "@/lib/data"
import { CheckCircle, ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug)
  if (!service) {
    return {
      title: "Service Not Found",
    }
  }
  return {
    title: `${service.name} | Source One Services`,
    description: service.summary,
  }
}

export default function ServiceDetailPage({ params }: Props) {
  const service = servicesData.find((s) => s.slug === params.slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/services" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Link>
          </Button>
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">{service.name}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">{service.summary}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Key Capabilities</h2>
            <ul className="space-y-4">
              {service.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 dark:text-gray-200">{detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12 pt-8 border-t dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Interested in this service?</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Let's talk about how we can help you achieve your goals.
              </p>
              <Button asChild className="mt-4">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
