import Lenis from 'lenis'

export interface LenisOptions {
  duration?: number
  easing?: (t: number) => number
  direction?: 'vertical' | 'horizontal'
  gestureDirection?: 'vertical' | 'horizontal' | 'both'
  smooth?: boolean
  mouseMultiplier?: number
  smoothTouch?: boolean
  touchMultiplier?: number
  infinite?: boolean
  autoResize?: boolean
  content?: HTMLElement
  wrapperElement?: HTMLElement
  wheelEventsTarget?: HTMLElement | Window
  touchEventsTarget?: HTMLElement | Window
  normalizeWheelDelta?: boolean
  syncTouch?: boolean
  syncTouchLerp?: number
  touchInertiaMultiplier?: number
  touchLerp?: number
  lerp?: number
  resize?: boolean
  orientation?: 'vertical' | 'horizontal'
  gestureOrientation?: 'vertical' | 'horizontal' | 'both'
  wheelMultiplier?: number
  wheelDuration?: number
  scrollFromAnywhere?: boolean
  emulateScroll?: boolean
}

export const defaultLenisOptions: LenisOptions = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // cubic-bezier(0.16, 1, 0.3, 1)
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 0.8,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
  autoResize: true,
  wheelEventsTarget: window,
  touchEventsTarget: window,
  normalizeWheelDelta: true,
  syncTouch: false,
  syncTouchLerp: 0.075,
  touchInertiaMultiplier: 35,
  touchLerp: 0.1,
  lerp: 0.075,
  resize: true,
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  wheelMultiplier: 0.8,
  wheelDuration: 1.2,
  scrollFromAnywhere: false,
  emulateScroll: false,
}

export function createLenisInstance(options: Partial<LenisOptions> = {}): Lenis {
  const mergedOptions = { ...defaultLenisOptions, ...options }
  return new Lenis(mergedOptions)
}

export function raf(time: number) {
  const lenis = window.lenis
  if (lenis) {
    lenis.raf(time)
  }
  requestAnimationFrame(raf)
}

export function startLenis() {
  requestAnimationFrame(raf)
}

export function stopLenis() {
  const lenis = window.lenis
  if (lenis) {
    lenis.destroy()
  }
}

export function scrollToTop() {
  const lenis = window.lenis
  if (lenis) {
    lenis.scrollTo('top', { offset: 0, immediate: false })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

export function scrollToElement(
  element: string | HTMLElement,
  options: {
    offset?: number
    duration?: number
    immediate?: boolean
    lock?: boolean
    onComplete?: () => void
  } = {}
) {
  const lenis = window.lenis
  const target = typeof element === 'string' ? document.querySelector(element) : element

  if (!target) return

  const defaultOptions = {
    offset: 0,
    duration: 1.2,
    immediate: false,
    lock: false,
    onComplete: undefined,
    ...options
  }

  if (lenis) {
    lenis.scrollTo(target, defaultOptions)
  } else {
    target.scrollIntoView({
      behavior: defaultOptions.immediate ? 'auto' : 'smooth',
      block: 'start'
    })
    defaultOptions.onComplete?.()
  }
}

// Extend Window interface to include lenis
declare global {
  interface Window {
    lenis?: Lenis
  }
}