import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'
import { ADDRESS, DAY, HOURS, NEAREST, PHONE, TIME_ZONE } from '../lib/data'
import { scrollToId } from '../lib/scroll'

function dhakaHour() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  return h + m / 60
}

export default function Visit() {
  const root = useRef<HTMLElement>(null)
  const h = dhakaHour()
  const open = h >= 6 && h < 23
  const nowIdx = DAY.reduce((acc, d, i) => (h >= d.h ? i : acc), -1)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    gsap.from(q('.visit-head > *'), { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: q('.visit-head')[0], start: 'top 82%' } })
    gsap.fromTo(q('.interior'), { clipPath: 'inset(14% 8% 14% 8% round 2rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 2rem)', ease: 'none', scrollTrigger: { trigger: q('.interior')[0], start: 'top 92%', end: 'center 55%', scrub: 1 } })
    gsap.fromTo(q('.interior .art'), { scale: 1.18, yPercent: -4 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: q('.interior')[0], start: 'top bottom', end: 'bottom top', scrub: 1 } })
    gsap.from(q('.addr-card'), { y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: q('.interior')[0], start: 'top 60%' } })
    gsap.from(q('.day-row'), { x: -24, autoAlpha: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: q('.day')[0], start: 'top 80%' } })
    q('.day-pic').forEach((el: Element, i: number) => {
      gsap.fromTo(el, { yPercent: 12 + i * 8 }, { yPercent: -8 - i * 6, ease: 'none', scrollTrigger: { trigger: q('.day')[0], start: 'top bottom', end: 'bottom top', scrub: 1 } })
    })
    q('.stat-num').forEach((el: HTMLElement) => {
      const target = Number(el.dataset.to)
      const o = { v: 0 }
      gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US') } })
    })
  }, { scope: root })

  return (
    <section id="visit" data-theme-dark ref={root} className="relative bg-bark py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="visit-head grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="eyebrow mb-4 text-mustard">10 · Find us</p>
            <h2 className="display text-[clamp(2.4rem,5.6vw,5.2rem)]">Fourteen tables,<br /><span className="text-mustard">one long counter.</span></h2>
            <p lang="bn" className="bangla mt-3 text-lg text-cream/60">পুরান ঢাকার লালবাগে</p>
          </div>
          <p className="max-w-sm text-cream/65 md:pb-3">Marble tops, bentwood chairs and a ceiling fan that has seen things. Come for one cup, stay for the argument about cricket.</p>
        </div>

        <div className="relative mt-14">
          <div className="interior aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/9] md:aspect-[1200/650]">
            <Svg name="interior" className="art-fill h-full w-full will-change-transform" />
          </div>
          <div className="addr-card relative z-10 mx-3 -mt-20 max-w-sm rounded-2xl bg-paper p-6 text-bark shadow-2xl sm:absolute sm:bottom-8 sm:left-8 sm:m-0">
            <p className="eyebrow flex items-center gap-2 text-[10px]">
              <span className={`inline-block h-2 w-2 rounded-full ${open ? 'animate-pulse bg-green-600' : 'bg-chili'}`} />
              {open ? 'Open now · the pan is on' : 'Closed now · first boil at 6 am'}
            </p>
            <p className="mt-3 font-serif text-2xl font-bold leading-tight">{ADDRESS}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
              <dt className="eyebrow pt-0.5 text-[10px] text-bark/50">Hours</dt><dd>{HOURS}</dd>
              <dt className="eyebrow pt-0.5 text-[10px] text-bark/50">Phone</dt><dd>{PHONE}</dd>
              <dt className="eyebrow pt-0.5 text-[10px] text-bark/50">Nearest</dt><dd>{NEAREST}</dd>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="btn btn-dark !py-2.5 text-xs" href={`tel:${PHONE.replace(/\s/g, '')}`}>Hold a table →</a>
              <button className="btn btn-ghost !py-2.5 text-xs" onClick={() => scrollToId('the-counter')}><span>The menu</span></button>
            </div>
          </div>
        </div>

        <div className="day mt-24 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="display text-[clamp(2rem,4vw,3.2rem)]">A day at<br /><span className="text-mustard">the cha ghar.</span></h3>
            <p lang="bn" className="bangla mt-3 text-lg text-cream/60">চা ঘরের একটি দিন</p>
            <ol className="mt-8 border-t border-cream/15">
              {DAY.map((d, i) => (
                <li key={d.t} className={`day-row grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-cream/15 py-4 ${i === nowIdx ? 'text-mustard' : ''}`}>
                  <span className="font-mono text-sm">{d.t}</span>
                  <span className={i === nowIdx ? '' : 'text-cream/70'}>{d.d}</span>
                  {i === nowIdx && open && <span className="eyebrow rounded-full bg-mustard px-2 py-1 text-[9px] text-bark">Now</span>}
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4 self-center">
            <Svg name="day-jars" className="day-pic overflow-hidden rounded-2xl" />
            <Svg name="day-spices" className="day-pic mt-12 overflow-hidden rounded-2xl" />
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-8 border-t border-cream/15 pt-12 md:grid-cols-4">
          {[[1427, 'cups poured a day'], [11, 'minutes, every batch'], [14, 'tables, first come'], [17, 'hours the pan stays on']].map(([n, l]) => (
            <div key={l}>
              <span className="stat-num block font-serif text-[clamp(2.6rem,5vw,4rem)] font-extrabold text-mustard" data-to={n}>0</span>
              <span className="eyebrow text-[10px] text-cream/50">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
