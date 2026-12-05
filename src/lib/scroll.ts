import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// Phones fire resize when the address bar shows or hides; ignoring it stops pinned scenes from jumping.
ScrollTrigger.config({ ignoreMobileResize: true })
gsap.defaults({ ease: 'power2.out' })

let lenis: Lenis | null = null

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScroll() {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({
    lerp: 0.09,            // softer glide without feeling floaty
    wheelMultiplier: 0.9,  // a touch slower per wheel notch, so pinned scenes read clearly
    touchMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,      // keep native momentum on phones: it is smoother than emulated touch
  })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t: number) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = id === 'top' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) lenis.scrollTo(el as HTMLElement | number, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else if (el === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  else (el as HTMLElement).scrollIntoView({ behavior: 'smooth' })
}

/** Pause the SVG's CSS loops (flames, bubbles, steam) whenever the section is off screen. */
export function liveWhileVisible(el: Element | null) {
  if (!el) return
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: { targets: el, className: 'is-live' } })
}

/** Freeze the page under a modal. Pads for the scrollbar so the layout does not jump sideways. */
export function lockScroll() {
  const gap = window.innerWidth - document.documentElement.clientWidth
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  if (gap > 0) document.body.style.paddingRight = `${gap}px`
}

export function unlockScroll() {
  document.documentElement.style.overflow = ''
  document.body.style.paddingRight = ''
  lenis?.start()
}
