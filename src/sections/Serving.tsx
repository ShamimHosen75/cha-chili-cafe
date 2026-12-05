import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg, setTeaLevel } from '../art'
import { liveWhileVisible } from '../lib/scroll'

const LEVEL = { fill: '.serving-fill', surface: '.serving-surface', meniscus: '.serving-meniscus' }

/** The glass sits at translate(197.5 260) scale(.9), so a tea level in glass units maps to SVG y like this. */
const GLASS_Y = (y: number) => 260 + 0.9 * y
/** Where the pan's lip rests while pouring: right above the middle of the glass. */
const LIP = { x: 444, y: 121 }
/** The pan art's lip is 125 units left of its own origin, so this pivots every tilt around the lip. */
const PAN_LIP_OFFSET = 125

/** Builds a tapered, very slightly curved stream between two heights below the lip. */
function streamPath(top: number, bottom: number, surface: number) {
  if (bottom - top < 0.5) return { body: '', shine: '' }
  const fall = surface - LIP.y
  const xAt = (y: number) => LIP.x - 3.5 * Math.sqrt(Math.max(0, (y - LIP.y) / fall))
  const wAt = (y: number) => 8.4 - 3.2 * ((y - LIP.y) / fall)
  const steps = 10
  const left: string[] = []
  const right: string[] = []
  const shine: string[] = []
  for (let i = 0; i <= steps; i++) {
    const y = top + ((bottom - top) * i) / steps
    const x = xAt(y)
    const w = wAt(y) / 2
    left.push(`${(x - w).toFixed(2)} ${y.toFixed(2)}`)
    right.unshift(`${(x + w).toFixed(2)} ${y.toFixed(2)}`)
    shine.push(`${(x - w * 0.35).toFixed(2)} ${y.toFixed(2)}`)
  }
  return { body: `M${left.join('L')}L${right.join('L')}Z`, shine: `M${shine.join('L')}` }
}

export default function Serving() {
  const root = useRef<HTMLElement>(null)
  const mlRef = useRef<HTMLSpanElement>(null)
  const sRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    liveWhileVisible(root.current)
    const q = gsap.utils.selector(root)
    const art = root.current!.querySelector('.serve-art')!
    const pan = art.querySelector('.high-pour-pan')!
    const body = art.querySelector('.pour-body')!
    const shine = art.querySelector('.pour-shine')!
    const bead = art.querySelector<SVGElement>('.pour-lip-bead')!
    const splash = art.querySelector('.serving-splash')!
    // head: how far the stream has fallen (0 to 1). tail: how far its end has dropped once the pan lifts.
    const st = { y: 344, ml: 0, s: 0, lx: LIP.x + 260, ly: LIP.y - 230, rot: -28, head: 0, tail: 0 }
    const paint = () => {
      setTeaLevel(art, st.y, LEVEL)
      if (mlRef.current) mlRef.current.textContent = String(Math.round(st.ml))
      pan.setAttribute('transform', `translate(${st.lx.toFixed(2)} ${st.ly.toFixed(2)}) rotate(${st.rot.toFixed(2)}) translate(${PAN_LIP_OFFSET} 0)`)
      const surface = GLASS_Y(st.y) - 1
      const fall = surface - LIP.y
      const p = streamPath(LIP.y + fall * st.tail, LIP.y + fall * st.head, surface)
      body.setAttribute('d', p.body)
      shine.setAttribute('d', p.shine)
      bead.style.opacity = String(st.head > 0 && st.tail < 0.05 ? 1 : 0)
      splash.setAttribute('transform', `translate(0 ${(surface - 537).toFixed(2)})`)
    }
    paint()

    gsap.set(q('.serve-copy-1, .dunk-readout'), { autoAlpha: 0, y: 30 })
    gsap.set(q('.high-pour-stream, .serving-splash, .dunk-ripples, .broken-biscuit-piece, .dunk-front-liquid'), { autoAlpha: 0 })
    gsap.set(q('.dunking-biscuit'), { autoAlpha: 0 })
    gsap.set(q('.biscuit-soak'), { opacity: 0 })
    gsap.set(q('.phase-bar'), { scaleX: 0, transformOrigin: 'left' })

    const tl = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      onUpdate: paint,
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=220%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    })
    tl.to(st, { lx: LIP.x, ly: LIP.y, duration: 0.6, ease: 'power2.out' }, 0)
      .to(st, { rot: -52, duration: 0.5, ease: 'sine.inOut' }, 0.05)
      .to(st, { rot: -63, duration: 0.2, ease: 'sine.in' }, 0.55)
      .to(q('.phase-bar-0'), { scaleX: 1, duration: 2.2 }, 0)
      .set(q('.high-pour-stream'), { autoAlpha: 1 }, 0.7)
      .to(st, { head: 1, duration: 0.18, ease: 'power2.in' }, 0.7)
      .to(q('.serving-splash'), { autoAlpha: 1, duration: 0.1 }, 0.86)
      .to(st, { y: 70, ml: 90, duration: 1.2, ease: 'none' }, 0.88)
      // the pan tips a little further as it empties, so the lip keeps flowing
      .to(st, { rot: -72, duration: 1.2, ease: 'none' }, 0.88)
      .to(st, { rot: -40, duration: 0.3, ease: 'sine.inOut' }, 2.08)
      .to(st, { tail: 1, duration: 0.16, ease: 'power2.in' }, 2.1)
      .to(q('.serving-splash'), { autoAlpha: 0, duration: 0.1 }, 2.22)
      .set(q('.high-pour-stream'), { autoAlpha: 0 }, 2.27)
      .to(st, { lx: LIP.x + 300, ly: LIP.y - 260, duration: 0.5, ease: 'power2.in' }, 2.3)
      .to(pan, { autoAlpha: 0, duration: 0.2 }, 2.6)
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
          <Svg name="serving" className="serve-art w-full max-w-[820px] origin-center translate-y-[20%] scale-[1.3] md:translate-y-[12%] md:scale-[1.3]" />
        </div>
      </div>

      <div className="ml-readout absolute left-5 top-20 text-left md:bottom-20 md:left-auto md:text-right md:right-12 md:top-auto">
        <span className="font-serif text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none text-chili"><span ref={mlRef}>0</span><sup className="text-2xl">ml</sup></span>
        <span className="eyebrow block max-w-[12rem] text-bark/60 md:max-w-none">one glass · 90 ml · never less</span>
      </div>
      <div className="dunk-readout absolute left-5 top-20 text-left md:bottom-20 md:left-auto md:text-right md:right-12 md:top-auto">
        <span className="font-serif text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none text-bark"><span ref={sRef}>0.0</span><sup className="text-2xl">s</sup></span>
        <span className="eyebrow block max-w-[12rem] text-bark/60 md:max-w-none">house biscuit · safe till 3.2 s</span>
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
