"use client"

import { motion } from "framer-motion"
import { Briefcase, Building2, Code, Rocket } from "lucide-react"
import { useInView } from "@/lib/useInView"

const experiences = [
  {
    icon: Building2,
    title: "Co-Founder",
    company: "Expert Squad",
    period: "2023 — Present",
    description:
      "Leading a team of developers to deliver high-quality digital products. Driving business growth and technical strategy.",
    color: "text-blue-400",
    border: "border-blue-500/20",
    glow: "shadow-blue-500/10",
  },
  {
    icon: Code,
    title: "Full Stack MERN Developer",
    company: "Freelance & Agencies",
    period: "2021 — Present",
    description:
      "Building scalable web applications with the MERN stack. Delivered 20+ projects for global clients across various industries.",
    color: "text-purple-400",
    border: "border-purple-500/20",
    glow: "shadow-purple-500/10",
  },
  {
    icon: Rocket,
    title: "Software Architect",
    company: "Various Projects",
    period: "2020 — Present",
    description:
      "Designing system architecture for SaaS platforms, eCommerce solutions, and enterprise applications.",
    color: "text-emerald-400",
    border: "border-emerald-500/20",
    glow: "shadow-emerald-500/10",
  },
  {
    icon: Briefcase,
    title: "Agency Builder",
    company: "Expert Squad",
    period: "2023 — Present",
    description:
      "Building a software agency from the ground up. Establishing processes, culture, and client relationships.",
    color: "text-amber-400",
    border: "border-amber-500/20",
    glow: "shadow-amber-500/10",
  },
]

export function Experience() {
  const { ref, inView } = useInView()

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            My professional journey
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 * i, duration: 0.5 }}
                className="relative pl-20"
              >
                <div
                  className={`absolute left-4 w-9 h-9 rounded-full bg-black border ${exp.border} flex items-center justify-center shadow-lg ${exp.glow}`}
                >
                  <exp.icon className={`w-4 h-4 ${exp.color}`} />
                </div>

                <div className="glass rounded-xl p-6 glass-hover">
                  <span className={`text-xs font-medium ${exp.color} uppercase tracking-wider`}>
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-blue-400/80 font-medium">
                    {exp.company}
                  </p>
                  <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
