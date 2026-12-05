import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg, setTeaLevel } from '../art'
import { liveWhileVisible } from '../lib/scroll'

const LEVEL = { fill: '.serving-fill', surface: '.serving-surface', meniscus: '.serving-meniscus' }

export default function Serving() {
  const root = useRef<HTMLElement>(null)
  const mlRef = useRef<HTMLSpanElement>(null)
  const sRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    liveWhileVisible(root.current)
    const q = gsap.utils.selector(root)
    const art = root.current!.querySelector('.serve-art')
    const st = { y: 344, ml: 0, s: 0 }
    const paint = () => {
      setTeaLevel(art, st.y, LEVEL)
      if (mlRef.current) mlRef.current.textContent = String(Math.round(st.ml))
    }
    paint()

    gsap.set(q('.serve-copy-1, .dunk-readout'), { autoAlpha: 0, y: 30 })
    gsap.set(q('.high-pour-stream, .serving-splash, .dunk-ripples, .broken-biscuit-piece, .dunk-front-liquid'), { autoAlpha: 0 })
    gsap.set(q('.dunking-biscuit'), { autoAlpha: 0 })
    gsap.set(q('.biscuit-soak'), { opacity: 0 })
    gsap.set(q('.phase-bar'), { scaleX: 0, transformOrigin: 'left' })

    const tl = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=220%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    })
    tl.from(q('.high-pour-pan'), { x: '+=260', y: '-=220', duration: 0.6, ease: 'power2.out' })
      .to(q('.phase-bar-0'), { scaleX: 1, duration: 2.2 }, 0)
      .to(q('.high-pour-stream'), { autoAlpha: 1, duration: 0.15 }, 0.55)
      .to(q('.serving-splash'), { autoAlpha: 1, duration: 0.2 }, 0.65)
      .to(st, { y: 70, ml: 90, duration: 1.5, ease: 'none', onUpdate: paint }, 0.6)
      .to(q('.high-pour-stream, .serving-splash'), { autoAlpha: 0, duration: 0.15 }, 2.1)
      .to(q('.high-pour-pan'), { x: '+=300', y: '-=260', autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 2.15)
      .to(q('.ml-readout, .serve-copy-0'), { autoAlpha: 0, y: -30, duration: 0.3 }, 2.2)
      .to(q('.serve-copy-1, .dunk-readout'), { autoAlpha: 1, y: 0, duration: 0.3 }, 2.45)
      .to(q('.phase-bar-1'), { scaleX: 1, duration: 2 }, 2.3)
      .to(q('.dunking-biscuit'), { autoAlpha: 1, duration: 0.2 }, 2.4)
      .from(q('.dunking-biscuit'), { y: '-=220', duration: 0.5, ease: 'power2.out', immediateRender: false }, 2.4)
      .to(q('.dunking-biscuit'), { y: '+=190', duration: 0.6, ease: 'power1.in' }, 2.95)
      .to(q('.dunk-ripples'), { autoAlpha: 1, duration: 0.2 }, 3.4)
      .to(q('.biscuit-soak'), { opacity: 1, duration: 0.7 }, 3.4)
      .to(st, { s: 3.2, duration: 0.9, ease: 'none', onUpdate: () => { if (sRef.current) sRef.current.textContent = st.s.toFixed(1) } }, 3.4)
      .to(q('.dunk-ripples'), { autoAlpha: 0, duration: 0.3 }, 4.2)
      .to(q('.dunking-biscuit'), { y: '-=330', duration: 0.55, ease: 'power2.inOut' }, 4.3)
      .to({}, { duration: 0.2 })
  }, { scope: root })

  return (
    <section id="the-long-pour" ref={root} className="relative h-svh min-h-[620px] overflow-hidden bg-[radial-gradient(ellipse_at_60%_45%,#fbefd6_0%,#f1dfbd_60%,#e6cfa2_100%)]">
      <div className="mx-auto grid h-full max-w-7xl grid-rows-[1fr_auto] px-4 pb-20 pt-20 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:grid-rows-1">
        <div className="relative order-2 min-h-[200px] md:order-1">
          <div className="serve-copy-0 absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
            <p className="eyebrow mb-4 text-chili">04 · Poured</p>
            <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">Pulled from<br /><span className="text-chili">a height.</span></h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-bark/70 md:text-[16px]">The long pour cools it by a degree, wakes up the froth and, honestly, looks fantastic.</p>
          </div>
          <div className="serve-copy-1 absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
            <p className="eyebrow mb-4 text-chili">05 · Dunked</p>
            <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">Three seconds.<br /><span className="text-chili">Not four.</span></h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-bark/70 md:text-[16px]">That first bite. That soft, tea-soaked edge. One biscuit, one perfect dunk.</p>
          </div>
        </div>
        <div className="relative order-1 flex items-center justify-center md:order-2">
          <Svg name="serving" className="serve-art w-full max-w-[820px] origin-center translate-y-[6%] scale-[1.25] md:translate-y-[12%] md:scale-[1.3]" />
        </div>
      </div>

      <div className="ml-readout absolute right-5 top-20 text-right md:bottom-20 md:right-12 md:top-auto">
        <span className="font-serif text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none text-chili"><span ref={mlRef}>0</span><sup className="text-2xl">ml</sup></span>
        <span className="eyebrow block text-bark/60">one cutting · 90 ml · never less</span>
      </div>
      <div className="dunk-readout absolute right-5 top-20 text-right md:bottom-20 md:right-12 md:top-auto">
        <span className="font-serif text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none text-bark"><span ref={sRef}>0.0</span><sup className="text-2xl">s</sup></span>
        <span className="eyebrow block text-bark/60">house biscuit · safe till 3.2 s</span>
      </div>

      <nav className="absolute bottom-5 left-4 z-10 flex gap-3 sm:left-8" aria-label="Serving steps">
        {['Poured', 'Dunked'].map((l, i) => (
          <div key={l} className="w-24">
            <div className="h-[2px] overflow-hidden bg-bark/15"><div className={`phase-bar phase-bar-${i} h-full bg-chili`} /></div>
            <span className="eyebrow mt-2 block text-[9px] opacity-70">{l} · 0{i + 4}</span>
          </div>
        ))}
      </nav>
    </section>
  )
}
