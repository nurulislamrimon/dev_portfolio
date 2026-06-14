"use client"

import { motion } from "framer-motion"
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPrisma,
  SiMysql,
  SiTypescript,
  SiFlutter,
  SiDocker,
  SiVercel,
} from "@icons-pack/react-simple-icons"
import { Card } from "@/components/ui/card"
import { useInView } from "@/lib/useInView"

const techs = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React Native", icon: SiReact, color: "#61DAFB" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
]

export function TechStack() {
  const { ref, inView } = useInView()

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Technologies I work with
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A carefully selected set of tools and frameworks I use to build modern, scalable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
            >
              <Card className="p-4 flex flex-col items-center gap-3 group cursor-default gradient-border">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-all duration-300 group-hover:scale-110">
                  <tech.icon
                    className="w-6 h-6 transition-all duration-300"
                    style={{ color: tech.color }}
                  />
                </div>
                <span className="text-xs font-medium text-gray-400 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
