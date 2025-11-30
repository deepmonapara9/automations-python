import React from 'react'
import { cn } from '@/lib/utils'

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  id?: string
  as?: keyof JSX.IntrinsicElements
}

const sizeClasses = {
  sm: 'py-12',
  md: 'py-16',
  lg: 'py-20',
  xl: 'py-24'
}

export function SectionContainer({
  children,
  className = "",
  size = 'lg',
  id,
  as: Component = 'section'
}: SectionContainerProps) {
  return (
    <Component
      id={id}
      className={cn(
        "w-full",
        sizeClasses[size],
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </Component>
  )
}