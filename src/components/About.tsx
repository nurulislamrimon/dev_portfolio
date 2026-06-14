"use client"

import { motion } from "framer-motion"
import { Code, Briefcase, Users, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useInView } from "@/lib/useInView"

const stats = [
  { icon: Code, value: "20+", label: "Projects Completed" },
  { icon: Briefcase, value: "5+", label: "Years of Experience" },
  { icon: Users, value: "30+", label: "Clients Served" },
  { icon: Zap, value: "15+", label: "Technologies Used" },
]

export function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase"
            >
              About Me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Turning ideas into{" "}
              <span className="text-gradient">digital reality.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6 text-lg text-gray-400 leading-relaxed"
            >
              I&apos;m <span className="text-white font-medium">Nurul Islam Rimon</span>, Co-Founder of{" "}
              <span className="text-white font-medium">Expert Squad</span>. I help startups and businesses
              transform ideas into scalable digital products using modern technologies. My expertise spans
              SaaS applications, eCommerce platforms, APIs, and cloud-based solutions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-4 text-lg text-gray-400 leading-relaxed"
            >
              Every project I take on is driven by a commitment to quality, performance, and clean
              architecture. I don&apos;t just write code — I build solutions that make a lasting impact.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
              >
                <Card className="p-6 glass-hover group cursor-default">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
