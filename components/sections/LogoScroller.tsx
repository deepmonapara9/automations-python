'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { SectionContainer } from '@/components/layout/SectionContainer'

const logos = [
  'Linear', 'Vercel', 'Raycast', 'Supabase', 'Stripe',
  'Prisma', 'PlanetScale', 'Fly.io', 'Cloudflare', 'Railway',
  'Neon', 'Replicache', 'Turso', 'Convex', 'Sentry'
]

export function LogoScroller() {
  return (
    <SectionContainer className="py-16 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-medium text-foreground">
          Trusted by modern teams worldwide
        </h2>
        <p className="text-text-muted mt-2">
          Join thousands of developers building the future
        </p>
      </div>

      {/* Scrolling logos */}
      <div className="relative">
        {/* Gradient edges for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          className="flex space-x-12"
          animate={{
            x: [0, -50 * logos.length]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop"
          }}
          style={{ width: `${logos.length * 200}px` }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <motion.div
              key={`${logo}-${index}`}
              className="flex items-center justify-center w-48 h-12 text-foreground text-sm font-medium"
              whileHover={{ scale: 1.1, opacity: 1 }}
              style={{ opacity: 0.6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  )
}