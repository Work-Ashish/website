"use client"

import { motion } from "framer-motion"
import { Award, Shield, Globe, Users } from "lucide-react"

const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management", icon: Award },
  { name: "ISO 14001:2015", desc: "Environmental Management", icon: Shield },
  { name: "BS OHSAS 45001:2018", desc: "Occupational Health & Safety", icon: Shield },
  { name: "SC-CSR Compliant", desc: "Corporate Social Responsibility", icon: Globe },
]

const partnerships = [
  { name: "Liferay Partner", desc: "Digital Experience Platform", icon: Users },
  { name: "SAP Partner", desc: "Enterprise Solutions", icon: Users },
]

export default function TrustIndicators() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-amber-50 opacity-50"></div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Certified Excellence & Strategic Partnerships</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our commitment to quality and compliance is validated by international certifications and strengthened by
            strategic technology partnerships.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
              <Award className="h-6 w-6 text-amber-500" />
              International Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => {
                const Icon = cert.icon
                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="bg-amber-100 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{cert.name}</h4>
                      <p className="text-sm text-gray-600">{cert.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Partnerships */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
              <Users className="h-6 w-6 text-blue-500" />
              Strategic Technology Partners
            </h3>
            <div className="space-y-4 mb-8">
              {partnerships.map((partner, index) => {
                const Icon = partner.icon
                return (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{partner.name}</h4>
                      <p className="text-sm text-gray-600">{partner.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Additional Trust Elements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white"
            >
              <h4 className="font-semibold mb-2">Global Presence</h4>
              <p className="text-blue-100 text-sm mb-4">
                Offices across India with international reach and compliance expertise
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>Multi-location Operations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Regulatory Compliance</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
