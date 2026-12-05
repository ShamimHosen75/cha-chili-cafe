import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'
import { scrollToId } from '../lib/scroll'

export default function Table() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const objects = q('.table-object')
    gsap.set(objects, { autoAlpha: 0, y: 70, scale: 0.92, transformOrigin: '50% 50%' })
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: q('.table-wrap')[0], start: 'top 85%', end: 'center 50%', scrub: 1 },
    })
    tl.fromTo(q('.table-turntable'), { rotate: -18, svgOrigin: '570 450' }, { rotate: 0, svgOrigin: '570 450', duration: 1, ease: 'none' }, 0)
      .from(q('.table-wrap'), { scale: 0.86, duration: 1, ease: 'none' }, 0)
      .to(objects, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.08 }, 0.15)
    gsap.from(q('.table-copy > *'), { y: 36, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: q('.table-copy')[0], start: 'top 82%' } })
  }, { scope: root })

  return (
    <section id="pull-up-a-chair" ref={root} className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="table-copy">
          <p className="eyebrow mb-4 text-chili">06 · Served</p>
          <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)]">Pull up<br /><span className="text-chili">a chair.</span></h2>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-bark/70">Dudh cha, a stack of toast biscuits, bon ruti, hot shingara, and a rong cha for the one friend who takes it without milk.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-dark" onClick={() => scrollToId('the-counter')}>See the menu <span aria-hidden>→</span></button>
            <button className="btn btn-ghost" onClick={() => scrollToId('visit')}><span>Find us</span></button>
          </div>
          <p className="eyebrow mt-10 text-bark/50">Marble tables · bentwood chairs · no wifi password</p>
        </div>
        <div className="table-wrap mx-auto w-full max-w-[640px] will-change-transform">
          <Svg name="table" />
        </div>
      </div>
    </section>
  )
}
