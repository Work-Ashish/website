import { Award, Heart, Lightbulb, ShieldCheck, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Source One",
  description:
    "Learn about Source One's 19-year history, our values, certifications, and commitment to innovation and excellence in staffing and product development.",
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">About Source One</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pioneering excellence in talent acquisition and technology solutions since 2005.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="prose dark:prose-invert lg:prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Our Journey & Commitment</h2>
              <p>
                Founded 19 years ago in Bangalore, India, Source One has grown into a leading staffing and product
                development powerhouse. Our journey is built on a foundation of strong partnerships with industry
                leaders like Liferay and SAP, and a relentless pursuit of quality, as evidenced by our ISO and BS OHSAS
                certifications.
              </p>
              <p>
                We operate with a large, dedicated team of recruiters and an in-house product development unit that
                harnesses the power of AI and Big Data. Our commitment extends beyond business to our SC-CSR (Statutory
                Compliance & Corporate Social Responsibility) initiatives, ensuring we operate ethically and contribute
                positively to society.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 border rounded-lg dark:border-gray-700">
                <Award className="h-10 w-10 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-white">Certified Excellence</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Holding ISO-9001:2015, ISO-14001:2015, and BS OHSAS-45001:2018 certifications.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border rounded-lg dark:border-gray-700">
                <Users className="h-10 w-10 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-white">Expert Teams</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    A large team of specialized recruiters and in-house product developers driving innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Our Core Values</h2>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              The principles that guide every decision we make.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
              <Heart className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Customer Delight</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Going above and beyond to exceed client expectations.
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
              <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Leadership</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">Leading with vision, integrity, and inspiration.</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
              <ShieldCheck className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Integrity</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Upholding the highest standards of honesty and ethics.
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
              <Lightbulb className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Passion</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Driving forward with energy, enthusiasm, and dedication.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
