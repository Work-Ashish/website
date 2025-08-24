import { productsData } from "@/lib/data"
import { ExternalLink } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Our Products | Source One",
  description:
    "Discover our innovative technology products, HiringNow and mPool, designed to automate and enhance the recruitment process.",
}

export default function ProductsPage() {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">Our Technology Products</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Innovative platforms built in-house to revolutionize talent acquisition and market intelligence.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {productsData.map((product, index) => (
              <div
                key={product.name}
                className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? "md:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 !== 0 ? "md:col-start-2" : ""}>
                  <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{product.name}</h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-300">{product.description}</p>
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">Technology Stack:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={product.siteUrl}
                    target="_blank"
                    className="mt-6 inline-flex items-center font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                <div
                  className={`relative h-80 w-full rounded-lg overflow-hidden shadow-xl ${index % 2 !== 0 ? "md:col-start-1" : ""}`}
                >
                  <Image
                    src={product.imageUrl || "/placeholder.svg"}
                    alt={`Screenshot of ${product.name}`}
                    layout="fill"
                    objectFit="cover"
                    className="bg-gray-200"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
