"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play, Shield, Code, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const floatingCards = [
  { icon: Shield, label: "5+ Years Experience", color: "text-blue-400" },
  { icon: Code, label: "20+ Projects Delivered", color: "text-purple-400" },
  { icon: Building2, label: "MERN Stack Expert", color: "text-emerald-400" },
  { icon: Shield, label: "Co-Founder @ Expert Squad", color: "text-amber-400" },
]

function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px]" />
    </div>
  )
}

function GridBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  )
}

function GlowingOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_60px_20px_rgba(59,130,246,0.3)] animate-pulse-glow" />
      <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_60px_20px_rgba(139,92,246,0.3)] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-pink-400 rounded-full shadow-[0_0_60px_20px_rgba(244,114,182,0.3)] animate-pulse-glow" style={{ animationDelay: "4s" }} />
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <AuroraBackground />
      <GridBackground />
      <GlowingOrbs />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Available for new projects
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
            >
              Building software that{" "}
              <span className="text-gradient">helps businesses grow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 text-lg text-gray-400 leading-relaxed max-w-lg"
            >
              Co-Founder at Expert Squad. Full-stack MERN developer specializing in scalable SaaS platforms, eCommerce systems, and business automation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button size="lg" asChild>
                <a href="#contact">
                  Book a Discovery Call
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#projects">
                  View Projects
                  <Play className="w-4 h-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[400px] h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl" />

              <svg className="w-full h-full" viewBox="0 0 400 500" fill="none">
                <rect x="50" y="40" width="300" height="200" rx="16" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <rect x="70" y="60" width="80" height="8" rx="4" fill="rgba(59,130,246,0.5)" />
                <rect x="70" y="80" width="120" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                <rect x="70" y="94" width="90" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                <rect x="70" y="108" width="140" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                <rect x="70" y="130" width="100" height="40" rx="8" fill="rgba(59,130,246,0.15)" />
                <rect x="180" y="130" width="100" height="40" rx="8" fill="rgba(139,92,246,0.15)" />

                <rect x="50" y="260" width="140" height="200" rx="16" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <rect x="210" y="260" width="140" height="200" rx="16" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                <circle cx="90" cy="300" r="20" fill="rgba(59,130,246,0.2)" />
                <rect x="120" y="292" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
                <rect x="120" y="305" width="40" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                <rect x="70" y="340" width="100" height="30" rx="8" fill="rgba(16,185,129,0.15)" />
                <rect x="70" y="380" width="100" height="30" rx="8" fill="rgba(244,114,182,0.15)" />

                <circle cx="250" cy="300" r="20" fill="rgba(139,92,246,0.2)" />
                <rect x="280" y="292" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
                <rect x="280" y="305" width="40" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                <rect x="230" y="340" width="100" height="30" rx="8" fill="rgba(59,130,246,0.15)" />
                <rect x="230" y="380" width="100" height="30" rx="8" fill="rgba(139,92,246,0.15)" />

                <path d="M200 200 L200 260" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

              {floatingCards.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
                  className="absolute glass rounded-xl p-3 flex items-center gap-3 shadow-lg"
                  style={{
                    top: `${20 + i * 22}%`,
                    right: i % 2 === 0 ? "-40px" : "auto",
                    left: i % 2 === 1 ? "-40px" : "auto",
                  }}
                >
                  <div className={`p-2 rounded-lg bg-white/5 ${item.color}`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium whitespace-nowrap text-white">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/10 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-3 rounded-full bg-white/30" />
        </motion.div>
      </motion.div>
    </section>
  )
}
