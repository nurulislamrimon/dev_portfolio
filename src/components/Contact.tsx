"use client"

import { motion } from "framer-motion"
import { ArrowRight, Mail, ExternalLink, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useInView } from "@/lib/useInView"

export function Contact() {
  const { ref, inView } = useInView()

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto gradient-border"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase"
          >
            Let&apos;s Connect
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Have an idea? Let&apos;s build something{" "}
            <span className="text-gradient">extraordinary.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Whether you have a clear vision or just a spark of an idea, I&apos;m here to help
            you bring it to life. Let&apos;s discuss how we can work together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" asChild>
              <a href="#">
                Schedule Discovery Call
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="mailto:hello@expertsquad.net">
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
                LinkedIn
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 text-sm"
          >
            <a
              href="https://expertsquad.net"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4" />
              expertsquad.net
            </a>
            <a
              href="mailto:hello@expertsquad.net"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              hello@expertsquad.net
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
