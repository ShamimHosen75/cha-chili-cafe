import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Svg } from '../art'
import { useCart } from '../lib/cart'
import { BRAND, MENU } from '../lib/data'
import { scrollToId } from '../lib/scroll'

const LINKS = [
  ['The cha', 'the-first-pan'],
  ['The pour', 'the-long-pour'],
  ['House rules', 'house-rules'],
  ['Menu', 'the-counter'],
  ['Dunk test', 'the-dunk-test'],
  ['Find us', 'visit'],
] as const

export default function Header() {
  const { count, bump, items } = useCart()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const badge = useRef<HTMLSpanElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (bump && badge.current) gsap.fromTo(badge.current, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
  }, [bump])

  useEffect(() => {
    const onScroll = () => {
      const darkEls = document.querySelectorAll<HTMLElement>('[data-theme-dark]')
      let isDark = false
      darkEls.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= 36 && r.bottom >= 36) isDark = true
      })
      setDark(isDark)
    }
    let ticking = false
    const onFrame = () => { ticking = false; onScroll() }
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame) } }
    window.addEventListener('scroll', queue, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', queue)
  }, [])

  useEffect(() => {
    if (!panel.current) return
    if (open) {
      gsap.set(panel.current, { display: 'flex' })
      gsap.fromTo(panel.current, { clipPath: 'circle(0% at 95% 4%)' }, { clipPath: 'circle(150% at 95% 4%)', duration: 0.8, ease: 'power3.inOut' })
      gsap.fromTo(panel.current.querySelectorAll('.menu-link'), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, delay: 0.25, duration: 0.7, ease: 'power3.out' })
    } else {
      gsap.to(panel.current, { clipPath: 'circle(0% at 95% 4%)', duration: 0.6, ease: 'power3.inOut', onComplete: () => { gsap.set(panel.current, { display: 'none' }) } })
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), 350)
  }

  const fg = dark && !open ? 'text-cream' : 'text-bark'

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 transition-colors duration-500 sm:px-6 ${fg}`}>
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top') }} className="flex items-center gap-2.5">
          <Svg name="brand-glass" className="w-[22px] md:w-[26px]" />
          <span className="leading-tight">
            <span className="block font-serif text-[17px] font-bold">{BRAND} <span className="text-chili">Café</span></span>
            <span className="eyebrow hidden text-[9px] opacity-60 sm:block">Cha house · <span lang="bn" className="bangla normal-case tracking-normal">পুরান ঢাকা</span></span>
          </span>
        </a>
        <nav className="flex items-center gap-2">
          <button onClick={() => go('the-counter')} className="flex items-center gap-1.5 rounded-full border border-current/25 px-3 py-2 font-mono text-xs" aria-label={`Your order: ${count} items`}>
            <Svg name="icon-bag" className="h-4 w-4" />
            <span ref={badge} className="inline-block min-w-[2ch] text-center">{String(count).padStart(2, '0')}</span>
          </button>
          <button onClick={() => setOpen((o) => !o)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${dark && !open ? 'bg-cream text-bark' : 'bg-bark text-cream'}`} aria-expanded={open}>
            <span className="relative block h-2.5 w-3.5">
              <span className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
            </span>
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </header>

      <div ref={panel} className="fixed inset-0 z-40 hidden flex-col justify-between bg-mustard px-4 pb-8 pt-24 text-bark sm:px-10" style={{ clipPath: 'circle(0% at 95% 4%)' }}>
        <ul className="space-y-1">
          {LINKS.map(([label, id], i) => (
            <li key={id} className="overflow-hidden">
              <button onClick={() => go(id)} className="menu-link group flex items-baseline gap-4 text-left">
                <span className="eyebrow opacity-60">0{i + 1}</span>
                <span className="display text-[clamp(2.6rem,7vw,5.5rem)] transition-colors group-hover:text-chili">{label}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-bark/20 pt-6">
          <div>
            <p className="eyebrow mb-2 opacity-60">Your order</p>
            {count === 0 ? (
              <p className="font-serif text-xl">Empty glass. Add something from the counter.</p>
            ) : (
              <ul className="font-serif text-xl">
                {Object.entries(items).map(([k, v]) => (
                  <li key={k}>{v} × {MENU.find((m) => m.id === k)?.name ?? k}</li>
                ))}
              </ul>
            )}
          </div>
          <p className="eyebrow opacity-70">Open 6 am to 11 pm · the pan is always on</p>
        </div>
      </div>
    </>
  )
}
