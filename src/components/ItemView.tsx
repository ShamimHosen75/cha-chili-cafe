import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { Svg } from '../art'
import { useCart } from '../lib/cart'
import { lockScroll, reducedMotion, unlockScroll } from '../lib/scroll'
import AddButton from './AddButton'

export type ViewItem = {
  id: string
  name: string
  bn: string
  sub: string
  price: number
  tint: string
  art: string
  tags: readonly string[]
  copy: string
}

/** Where an item lives on the page: the card it grows out of, and the button that gets focus back. */
export type ViewOrigin = { card: HTMLElement | null; trigger: HTMLElement | null }

type Props = {
  items: ViewItem[]
  start: number
  label: string
  getOrigin: (index: number) => ViewOrigin
  onClosed: () => void
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
const isSheet = () => window.matchMedia('(max-width: 639px)').matches

/** Offset from the viewport centre to the card, so the panel can grow out of it and shrink back. */
function originOffset(card: HTMLElement | null) {
  if (!card) return { x: 0, y: 0, scale: 0.92, rotate: 0 }
  const r = card.getBoundingClientRect()
  const onScreen = r.bottom > 0 && r.top < window.innerHeight
  if (!onScreen) return { x: 0, y: 40, scale: 0.92, rotate: 0 }
  const x = r.left + r.width / 2 - window.innerWidth / 2
  const y = r.top + r.height / 2 - window.innerHeight / 2
  return { x, y, scale: 0.42, rotate: x > 0 ? 4 : x < 0 ? -4 : 0 }
}

export default function ItemView({ items, start, label, getOrigin, onClosed }: Props) {
  const [index, setIndex] = useState(start)
  const item = items[index]
  const { items: bag } = useCart()
  const inBag = bag[item.id] ?? 0

  const overlay = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const openTl = useRef<gsap.core.Timeline | null>(null)
  const closing = useRef(false)
  const swapping = useRef(false)
  const swapDir = useRef<1 | -1 | 0>(0)
  const indexRef = useRef(index)
  const drag = useRef<{ y0: number; t0: number; dy: number } | null>(null)
  const reduce = reducedMotion()

  // Open: freeze the page, then let the panel grow out of its card (or rise as a sheet on phones).
  useLayoutEffect(() => {
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    lockScroll()
    const q = gsap.utils.selector(overlay)
    gsap.set(panel.current, { backgroundColor: items[start].tint })

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.from(overlay.current, { autoAlpha: 0, duration: 0.25, ease: 'none' })
        return
      }
      const tl = gsap.timeline()
      tl.from(backdrop.current, { autoAlpha: 0, duration: 0.55, ease: 'power2.out' }, 0)
      if (isSheet()) {
        tl.from(panel.current, { yPercent: 100, duration: 0.8, ease: 'expo.out' }, 0)
      } else {
        const o = originOffset(getOrigin(start).card)
        tl.from(panel.current, { ...o, duration: 0.95, ease: 'expo.out' }, 0)
          .from(panel.current, { opacity: 0, duration: 0.3, ease: 'power1.out' }, 0)
      }
      tl.from(q('.iv-art'), { scale: 0.8, rotate: -8, y: 34, duration: 1.2, ease: 'expo.out' }, 0.1)
        .from(q('.iv-reveal'), { y: 28, autoAlpha: 0, stagger: 0.055, duration: 0.85, ease: 'expo.out' }, 0.16)
      openTl.current = tl
      // a slow idle bob so the art feels alive while you read
      gsap.to(q('.iv-float'), { y: -10, rotate: 1.2, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.9 })
    }, overlay)

    // focus the dialog itself: screen readers announce it, and touch users do not get a ring on the close button
    panel.current?.focus({ preventScroll: true })
    return () => {
      ctx.revert()
      root?.removeAttribute('inert')
      unlockScroll()
      // hand focus back to the item you ended on; if its card has not scrolled into view yet, to the one you opened
      const back = getOrigin(indexRef.current).trigger
      back?.focus({ preventScroll: true })
      if (document.activeElement !== back) getOrigin(start).trigger?.focus({ preventScroll: true })
    }
    // runs once per open; start and getOrigin are fixed for this popup's life
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    openTl.current?.kill()
    if (reduce) {
      gsap.to(overlay.current, { autoAlpha: 0, duration: 0.2, ease: 'none', onComplete: onClosed })
      return
    }
    const q = gsap.utils.selector(overlay)
    const tl = gsap.timeline({ onComplete: onClosed })
    tl.to(q('.iv-reveal'), { autoAlpha: 0, y: 12, duration: 0.2, stagger: 0.015, ease: 'power2.in', overwrite: 'auto' }, 0)
    if (isSheet()) {
      tl.to(panel.current, { yPercent: 100, duration: 0.5, ease: 'power3.in' }, 0)
    } else {
      const o = originOffset(getOrigin(indexRef.current).card)
      tl.to(panel.current, { ...o, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 0.04)
    }
    tl.to(backdrop.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.05)
  }, [getOrigin, onClosed, reduce])

  const go = useCallback((dir: 1 | -1) => {
    if (swapping.current || closing.current) return
    const next = (indexRef.current + dir + items.length) % items.length
    swapDir.current = dir
    if (reduce) { setIndex(next); return }
    swapping.current = true
    const q = gsap.utils.selector(overlay)
    gsap.to(q('.iv-swap'), {
      x: -36 * dir, autoAlpha: 0, duration: 0.22, stagger: 0.015, ease: 'power2.in', overwrite: 'auto',
      onComplete: () => setIndex(next),
    })
  }, [items.length, reduce])

  useLayoutEffect(() => { indexRef.current = index }, [index])

  // Swap in the next item: slide the new content in from the side it came from, and blend the tint.
  useLayoutEffect(() => {
    const dir = swapDir.current
    if (!dir) return
    gsap.to(panel.current, { backgroundColor: item.tint, duration: reduce ? 0 : 0.6, ease: 'power2.out' })
    if (reduce) return
    const q = gsap.utils.selector(overlay)
    q('.iv-scroll')[0]?.scrollTo({ top: 0 })
    gsap.fromTo(q('.iv-swap'), { x: 36 * dir, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.7, stagger: 0.035, ease: 'expo.out', overwrite: 'auto',
      onComplete: () => { swapping.current = false },
    })
  }, [index, item.tint, reduce])

  // Esc closes, arrows browse, Tab stays inside the popup.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return }
      if (e.key === 'ArrowRight') { go(1); return }
      if (e.key === 'ArrowLeft') { go(-1); return }
      if (e.key !== 'Tab' || !panel.current) return
      const els = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (!els.length) return
      const first = els[0]
      const last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      else if (!panel.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [close, go])

  // Phones: drag the sheet down by its top to dismiss it.
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!isSheet() || closing.current || (e.target as Element).closest('button')) return
    openTl.current?.progress(1)
    drag.current = { y0: e.clientY, t0: performance.now(), dy: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const raw = e.clientY - d.y0
    d.dy = raw > 0 ? raw : raw / 6 // resist upward pulls
    gsap.set(panel.current, { y: d.dy })
    gsap.set(backdrop.current, { opacity: 1 - Math.max(0, d.dy) / 700 })
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const speed = d.dy / Math.max(1, performance.now() - d.t0)
    if (d.dy > 120 || (d.dy > 30 && speed > 0.55)) { close(); return }
    gsap.to(panel.current, { y: 0, duration: 0.55, ease: 'expo.out' })
    gsap.to(backdrop.current, { opacity: 1, duration: 0.4 })
  }

  const n = (i: number) => String(i + 1).padStart(2, '0')
  const prev = items[(index - 1 + items.length) % items.length]
  const next = items[(index + 1) % items.length]

  return createPortal(
    <div ref={overlay} className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div ref={backdrop} onClick={close} aria-hidden className="absolute inset-0 bg-bark/60 backdrop-blur-[6px]" />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="iv-title"
        aria-describedby="iv-copy"
        tabIndex={-1}
        className="relative outline-none flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[2rem] text-bark shadow-[0_40px_120px_-30px_rgba(20,8,2,.7)] will-change-transform sm:grid sm:max-h-[min(88vh,660px)] sm:max-w-[980px] sm:grid-cols-[1.05fr_1fr] sm:rounded-[2rem]"
      >
        {/* art side: also the drag handle on phones */}
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="relative shrink-0 touch-none select-none bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,.55),transparent_62%)] sm:touch-auto"
        >
          <div aria-hidden className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-bark/25 sm:hidden" />
          <div className="iv-reveal absolute left-5 top-5 sm:left-7 sm:top-7">
            <span className="iv-swap eyebrow block text-bark/55">{label} · {n(index)} / {n(items.length - 1)}</span>
          </div>
          <div className="iv-float flex h-[30svh] items-center justify-center px-8 pb-3 pt-9 sm:h-full sm:min-h-[460px] sm:p-12">
            <Svg name={item.art} className="iv-art iv-swap h-full w-full max-w-[460px] drop-shadow-[0_24px_30px_rgba(60,30,10,.25)] sm:max-h-[400px]" />
          </div>
        </div>

        {/* details side */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div data-lenis-prevent className="iv-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-4 pt-1 sm:px-10 sm:pt-14">
            <p className="iv-reveal iv-swap eyebrow text-bark/55">{item.sub}</p>
            <h2 id="iv-title" className="iv-reveal iv-swap display mt-3 text-[clamp(2.3rem,4.6vw,3.7rem)]">{item.name}</h2>
            <p lang="bn" className="iv-reveal iv-swap bangla mt-1 text-[26px] font-medium text-bark/60">{item.bn}</p>
            <p id="iv-copy" className="iv-reveal iv-swap mt-5 max-w-md text-[15.5px] leading-relaxed text-bark/75">{item.copy}</p>
            <div className="iv-reveal iv-swap mt-5 flex flex-wrap gap-1.5">
              {item.tags.map((t) => <span key={t} className="eyebrow rounded-full border border-bark/20 px-2.5 py-1.5 text-[9.5px]">{t}</span>)}
            </div>
          </div>

          {/* stays pinned under the copy, so price and Add are always in reach on phones */}
          <div className="iv-reveal shrink-0 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-8">
            <div className="flex items-end justify-between gap-4 border-t border-bark/15 pt-4 sm:pt-5">
              <div>
                <p className="eyebrow text-[10px] text-bark/55">Per serve</p>
                <p className="iv-swap font-serif text-[34px] font-bold leading-none sm:text-[40px]"><span className="bangla">৳</span>{item.price}</p>
                <p aria-live="polite" className={`eyebrow mt-2 h-3 text-[10px] text-chili transition-opacity duration-300 ${inBag ? 'opacity-100' : 'opacity-0'}`}>
                  {inBag ? `${inBag} in your order` : ''}
                </p>
              </div>
              <AddButton key={item.id} id={item.id} large />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 sm:mt-5">
              <button onClick={() => go(-1)} className="group flex min-w-0 items-center gap-2 rounded-full py-2 pr-3 text-sm text-bark/70 transition-colors hover:text-chili" aria-label={`Previous: ${prev.name}`}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-bark/20 transition-transform duration-300 group-hover:-translate-x-1">←</span>
                <span className="truncate">{prev.name}</span>
              </button>
              <button onClick={() => go(1)} className="group flex min-w-0 items-center gap-2 rounded-full py-2 pl-3 text-sm text-bark/70 transition-colors hover:text-chili" aria-label={`Next: ${next.name}`}>
                <span className="truncate">{next.name}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-bark/20 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={close}
          aria-label="Close"
          className="iv-close absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-bark text-cream transition-[transform,background-color] duration-300 hover:rotate-90 hover:bg-chili focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chili sm:right-5 sm:top-5"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>,
    document.body,
  )
}
