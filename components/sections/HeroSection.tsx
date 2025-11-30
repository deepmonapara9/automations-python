'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { fadeInUp, staggerContainer } from '@/lib/motion'
import { glassmorphism } from '@/lib/theme'

export function HeroSection() {
  return (
    <SectionContainer className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background subtle shapes */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <motion.div
        className="w-full max-w-5xl text-center"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Glassmorphism Hero Panel */}
        <motion.div
          className="mx-auto max-w-4xl glass-panel rounded-2xl p-12 md:p-16 lg:p-24"
          style={{
            background: glassmorphism.panel.background,
            border: glassmorphism.panel.border,
            backdropFilter: glassmorphism.panel.backdropFilter,
            borderRadius: '18px',
          }}
          variants={fadeInUp}
        >
          {/* Main Headline */}
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
          >
            AutoSyncer
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-xl md:text-2xl text-text-muted mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            Production-ready automation sync for modern teams.
            Build faster, deploy smarter, scale seamlessly.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            variants={fadeInUp}
            transition={{ delay: 0.3 }}
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent-hover text-white text-lg px-8 py-4 h-14"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border hover:border-border-hover text-foreground text-lg px-8 py-4 h-14"
              leftIcon={<Play className="h-5 w-5" />}
            >
              Watch Demo
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            className="space-y-4"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <p className="text-text-muted text-sm">
              Trusted by teams at leading companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {['Linear', 'Vercel', 'Raycast', 'Supabase', 'Stripe'].map((company, index) => (
                <motion.div
                  key={company}
                  className="text-foreground text-lg font-medium"
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {company}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionContainer>
  )
}