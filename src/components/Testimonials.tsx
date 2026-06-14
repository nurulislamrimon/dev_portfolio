"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useInView } from "@/lib/useInView"

const testimonials = [
  {
    quote:
      "Rimon delivered an exceptional SaaS platform that exceeded our expectations. His technical expertise and attention to detail made the entire process seamless.",
    author: "Alex Chen",
    role: "CEO, TechFlow",
    rating: 5,
  },
  {
    quote:
      "Working with Rimon was a game-changer for our eCommerce business. The platform he built is robust, scalable, and beautifully designed.",
    author: "Sarah Mitchell",
    role: "Founder, Modern Retail",
    rating: 5,
  },
  {
    quote:
      "Rimon's ability to translate complex requirements into elegant solutions is remarkable. He's not just a developer — he's a true technology partner.",
    author: "James Park",
    role: "CTO, DataSync",
    rating: 5,
  },
]

export function Testimonials() {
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
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Kind words from clients
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.5 }}
            >
              <Card className="p-6 glass-hover h-full flex flex-col">
                <Quote className="w-8 h-8 text-blue-500/30 mb-4" />
                <p className="text-sm text-gray-300 leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="text-sm font-medium text-white">{t.author}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
