'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

interface DashboardCardProps {
  title: string
  value?: string | number
  description?: string
  icon?: React.ReactNode
  trend?: {
    value: string
    direction: 'up' | 'down' | 'neutral'
  }
  className?: string
  children?: React.ReactNode
  variant?: 'default' | 'surface' | 'elevated'
  index?: number
  hover?: boolean
}

export function DashboardCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
  children,
  variant = 'default',
  index = 0,
  hover = true
}: DashboardCardProps) {
  const trendColors = {
    up: 'text-success',
    down: 'text-error',
    neutral: 'text-text-muted'
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.05
      }}
      whileHover={hover ? {
        y: -4,
        scale: 1.02,
        transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
      } : undefined}
    >
      <Card
        variant={variant}
        className={cn(
          "h-full border-border hover:border-border-hover transition-all duration-300",
          hover && "hover:shadow-lg hover:shadow-black/10"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-text-muted">
              {title}
            </CardTitle>
            {icon && (
              <motion.div
                className="text-text-muted"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                {icon}
              </motion.div>
            )}
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {value !== undefined && (
            <div className="mb-2">
              <motion.div
                className="text-2xl font-bold text-foreground"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05 + 0.2,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {value}
              </motion.div>
              {trend && (
                <div className={cn("text-sm font-medium", trendColors[trend.direction])}>
                  {trend.direction === 'up' && '↑'}
                  {trend.direction === 'down' && '↓'}
                  {trend.value}
                </div>
              )}
            </div>
          )}

          {description && (
            <p className="text-sm text-text-muted leading-relaxed">
              {description}
            </p>
          )}

          {children && (
            <div className="mt-4">
              {children}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Specialized dashboard card components
export function StatsCard({
  title,
  value,
  trend,
  icon,
  className
}: Omit<DashboardCardProps, 'children' | 'variant' | 'hover'>) {
  return (
    <DashboardCard
      title={title}
      value={value}
      icon={icon}
      trend={trend}
      variant="surface"
      className={className}
    />
  )
}

export function ActivityCard({
  title,
  children,
  className
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <DashboardCard
      title={title}
      variant="elevated"
      className={className}
    >
      {children}
    </DashboardCard>
  )
}

export function ProgressCard({
  title,
  value,
  max = 100,
  label,
  className
}: {
  title: string
  value: number
  max?: number
  label?: string
  className?: string
}) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <DashboardCard
      title={title}
      variant="surface"
      className={className}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">{value}</span>
          {label && (
            <span className="text-sm text-text-muted">{label}</span>
          )}
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <motion.div
            className="bg-accent h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="text-xs text-text-muted">
          {percentage.toFixed(1)}% complete
        </div>
      </div>
    </DashboardCard>
  )
}