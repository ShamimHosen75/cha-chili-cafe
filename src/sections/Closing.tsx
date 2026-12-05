import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'
import { ADDRESS, BRAND, HOURS, MENU, PHONE, REVIEWS } from '../lib/data'
import { scrollToId } from '../lib/scroll'

export function Regulars() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const max = REVIEWS.length - 1

  const go = (n: number) => {
    const i = Math.max(0, Math.min(max, n))
    setIdx(i)
    const card = track.current?.children[i] as HTMLElement | undefined
    if (card && track.current) track.current.scrollTo({ left: card.offsetLeft - track.current.offsetLeft, behavior: 'smooth' })
  }
  const onScroll = () => {
    const t = track.current
    if (!t) return
    const w = (t.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1
    setIdx(Math.round(t.scrollLeft / (w + 20)))
  }

  useGSAP(() => {
    gsap.from('.rev-card', { y: 60, autoAlpha: 0, rotate: (i) => (i % 2 ? 2 : -2), stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.rev-track', start: 'top 85%' } })
  }, { scope: root })

  return (
    <section id="the-regulars" ref={root} className="relative overflow-hidden bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-chili">11 · The regulars</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)]">Said over<br /><span className="text-chili">a second cup.</span></h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="eyebrow mr-2 text-bark/50">{String(idx + 1).padStart(2, '0')} / {String(REVIEWS.length).padStart(2, '0')}</span>
            <button aria-label="Previous review" onClick={() => go(idx - 1)} disabled={idx === 0} className="grid h-11 w-11 place-items-center rounded-full border border-bark/30 transition hover:bg-bark hover:text-cream disabled:opacity-30">←</button>
            <button aria-label="Next review" onClick={() => go(idx + 1)} disabled={idx === max} className="grid h-11 w-11 place-items-center rounded-full border border-bark/30 transition hover:bg-bark hover:text-cream disabled:opacity-30">→</button>
          </div>
        </div>
        <div className="rev-track mt-12">
          <div ref={track} onScroll={onScroll} className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
            {REVIEWS.map((r, i) => (
              <figure key={r.n} className={`rev-card flex w-[82vw] snap-start max-w-[420px] shrink-0 flex-col justify-between rounded-[1.75rem] p-7 ${i % 3 === 1 ? 'bg-bark text-cream' : i % 3 === 2 ? 'bg-[#f2d9a8]' : 'bg-paper'}`}>
                <div>
                  <span className="text-mustard tracking-[.2em]">★★★★★</span>
                  <blockquote className="mt-5 font-serif text-[22px] font-bold leading-snug">“{r.q}”</blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-chili font-serif font-bold text-cream">{r.n[0]}</span>
                  <span><span className="block text-sm font-medium">{r.n}</span><span className="eyebrow text-[9px] opacity-60">{r.p}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ClosingBanner() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.fromTo('.cb-inner', { scale: 0.9, borderRadius: '3.5rem' }, { scale: 1, borderRadius: '2rem', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 1 } })
    gsap.fromTo('.cb-art .art', { scale: 1.15, xPercent: 4 }, { scale: 1, xPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    gsap.from('.cb-copy > *', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  return (
    <div ref={root} className="bg-cream px-4 pb-24 sm:px-8">
      <div className="cb-inner relative mx-auto max-w-7xl overflow-hidden bg-[#61513b] text-cream will-change-transform">
        <div className="cb-art absolute inset-0" aria-hidden>
          <Svg name="closing-banner" className="art-fill h-full w-full" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,21,12,.92)_0%,rgba(43,21,12,.65)_45%,rgba(43,21,12,0)_75%)]" />
        </div>
        <div className="cb-copy relative z-10 max-w-xl p-8 py-14 sm:p-14 md:py-24">
          <p className="eyebrow mb-4 text-cream/70">One more thing</p>
          <h2 className="display text-[clamp(2.4rem,5vw,4.4rem)]">The table’s free.<br /><span className="text-mustard">The cha’s on.</span></h2>
          <p lang="bn" className="bangla mt-3 text-xl text-cream/60">টেবিল খালি, চা চুলায়।</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-light" onClick={() => scrollToId('visit')}>Find the café →</button>
            <button className="btn btn-ghost" onClick={() => scrollToId('the-counter')}><span>See the menu</span></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState<string | null>(() => { try { return localStorage.getItem('cc-pass') } catch { return null } })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return
    const code = 'CC-' + Math.random().toString(36).slice(2, 7).toUpperCase()
    try { localStorage.setItem('cc-pass', code) } catch { /* ignore */ }
    setPass(code)
  }
  return (
    <footer data-theme-dark className="relative overflow-hidden bg-bark pt-24 text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="eyebrow mb-4 text-cream/50">The regulars’ list</p>
          <h3 className="display text-[clamp(1.9rem,3.4vw,2.8rem)]">Your first cup is on us. <span className="text-mustard">The second you’ll want anyway.</span></h3>
          {pass ? (
            <div className="mt-6 inline-flex items-center gap-4 rounded-2xl border border-dashed border-mustard/60 px-5 py-4">
              <span className="font-serif text-3xl font-extrabold text-mustard">{pass}</span>
              <span className="eyebrow text-[9px] text-cream/60">Show this at the counter<br />for a free cup of cha</span>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 flex max-w-md items-center gap-2 border-b border-cream/30 pb-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" aria-label="Email" className="min-w-0 flex-1 bg-transparent py-2 text-cream placeholder:text-cream/40 focus:outline-none" />
              <button className="btn btn-light !py-2 text-xs">Get the pass</button>
            </form>
          )}
          <p className="eyebrow mt-3 text-[9px] text-cream/40">The pass is saved on this device. No email is sent.</p>
        </div>
        <nav>
          <p className="eyebrow mb-4 text-cream/50">Explore</p>
          <ul className="space-y-2 text-cream/80">
            {[['The cha', 'the-first-pan'], ['Menu', 'the-counter'], ['The dunk test', 'the-dunk-test'], ['Visit', 'visit'], ['Reviews', 'the-regulars']].map(([l, id]) => (
              <li key={id}><button onClick={() => scrollToId(id)} className="transition-colors hover:text-mustard">{l}</button></li>
            ))}
          </ul>
        </nav>
        <nav>
          <p className="eyebrow mb-4 text-cream/50">On the counter</p>
          <ul className="space-y-2 text-cream/80">{MENU.map((m) => <li key={m.id}>{m.name}</li>)}</ul>
        </nav>
        <div>
          <p className="eyebrow mb-4 text-cream/50">Find us</p>
          <p className="text-cream/80">{ADDRESS}</p>
          <p className="mt-3 text-cream/80">{HOURS}</p>
          <p className="mt-3 text-cream/80">{PHONE}</p>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <p className="footer-mark display select-none whitespace-nowrap text-[clamp(3rem,11vw,10.5rem)] leading-[.85]">
            <span className="footer-mark-glow">{BRAND}</span> <span className="text-cream">Café</span>
          </p>
          <Svg name="footer-glass" className="footer-glass hidden w-20 shrink-0 text-mustard sm:block md:w-28 [&_path]:fill-none [&_path]:stroke-current [&_path]:[stroke-width:3] [&_path:nth-child(2)]:fill-chili [&_path:nth-child(2)]:stroke-none" />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-cream/10 px-4 py-6 sm:px-8">
        <span className="eyebrow text-[9px] text-cream/40">© 2026 {BRAND} Café · Puran Dhaka · <span lang="bn" className="bangla normal-case tracking-normal">পুরান ঢাকা</span></span>
        <span className="eyebrow text-[9px] text-cream/40">Cha boiled fresh every eleven minutes</span>
      </div>
    </footer>
  )
}
