"use client"

import { Award, Heart, Lightbulb, ShieldCheck, Users, TrendingUp, Globe, Code, Target } from "lucide-react"
import { motion } from "framer-motion"
import AnimatedCounter from "@/components/animated-counter"

const companyValues = [
  {
    icon: Heart,
    title: "Customer Delight",
    description:
      "Going above and beyond to exceed client expectations with personalized service and innovative solutions.",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Leadership",
    description: "Leading with vision, integrity, and inspiration to drive industry transformation and excellence.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Upholding the highest standards of honesty, ethics, and transparency in all business dealings.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Driving forward with energy, enthusiasm, and cutting-edge technology solutions.",
    color: "from-amber-500 to-orange-500",
  },
]

const keyHighlights = [
  {
    icon: TrendingUp,
    title: "20+ Years of Excellence",
    description: "Established in 2005, we've grown into India's leading talent management company",
    stat: "20+",
    label: "Years",
  },
  {
    icon: Users,
    title: "2000+ Workforce",
    description: "Strong team of professionals across India supporting global enterprises",
    stat: "2000+",
    label: "Professionals",
  },
  {
    icon: Globe,
    title: "300+ Specialized Recruiters",
    description: "Expert recruiters supporting customers across all technology domains",
    stat: "300+",
    label: "Recruiters",
  },
  {
    icon: Target,
    title: "400+ MSP Partners",
    description: "Robust Master Supplier Program managing partners with SC-CSR compliance",
    stat: "400+",
    label: "Partners",
  },
]

const certifications = [
  {
    name: "ISO 9001:2015",
    description: "Quality Management Systems certification ensuring consistent service delivery",
    icon: Award,
  },
  {
    name: "ISO 14001:2015",
    description: "Environmental Management Systems for sustainable business practices",
    icon: Award,
  },
  {
    name: "BS OHSAS 45001:2018",
    description: "Occupational Health & Safety Management Systems certification",
    icon: Award,
  },
  {
    name: "SC-CSR Compliant",
    description: "Supply Chain Corporate Social Responsibility compliance ensuring ethical operations",
    icon: ShieldCheck,
  },
]

const technicalCapabilities = [
  "SAP Enterprise Solutions & Implementations",
  "Microsoft Technologies & Cloud Platforms",
  "Java/J2EE Development & Architecture",
  "Digital Transformation & Modern Web Technologies",
  "AI, Machine Learning & Robotics Process Automation",
  "Cloud Computing (AWS, Azure, Google Cloud)",
  "Cybersecurity & Data Protection Solutions",
  "Big Data Analytics & Business Intelligence",
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-6"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Pioneering Excellence Since 2005</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              About
              <span className="block bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
                Source One
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            >
              Two decades of innovation, excellence, and commitment to transforming how enterprises build, manage, and
              optimize their global workforce through cutting-edge technology and unparalleled service.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Journey &
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Commitment
                </span>
              </h2>
              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                <p>
                  Founded 20 years ago in Bangalore, India, Source One has evolved into a leading staffing and product
                  development powerhouse. Our journey is built on a foundation of strong partnerships with industry
                  leaders like Liferay and SAP, and a relentless pursuit of quality, as evidenced by our comprehensive
                  ISO certifications.
                </p>
                <p>
                  We operate with a large, dedicated team of over 2000 professionals, including 300+ specialized
                  recruiters and an in-house product development unit that harnesses the power of AI, Machine Learning,
                  and Big Data. Our commitment extends beyond business to our SC-CSR (Statutory Compliance & Corporate
                  Social Responsibility) initiatives, ensuring we operate ethically and contribute positively to
                  society.
                </p>
                <p>
                  Today, Source One stands as India's top brand in IT contract staffing, managing over 400 partners
                  under our robust MSP program and delivering up to 50% cost reduction for our enterprise clients while
                  maintaining the highest quality standards.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {keyHighlights.map((highlight, index) => {
                const Icon = highlight.icon
                return (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl w-fit mb-4 shadow-lg">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      <AnimatedCounter to={Number.parseInt(highlight.stat.replace(/\D/g, ""))} />
                      {highlight.stat.includes("+") ? "+" : ""}
                    </div>
                    <div className="text-sm text-gray-500 mb-2">{highlight.label}</div>
                    <p className="text-sm text-gray-600 leading-relaxed">{highlight.description}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every decision we make and define our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 text-center"
                >
                  <div className={`bg-gradient-to-r ${value.color} p-4 rounded-2xl w-fit mx-auto mb-4 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Compliance</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our commitment to quality and compliance is validated by international certifications and industry
              standards.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => {
              const Icon = cert.icon
              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-xl w-fit mb-4 shadow-lg">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">{cert.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Technical
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Excellence
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our strong capabilities span across modern technology stacks with in-house development expertise in
                Java, Machine Learning, Big Data, and automation products that enhance recruitment efficiency and client
                satisfaction.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-full px-4 py-2">
                  <Code className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Liferay Partner</span>
                </div>
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-full px-4 py-2">
                  <Code className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">SAP Partner</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {technicalCapabilities.map((capability, index) => (
                <motion.div
                  key={capability}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <ShieldCheck className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium text-gray-900">{capability}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Workforce?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join the 1000+ enterprises who trust Source One for their talent management and technology solutions.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started Today
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
