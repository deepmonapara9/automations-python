'use client'

import React, { useEffect, useRef } from 'react'
import { createLenisInstance, startLenis, stopLenis, defaultLenisOptions } from '@/lib/lenis'

interface LenisProviderProps {
  children: React.ReactNode
  options?: Partial<typeof defaultLenisOptions>
}

export function LenisProvider({ children, options = {} }: LenisProviderProps) {
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    // Create Lenis instance
    const lenis = createLenisInstance(options)
    lenisRef.current = lenis

    // Store in window for global access
    window.lenis = lenis

    // Start animation loop
    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    startLenis()
    rafId = requestAnimationFrame(raf)

    // Handle resize
    const handleResize = () => {
      if (lenis) {
        lenis.resize()
      }
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(rafId)
      if (lenisRef.current) {
        lenisRef.current.destroy()
        delete window.lenis
      }
      stopLenis()
    }
  }, [options])

  return <>{children}</>
}