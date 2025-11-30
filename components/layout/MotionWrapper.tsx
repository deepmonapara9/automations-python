'use client'

import React from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { pageTransition } from '@/lib/motion'

interface MotionWrapperProps {
  children: React.ReactNode
  className?: string
  variants?: Variants
  initial?: string
  animate?: string
  exit?: string
  transition?: any
}

export function MotionWrapper({
  children,
  className = "",
  variants,
  initial = "initial",
  animate = "animate",
  exit = "exit",
  transition = pageTransition.transition
}: MotionWrapperProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={className}
        variants={variants || pageTransition}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  initialDelay?: number
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
  initialDelay = 0.2
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={{
        initial: { opacity: 0 },
        animate: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: initialDelay,
          }
        },
        exit: {
          opacity: 0,
          transition: {
            staggerChildren: 0.05,
            staggerDirection: -1
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: React.ReactNode
  className?: string
  duration?: number
}

export function StaggerItem({
  children,
  className = "",
  duration = 0.6
}: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: {
          opacity: 1,
          y: 0,
          transition: {
            duration,
            ease: [0.16, 1, 0.3, 1]
          }
        },
        exit: {
          opacity: 0,
          y: -20,
          transition: {
            duration: duration * 0.5,
            ease: [0.16, 1, 0.3, 1]
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}