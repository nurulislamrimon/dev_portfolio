"use client"

import { motion } from "framer-motion"
import { ExternalLink, GitBranch } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useInView } from "@/lib/useInView"

const projects = [
  {
    title: "Elite Commerce",
    description:
      "Enterprise eCommerce ecosystem with comprehensive dashboard, RESTful API, and cross-platform mobile application built for scale.",
    tags: ["Next.js", "Node.js", "MongoDB", "React Native"],
    gradient: "from-blue-600/20 via-purple-600/20 to-pink-600/20",
    border: "border-blue-500/20 hover:border-blue-500/40",
  },
  {
    title: "Expert Squad",
    description:
      "Full-service software agency platform enabling businesses to design, develop, and launch digital products with expert guidance.",
    tags: ["React", "TypeScript", "Prisma", "PostgreSQL"],
    gradient: "from-emerald-600/20 via-teal-600/20 to-cyan-600/20",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    title: "SaaS Platform",
    description:
      "Scalable multi-tenant business management solution with real-time analytics, role-based access, and cloud-native architecture.",
    tags: ["Next.js", "Express", "MongoDB", "Docker", "AWS"],
    gradient: "from-amber-600/20 via-orange-600/20 to-red-600/20",
    border: "border-amber-500/20 hover:border-amber-500/40",
  },
]

export function Projects() {
  const { ref, inView } = useInView()

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Featured Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Work that speaks for itself
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Each project represents a unique challenge solved with clean architecture and modern technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.6 }}
            >
              <Card
                className={`group overflow-hidden ${project.border} transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/5`}
              >
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="relative z-10 text-center p-6">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 backdrop-blur flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <path d="M9 3v18" />
                        <path d="M3 9h18" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button size="sm" variant="default" asChild>
                      <a href="#">
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <a href="#">
                    <GitBranch className="w-3.5 h-3.5" />
                    GitHub
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
