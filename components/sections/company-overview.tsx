"use client"

import { motion } from "framer-motion"
import { Award, Users, Briefcase, Code, Globe, TrendingUp } from "lucide-react"
import AnimatedCounter from "@/components/animated-counter"

const highlights = [
  {
    icon: TrendingUp,
    title: "20 Years of Excellence",
    description: "Over 2000 workforce strength across India since 2005",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Offices across India with international partnerships",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Users,
    title: "300+ Specialized Recruiters",
    description: "Expert recruiters supporting customers across all technologies",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Award,
    title: "Technology Leadership",
    description: "Strong capabilities in SAP, Microsoft, Java, Digital, AI & Robotics, Cloud, Security",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Code,
    title: "In-House Development",
    description: "Java, Machine Learning, Big Data, and automation product capabilities",
    color: "from-pink-500 to-pink-600",
  },
]

export default function CompanyOverview() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-6"
            >
              <Briefcase className="h-4 w-4" />
              <span className="text-sm font-semibold">Your Strategic Partner</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Empowering India's
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Digital Transformation
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 mb-8 leading-relaxed"
            >
              For nearly two decades, Source One has been at the forefront of connecting exceptional talent with leading
              organizations and developing cutting-edge technology products. Based in Bangalore, India, we leverage our
              deep industry knowledge, extensive candidate database, and AI-powered solutions to deliver unparalleled
              results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200"
            >
              <h3 className="font-semibold text-gray-900 mb-3">Our Commitment Beyond Business</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We operate with a dedicated team of recruiters and an in-house product development unit that harnesses
                AI and Big Data. Our commitment extends to SC-CSR (Statutory Compliance & Corporate Social
                Responsibility) initiatives, ensuring ethical operations and positive societal contribution.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`bg-gradient-to-r ${highlight.color} p-3 rounded-xl w-fit mb-4 shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{highlight.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{highlight.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedCounter to={20} />+
              </div>
              <div className="text-blue-100 text-sm">Years of Excellence</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedCounter to={2000} />+
              </div>
              <div className="text-blue-100 text-sm">Workforce Strength</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedCounter to={300} />+
              </div>
              <div className="text-blue-100 text-sm">Specialized Recruiters</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedCounter to={400} />+
              </div>
              <div className="text-blue-100 text-sm">MSP Partners</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
