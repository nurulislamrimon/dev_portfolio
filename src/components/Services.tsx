"use client"

import { motion } from "framer-motion"
import {
  Globe,
  Smartphone,
  Building2,
  Code2,
  Cloud,
  Palette,
  Cog,
  Users,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { useInView } from "@/lib/useInView"

const services = [
  {
    icon: Globe,
    title: "Web Application Development",
    description: "Full-stack web applications built with React, Next.js, and Node.js. Scalable, performant, and secure.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    featured: true,
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Cross-platform mobile apps using React Native and Flutter.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Building2,
    title: "SaaS Development",
    description: "Multi-tenant platforms with subscription management and analytics.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Code2,
    title: "API Development",
    description: "RESTful and GraphQL APIs designed for security and scale.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Cloud,
    title: "Cloud Deployment",
    description: "AWS, Docker, and CI/CD for reliable production environments.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Palette,
    title: "UI Integration",
    description: "Pixel-perfect UI with Tailwind, Framer Motion, and design systems.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Cog,
    title: "Business Automation",
    description: "Custom workflows and automation for operational efficiency.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Users,
    title: "Technical Consulting",
    description: "Architecture review and strategic technology guidance.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
]

export function Services() {
  const { ref, inView } = useInView()

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            What I can do for you
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            End-to-end development services from concept to deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0, duration: 0.5 }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <Card className="h-full p-8 glass-hover group cursor-default">
              <div className="p-4 rounded-2xl bg-blue-500/10 w-fit mb-5 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Web Application Development
              </h3>
              <p className="text-gray-400 leading-relaxed max-w-lg">
                Full-stack web applications built with React, Next.js, and Node.js.
                Scalable, performant, and secure. From concept to deployment, I deliver
                production-ready solutions that drive business growth.
              </p>
            </Card>
          </motion.div>

          {services.slice(1).map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 * (i + 1), duration: 0.5 }}
            >
              <Card className="h-full p-6 glass-hover group cursor-default">
                <div
                  className={`p-3 rounded-xl ${service.bg} w-fit mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className={`w-5 h-5 ${service.color}`} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
