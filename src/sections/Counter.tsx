import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Svg } from '../art'
import { useCart } from '../lib/cart'
import { KITCHEN, MENU } from '../lib/data'

function AddButton({ id }: { id: string }) {
  const { add } = useCart()
  const [done, setDone] = useState(false)
  return (
    <button
      onClick={() => { add(id); setDone(true); window.setTimeout(() => setDone(false), 1100) }}
      className="relative overflow-hidden rounded-full bg-bark px-4 py-2 text-xs font-medium text-cream transition-colors duration-300 hover:bg-chili"
    >
      <span className={`block transition-transform duration-300 ease-out ${done ? '-translate-y-[180%]' : ''}`}>Add +</span>
      <span className={`absolute inset-0 grid place-items-center transition-transform duration-300 ease-out ${done ? '' : 'translate-y-[180%]'}`}>Added ✓</span>
    </button>
  )
}

export default function Counter() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    gsap.from(q('.counter-head > *'), { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: q('.counter-head')[0], start: 'top 82%' } })
    ScrollTriggerBatch(q('.menu-card'))
    ScrollTriggerBatch(q('.kitchen-card'))
    gsap.to(q('.stamp'), { rotate: 360, duration: 24, repeat: -1, ease: 'none' })
    gsap.to(q('.stamp-wrap'), { y: 80, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })

    // smooth hover parallax on card art (desktop pointers only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      q('.menu-card').forEach((card: HTMLElement) => {
        const art = card.querySelector('.card-art')
        const xTo = gsap.quickTo(art, 'x', { duration: 0.6, ease: 'power3.out' })
        const yTo = gsap.quickTo(art, 'y', { duration: 0.6, ease: 'power3.out' })
        const rTo = gsap.quickTo(art, 'rotate', { duration: 0.6, ease: 'power3.out' })
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5
          const y = (e.clientY - r.top) / r.height - 0.5
          xTo(x * 16); yTo(y * 12); rTo(x * 4)
        })
        card.addEventListener('pointerleave', () => { xTo(0); yTo(0); rTo(0) })
      })
    }
  }, { scope: root })

  return (
    <section id="the-counter" ref={root} className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="stamp-wrap absolute right-[6%] top-24 hidden md:block" aria-hidden><Svg name="counter-stamp" className="stamp h-24 w-24" /></div>
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="counter-head grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow mb-4 text-chili">08 · The counter</p>
            <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)]">Cha, and<br /><span className="text-chili">what goes with it.</span></h2>
            <p lang="bn" className="bangla mt-3 text-xl text-bark/60">চা, আর সাথে যা কিছু</p>
          </div>
          <div className="md:pb-3">
            <p className="eyebrow mb-3 text-bark/50">The daily counter · small batch</p>
            <p className="max-w-sm text-bark/70">Six things we will never take off the menu. The biscuits are baked upstairs at four every morning; everything else is made when you ask.</p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((m, i) => (
            <article key={m.id} className="menu-card group flex flex-col rounded-[1.75rem] p-5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(60,30,10,.45)]" style={{ background: m.tint }}>
              <div className="flex items-center justify-between">
                <span className="eyebrow text-bark/50">{String(i + 1).padStart(2, '0')} / 06</span>
                <span className="rounded-full bg-bark px-2.5 py-1 font-mono text-[11px] text-cream"><span className="bangla">৳</span>{m.price}</span>
              </div>
              <Svg name={m.art} className="card-art -mx-2 mt-1 will-change-transform" />
              <h3 className="mt-2 font-serif text-[26px] font-bold leading-tight">{m.name} <span lang="bn" className="bangla text-[18px] font-medium text-bark/55">{m.bn}</span></h3>
              <p className="eyebrow mt-1 text-[10px] text-bark/55">{m.sub}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-bark/70">{m.copy}</p>
              <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                {m.tags.map((t) => <span key={t} className="eyebrow rounded-full border border-bark/20 px-2 py-1 text-[9px]">{t}</span>)}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-bark/10 pt-4">
                <span className="eyebrow text-[10px] text-bark/55">Per serve · <span className="bangla">৳</span>{m.price}</span>
                <AddButton id={m.id} />
              </div>
            </article>
          ))}
        </div>

        <div id="from-the-kitchen" className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-[clamp(2rem,4vw,3.2rem)]">From the kitchen, <span className="text-chili">till it runs out.</span></h3>
            <p className="eyebrow text-bark/50">Hot plates · 8 am onwards</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {KITCHEN.map((k) => (
              <article key={k.name} className="kitchen-card group">
                <div className="relative overflow-hidden rounded-2xl">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-bark px-2 py-1 font-mono text-[10px] text-cream"><span className="bangla">৳</span>{k.price}</span>
                  <Svg name={k.art} className="transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-lg font-bold leading-tight">{k.name}</h4>
                    <p className="eyebrow mt-1 text-[9px] text-bark/50">{k.note}</p>
                  </div>
                  <AddButton id={k.name} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Reveal cards in rows as they enter, rather than one trigger per card. */
function ScrollTriggerBatch(els: Element[]) {
  gsap.set(els, { y: 60, autoAlpha: 0 })
  ScrollTrigger.batch(els, {
    start: 'top 90%',
    onEnter: (b) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08, ease: 'expo.out', overwrite: true }),
  })
}
