"use client"

import { motion } from "framer-motion"
import { useInView } from "@/lib/useInView"

export function Footer() {
  const { ref, inView } = useInView()

  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500"
        >
          <p>
            &copy; {new Date().getFullYear()} Nurul Islam Rimon. All rights reserved.
          </p>
          <p className="text-center md:text-right">
            Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
