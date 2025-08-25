import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, Code, ArrowRight } from "lucide-react"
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
import TrustIndicators from "@/components/sections/trust-indicators"
import CompanyOverview from "@/components/sections/company-overview"
import CompetitiveAdvantages from "@/components/sections/competitive-advantages"
import TechnicalCapabilities from "@/components/sections/technical-capabilities"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero content={content.hero} />
      <TrustIndicators />
      <ServicesGrid content={content.services} />
      <CompanyOverview />
      <TechnicalCapabilities />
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
      <CompetitiveAdvantages />
      <FooterSection content={content.footer} />
      <StickyCta label={content.hero.primary_cta} />
    </main>
  )
}
