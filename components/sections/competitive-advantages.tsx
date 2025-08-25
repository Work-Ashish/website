"use client"

import { motion } from "framer-motion"
import { CheckCircle, Award, Users, TrendingUp, Shield, Zap } from "lucide-react"

const advantages = [
  {
    icon: Award,
    title: "Unmatched Cost Optimization",
    description:
      "Industry-leading cost reduction strategy delivering up to 50% savings on existing staffing costs while maintaining premium quality standards.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Users,
    title: "Exclusive Account Management",
    description:
      "Dedicated Key Account Manager, Delivery Manager, and specialized Delivery Leads providing complete program control and superior management.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: TrendingUp,
    title: "Scalability & Performance",
    description:
      "Faster ramp-up/ramp-down capabilities, volume consistency, high talent pool attraction and retention with tool-based productivity measurement.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Shield,
    title: "SC-CSR Compliance Excellence",
    description:
      "100% Supply Chain Corporate Social Responsibility compliant with robust policy and process effectiveness ensuring complete regulatory adherence.",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Zap,
    title: "Right-to-Hire Flexibility",
    description:
      "Easy conversion method with blanket approval for Right-to-Hire after 3 months, enabling seamless transition from contract to permanent roles.",
    color: "from-red-500 to-red-600",
  },
  {
    icon: Users,
    title: "Market-Leading Brand",
    description:
      "India's top brand in IT contract staffing with strong market presence to attract Tier 1/2 talent pool and deliver customer satisfaction.",
    color: "from-indigo-500 to-indigo-600",
  },
]

export default function CompetitiveAdvantages() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-6"
          >
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-semibold">Competitive Advantages</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Differentiates
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Source One
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Source One stands tall among competitors for its competence to deliver cost-effective solutions and
            high-quality resources, enabling clients to gain significant cost advantages while accessing the best talent
            base.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon
            return (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${advantage.color} p-3 rounded-xl w-fit mb-4 shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{advantage.title}</h3>
                <p className="text-gray-600 leading-relaxed">{advantage.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Key Differentiators Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Source One?</h3>
            <p className="text-blue-100 text-lg max-w-3xl mx-auto">
              Our comprehensive approach combines technology excellence, cost optimization, and dedicated service
              delivery to provide unmatched value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Pool analytics tools for authentic market intelligence</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Company-managed services for complete pyramid fulfillment</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Ability to deploy extremely niche and senior resources</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Free bandwidth augmentation and attrition management</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Tool-based approach for measuring work and productivity</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>In-house products for speedy and quality services</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
