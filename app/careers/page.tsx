import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Briefcase, DollarSign, Globe, TrendingUp, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Careers | Source One",
  description:
    "Join our passionate team at Source One. Explore career opportunities, our company culture, and the benefits of working with us.",
}

export default function CareersPage() {
  return (
    <>
      <section className="bg-blue-50 dark:bg-gray-900 py-20 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white">
            Build Your Future With Us
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Be part of a dynamic, innovative team that values integrity, passion, and growth.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="#open-roles">View Open Positions</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Why Join Source One?</h2>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              We invest in our people, providing the resources and culture to help you thrive.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="dark:bg-gray-800">
              <CardHeader className="flex-row items-center gap-4">
                <TrendingUp className="h-8 w-8 text-blue-500" />
                <CardTitle>Performance-Based Growth</CardTitle>
              </CardHeader>
              <CardContent>Your career progression is tied to your achievements and contributions.</CardContent>
            </Card>
            <Card className="dark:bg-gray-800">
              <CardHeader className="flex-row items-center gap-4">
                <Globe className="h-8 w-8 text-blue-500" />
                <CardTitle>Global Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                Work with international clients and explore opportunities across our various offices.
              </CardContent>
            </Card>
            <Card className="dark:bg-gray-800">
              <CardHeader className="flex-row items-center gap-4">
                <Users className="h-8 w-8 text-blue-500" />
                <CardTitle>Supportive Culture</CardTitle>
              </CardHeader>
              <CardContent>We foster a collaborative environment where every voice is heard and valued.</CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Employee Benefits & Perks</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                Our comprehensive benefits package is designed to support your well-being and professional development.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-green-500" />
                <span>Comprehensive Insurance</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-green-500" />
                <span>Training Allowances</span>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="h-6 w-6 text-green-500" />
                <span>Performance Incentives</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-green-500" />
                <span>Generous Vacation Policy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="open-roles" className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Ready to Apply?</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
            We are always looking for talented individuals to join our team.
          </p>
          <p className="mt-4 text-gray-500 dark:text-gray-400">(Placeholder for job listings)</p>
          <Button size="lg" className="mt-6">
            Send Your Resume
          </Button>
        </div>
      </section>
    </>
  )
}
