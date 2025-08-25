"use client"

import { motion } from "framer-motion"
import { Code, Database, Cloud, Shield, Cpu, Smartphone } from "lucide-react"

const capabilities = [
  {
    icon: Code,
    title: "SAP & Enterprise Solutions",
    description: "Deep expertise in SAP implementations, customizations, and enterprise-grade solutions",
    technologies: ["SAP ERP", "SAP HANA", "SAP S/4HANA", "SAP Cloud Platform"],
  },
  {
    icon: Database,
    title: "Java & Big Data",
    description: "In-house development capabilities with Java, Machine Learning, and Big Data technologies",
    technologies: ["Java/J2EE", "Spring Framework", "Hadoop", "Apache Spark"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Modern cloud architectures and DevOps practices for scalable solutions",
    technologies: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker"],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Robust security implementations and compliance management expertise",
    technologies: ["Cybersecurity", "Data Protection", "Compliance", "Risk Management"],
  },
  {
    icon: Cpu,
    title: "AI & Robotics",
    description: "Cutting-edge AI, Machine Learning, and Robotics Process Automation solutions",
    technologies: ["Machine Learning", "AI/ML", "RPA", "Natural Language Processing"],
  },
  {
    icon: Smartphone,
    title: "Digital & Mobile",
    description: "Modern digital experiences and mobile application development",
    technologies: ["React", "Angular", "iOS", "Android", "Progressive Web Apps"],
  },
]

export default function TechnicalCapabilities() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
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
            className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 rounded-full px-4 py-2 mb-6"
          >
            <Code className="h-4 w-4" />
            <span className="text-sm font-semibold">Technical Excellence</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Deep Technical
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Strong capabilities across modern technology stacks with in-house development expertise and specialized
            talent pools for enterprise-grade solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl w-fit mb-4 shadow-lg">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{capability.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{capability.description}</p>

                <div className="flex flex-wrap gap-2">
                  {capability.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-purple-100 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* In-House Development Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">In-House Development Excellence</h3>
          <p className="text-purple-100 text-lg mb-6 max-w-3xl mx-auto">
            Our dedicated in-house development team specializes in Java, Machine Learning, Big Data, and building
            automation products that enhance recruitment efficiency and client satisfaction.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold mb-1">Java/J2EE</div>
              <div className="text-purple-200 text-sm">Enterprise Development</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">ML/AI</div>
              <div className="text-purple-200 text-sm">Intelligent Automation</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Big Data</div>
              <div className="text-purple-200 text-sm">Analytics & Insights</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Automation</div>
              <div className="text-purple-200 text-sm">Product Development</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
