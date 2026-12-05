import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'
import { liveWhileVisible } from '../lib/scroll'

const STEPS = [
  { n: '01', time: '5:40 am · the first pan', a: 'Ginger first.', b: 'Always pounded.', copy: 'Every spice goes into the water whole and bruised, never as a powder. Then two heaped spoons of Sylhet leaf from the Srimangal gardens.' },
  { n: '02', time: 'The milk', a: 'Then the milk,', b: 'all at once.', copy: 'Full-cream milk, straight into the boiling tea. No measuring jug, no hesitation, no polite splash.' },
  { n: '03', time: 'No shortcuts', a: 'Boiled up', b: 'three times.', copy: 'Let it rise. Turn it down. Bring it back. Three boils for a cha that stays with you all afternoon.' },
]

const SPICES = [
  ['Ginger', 'pounded, not grated'],
  ['Green cardamom', 'pods split by hand'],
  ['Clove', 'whole, never ground'],
  ['Cinnamon', 'a piece of bark'],
  ['Black pepper', 'for the little kick'],
  ['Assam CTC', 'two heaped spoons'],
]

export default function Brewing() {
  const root = useRef<HTMLElement>(null)
  const boilRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    liveWhileVisible(root.current)
    const q = gsap.utils.selector(root)
    gsap.set(q('.ingredient'), { y: -200, autoAlpha: 0 })
    gsap.set(q('.dark-brew, .milky-brew, .boiling-bubbles, .brewing-vapor, .milk-ripples'), { autoAlpha: 0 })
    gsap.set(q('.pouring-milk'), { scaleY: 0, transformOrigin: '50% 0%' })
    gsap.set(q('.spice-row'), { autoAlpha: 0.2, x: 16 })
    gsap.set(q('.step-copy'), { autoAlpha: 0, y: 36 })
    gsap.set(q('.step-copy-0'), { autoAlpha: 1, y: 0 })
    gsap.set(q('.step-bar'), { scaleX: 0, transformOrigin: 'left' })

    const boil = { n: 0 }
    const tl = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=260%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    })

    tl.from(q('.brew-art'), { y: 80, autoAlpha: 0, duration: 0.5, ease: 'power2.out' })
      .to(q('.step-bar-0'), { scaleX: 1, duration: 2 }, 0)
      // 1 · spices drop into the water
      .to(q('.ingredient'), { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.18, ease: 'power2.in' }, 0.3)
      .to(q('.spice-row'), { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.16 }, 0.3)
      .to(q('.dark-brew'), { autoAlpha: 1, duration: 0.9 }, 1.2)
      // 2 · milk
      .to(q('.step-copy-0'), { autoAlpha: 0, y: -36, duration: 0.3 }, 2.1)
      .to(q('.step-copy-1'), { autoAlpha: 1, y: 0, duration: 0.3 }, 2.3)
      .to(q('.step-bar-1'), { scaleX: 1, duration: 1.6 }, 2.1)
      .to(q('.pouring-milk'), { scaleY: 1, duration: 0.35, ease: 'power2.out' }, 2.3)
      .to(q('.milk-ripples'), { autoAlpha: 1, duration: 0.3 }, 2.5)
      .to(q('.milky-brew'), { autoAlpha: 1, duration: 0.9 }, 2.5)
      .to(q('.spice-ingredients'), { autoAlpha: 0.12, duration: 0.8 }, 2.6)
      .to(q('.spice-row'), { autoAlpha: 0.25, duration: 0.5 }, 2.6)
      .to(q('.pouring-milk'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.3 }, 3.4)
      .to(q('.milk-ripples'), { autoAlpha: 0, duration: 0.3 }, 3.5)
      // 3 · three boils
      .to(q('.step-copy-1'), { autoAlpha: 0, y: -36, duration: 0.3 }, 3.7)
      .to(q('.step-copy-2'), { autoAlpha: 1, y: 0, duration: 0.3 }, 3.9)
      .to(q('.step-bar-2'), { scaleX: 1, duration: 2 }, 3.7)
      .to(q('.boiling-bubbles, .brewing-vapor'), { autoAlpha: 1, duration: 0.4 }, 4)
      .to(q('.boil-count'), { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, 4)
      .to(q('.pan-liquid'), { y: -10, duration: 0.3, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 4.1)
      .to(boil, { n: 3, duration: 1.6, ease: 'none', onUpdate: () => { if (boilRef.current) boilRef.current.textContent = String(Math.max(1, Math.ceil(boil.n))) } }, 4.1)
      .to({}, { duration: 0.3 })
  }, { scope: root })

  return (
    <section id="the-first-pan" data-theme-dark ref={root} className="relative h-svh min-h-[620px] overflow-hidden bg-[radial-gradient(ellipse_at_65%_55%,#4a2414_0%,#2b150c_60%,#1c0d07_100%)] text-cream">
      <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[1fr_auto] px-4 pb-20 pt-20 sm:px-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] md:grid-rows-1">
        <div className="relative z-10 order-2 min-h-[210px] self-end md:order-1 md:self-center">
          {STEPS.map((s, i) => (
            <div key={s.n} className={`step-copy step-copy-${i} absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2`}>
              <p className="eyebrow mb-4 text-cream/60">{s.n} · {s.time}</p>
              <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">{s.a}<br /><span className="text-mustard">{s.b}</span></h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/70 md:text-[16px]">{s.copy}</p>
            </div>
          ))}
        </div>

        <div className="relative order-1 flex items-center justify-center md:order-2">
          <Svg name="brewing" className="brew-art w-full max-w-[760px]" />
        </div>

        <ul className="pointer-events-none absolute right-4 top-24 hidden text-right lg:block xl:right-8">
          {SPICES.map(([n, d]) => (
            <li key={n} className="spice-row mb-3">
              <span className="block font-serif text-lg font-bold">{n}</span>
              <span className="eyebrow text-[9px] text-cream/50">{d}</span>
            </li>
          ))}
        </ul>

        <div className="boil-count pointer-events-none invisible absolute right-5 top-20 scale-50 text-right opacity-0 md:bottom-28 md:right-10 md:top-auto">
          <span className="font-serif text-7xl font-extrabold italic text-mustard"><span ref={boilRef}>1</span><span className="text-3xl">×</span></span>
          <span className="eyebrow block text-cream/60">up to the rim · back to the flame</span>
        </div>
      </div>

      <nav className="absolute bottom-5 left-4 right-4 z-10 flex gap-3 sm:left-8 sm:right-auto" aria-label="Brewing steps">
        {['Spiced', 'Milk', 'Boil'].map((l, i) => (
          <div key={l} className="w-24">
            <div className="h-[2px] overflow-hidden bg-cream/20"><div className={`step-bar step-bar-${i} h-full bg-mustard`} /></div>
            <span className="eyebrow mt-2 block text-[9px] opacity-70">{l} · 0{i + 1}</span>
          </div>
        ))}
      </nav>
    </section>
  )
}
