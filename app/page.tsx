import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Users, Briefcase, Code, ArrowRight } from "lucide-react"
import Link from "next/link"
import content from "@/lib/content.json"
import Hero from "@/components/sections/hero"
import ServicesGrid from "@/components/sections/services-grid"
import ProcessFlow from "@/components/sections/process-flow"
import MetricsBar from "@/components/sections/metrics-bar"
import Testimonials from "@/components/sections/testimonials"
import Differentiators from "@/components/sections/differentiators"
import FooterSection from "@/components/sections/footer-section"
import StickyCta from "@/components/sticky-cta"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero content={content.hero} />
      {/* Hero Section */}
      <section className="bg-blue-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 dark:text-white tracking-tight">
            19 Years of Excellence in
          </h1>
          <h2 className="text-4xl md:text-6xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight mt-2">
            Staffing & Product Development
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Your trusted ISO-certified partner for talent acquisition and innovative product solutions, powered by
            Liferay and SAP expertise.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <ServicesGrid content={content.services} />
      {/* Company Overview & Certifications */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Your Strategic Partner in Growth</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                For nearly two decades, Source One has been at the forefront of connecting exceptional talent with
                leading organizations and developing cutting-edge technology products. Based in Bangalore, India, we
                leverage our deep industry knowledge and extensive candidate database to deliver unparalleled results.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                  <Briefcase className="h-4 w-4 text-blue-500" />
                  Liferay Partner
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                  <Code className="h-4 w-4 text-blue-500" />
                  SAP Partner
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">Committed to Quality</h3>
              <div className="flex items-start gap-4">
                <Award className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200">ISO 9001:2015</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Quality Management Systems</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200">ISO 14001:2015</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Environmental Management</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200">BS OHSAS 45001:2018</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Occupational Health & Safety</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessFlow content={content.process} />
      {/* Quick Links to Services, Products, Careers */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Explore Our Offerings</h2>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              Discover how we can empower your business and your career.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow duration-300 dark:bg-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
                    <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">Our Services</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  From full-time recruitment to RPO, we provide comprehensive staffing solutions tailored to your needs.
                </p>
                <Button variant="link" asChild className="p-0 h-auto text-blue-600 dark:text-blue-400">
                  <Link href="/services">
                    See all services <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300 dark:bg-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
                    <Code className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">Our Products</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Explore our innovative platforms like HiringNow and mPool that automate and enhance the hiring
                  process.
                </p>
                <Button variant="link" asChild className="p-0 h-auto text-blue-600 dark:text-blue-400">
                  <Link href="/products">
                    Discover products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300 dark:bg-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
                    <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">Careers</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Join a passionate team dedicated to innovation, integrity, and customer delight. Grow with us.
                </p>
                <Button variant="link" asChild className="p-0 h-auto text-blue-600 dark:text-blue-400">
                  <Link href="/careers">
                    View open roles <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <MetricsBar content={content.metrics} />
      <Testimonials content={content.testimonials} />
      <Differentiators content={content.differentiators} />
      <FooterSection content={content.footer} />
      <StickyCta label={content.hero.primary_cta} />
    </main>
  )
}
