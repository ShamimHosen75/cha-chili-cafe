import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'
import { liveWhileVisible } from '../lib/scroll'

const MANIFESTO = 'Whole spices, full-cream milk and Assam leaf, boiled up *three* times and poured from a height. It takes eleven minutes. We have stopped apologising.'

const RULES = [
  ['01', 'Nothing from a tin.', 'Ginger, cardamom, clove, cinnamon and pepper are bruised by hand at 5:40 every morning. If you can’t smell it from the lane, we start again.'],
  ['02', 'Three boils. No shortcuts.', 'Up to the rim, down from the flame, three times over. The third boil is where the spice and the milk finally agree.'],
  ['03', 'Poured, never ladled.', 'Every glass gets the long pour from a full arm’s height. It cools the chai by a degree and gives it a froth you can hear.'],
]

export default function HouseRules() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    liveWhileVisible(root.current)
    const q = gsap.utils.selector(root)
    gsap.to(q('.mf-word'), {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: q('.manifesto')[0], start: 'top 78%', end: 'bottom 40%', scrub: 0.8 },
    })
    gsap.from(q('.mf-pill'), { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: q('.manifesto')[0], start: 'top 55%', end: 'top 35%', scrub: 0.8 } })

    // blueprint glass draws itself in
    const lines = q('.blueprint svg .blueprint-line path, .blueprint svg path.blueprint-line') as unknown as SVGPathElement[]
    lines.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }) })
    const bp = gsap.timeline({ scrollTrigger: { trigger: q('.blueprint')[0], start: 'top 80%', end: 'center 45%', scrub: 0.8 } })
    bp.to(lines, { strokeDashoffset: 0, ease: 'none', stagger: 0.05 })
      .from(q('.blueprint .blueprint-label text, .blueprint .blueprint-measure'), { autoAlpha: 0, x: -10, stagger: 0.08, ease: 'none' }, 0.3)

    gsap.fromTo(q('.craft-art'), { clipPath: 'inset(18% 12% 0% 12% round 260px 260px 8px 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 260px 260px 8px 8px)', ease: 'none', scrollTrigger: { trigger: q('.craft-art')[0], start: 'top 90%', end: 'center 55%', scrub: 0.8 } })
    gsap.to(q('.seal-ring'), { rotate: 360, svgOrigin: '60 60', duration: 18, repeat: -1, ease: 'none' })
    gsap.from(q('.rule'), { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: q('.rules')[0], start: 'top 82%' } })
  }, { scope: root })

  const words = MANIFESTO.split(' ')

  return (
    <section id="house-rules" data-theme-dark ref={root} className="scallop-top relative -mt-6 bg-bark pb-24 pt-28 text-cream md:pb-32 md:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="eyebrow mb-8 text-center text-cream/50">07 · The house rules</p>
        <p className="manifesto display mx-auto max-w-5xl text-center text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.1]">
          {words.map((w, i) => {
            const hl = w.startsWith('*')
            const clean = w.replace(/\*/g, '')
            return (
              <span key={i} className="mf-word inline-block opacity-20">
                {hl ? (
                  <span className="relative inline-block px-2 text-bark">
                    <span className="mf-pill absolute inset-0 -rotate-2 rounded-lg bg-mustard" />
                    <span className="relative">{clean}</span>
                  </span>
                ) : clean}
                &nbsp;
              </span>
            )
          })}
        </p>

        <div className="mt-24 grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Svg name="craft" className="craft-art mx-auto w-full max-w-[420px]" />
          <div>
            <div className="flex items-center gap-5">
              <Svg name="house-seal" className="h-24 w-24 shrink-0 md:h-28 md:w-28" />
              <h3 className="display text-[clamp(1.9rem,3.4vw,2.9rem)]">The cutting glass,<br /><span className="text-mustard">in section.</span></h3>
            </div>
            <Svg name="blueprint" className="blueprint mt-6 w-full max-w-[540px]" />
            <p className="mt-4 max-w-md text-cream/65">Ninety millilitres, fluted sides, a rim that rolls instead of chipping. Every chai stall in the city uses this glass, and it is perfect. We didn’t try to improve it.</p>
          </div>
        </div>

        <div className="rules mt-20 grid gap-10 border-t border-cream/15 pt-12 md:grid-cols-3">
          {RULES.map(([n, t, d]) => (
            <div key={n} className="rule">
              <span className="eyebrow text-mustard">{n}</span>
              <h4 className="mt-3 font-serif text-2xl font-bold">{t}</h4>
              <p className="mt-3 text-[15px] leading-relaxed text-cream/60">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 overflow-hidden border-y border-cream/10 py-5">
        <div className="marquee font-serif text-3xl font-bold italic text-cream/80">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex shrink-0 items-center">
              {['Ginger first', 'Three boils', 'The long pour', 'Ninety millilitres', 'Three-second dunk', 'Six am, every day'].map((t) => (
                <span key={t} className="flex items-center px-6">{t}<span className="ml-12 text-mustard">✺</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
