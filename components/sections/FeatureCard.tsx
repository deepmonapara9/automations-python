'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Layers, Globe } from 'lucide-react'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { glassmorphism } from '@/lib/theme'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
  index?: number
}

export function FeatureCard({ icon, title, description, className, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      <Card
        variant="glass"
        className="h-full group cursor-pointer glass-card border-border hover:border-border-hover transition-all duration-300"
        style={{
          background: glassmorphism.card.background,
          border: glassmorphism.card.border,
          backdropFilter: glassmorphism.card.backdropFilter,
          borderRadius: '16px',
          padding: '32px'
        }}
      >
        <CardContent className="p-0">
          {/* Icon */}
          <motion.div
            className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300"
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-accent">
              {icon}
            </div>
          </motion.div>

          {/* Content */}
          <CardTitle className="text-xl font-semibold mb-3 text-foreground group-hover:text-accent transition-colors duration-300">
            {title}
          </CardTitle>

          <CardDescription className="text-base text-text-muted leading-relaxed mb-4">
            {description}
          </CardDescription>

          {/* Arrow indicator */}
          <motion.div
            className="flex items-center text-accent font-medium text-sm"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            Learn more
            <ArrowRight className="ml-2 h-4 w-4" />
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function FeaturesGrid() {
  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Automate your workflows in seconds, not hours. Experience blazing-fast performance with our optimized infrastructure."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Enterprise Security",
      description: "Bank-grade encryption and SOC 2 compliance keep your data safe and secure across all environments."
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Integrations",
      description: "Seamlessly connect with your favorite tools. GitHub, Slack, Notion, and 100+ more integrations available."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Scale",
      description: "Deploy anywhere in the world with our global CDN and edge computing network for sub-second response times."
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {features.map((feature, index) => (
        <FeatureCard
          key={feature.title}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
          index={index}
        />
      ))}
    </div>
  )
}