import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg } from '../art'

const BISCUITS = [
  { id: 'glucose', name: 'Glucose', sub: 'the classic', lo: 2.4, hi: 3.2, done: 4, line: 'Glucose: three seconds. It forgives nothing after four.' },
  { id: 'toast', name: 'Toast', sub: 'twice baked', lo: 4.5, hi: 6, done: 7.5, line: 'Toast biscuit: built like a brick. Give it time, it wants to be soaked.' },
  { id: 'bela', name: 'Bela', sub: 'Chattogram classic', lo: 2, hi: 2.8, done: 3.4, line: 'Bela biscuit: buttery and brave, and gone before you blink.' },
  { id: 'bakarkhani', name: 'Bakarkhani', sub: 'Old Dhaka flaky', lo: 1.2, hi: 1.8, done: 2.4, line: 'Bakarkhani: a hundred flaky layers. Barely kiss the cha, then run.' },
]

const DIP = 205

type Result = null | 'dry' | 'saved' | 'lost'

export default function DunkTest() {
  const root = useRef<HTMLElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(0)
  const [holding, setHolding] = useState(false)
  const [result, setResult] = useState<Result>(null)
  const [score, setScore] = useState({ saved: 0, lost: 0 })
  const raf = useRef(0)
  const start = useRef(0)
  const baseY = useRef(0)
  const b = BISCUITS[sel]

  const q = (s: string) => root.current?.querySelectorAll(s) ?? []

  const showTime = (t: number) => {
    if (timeRef.current) timeRef.current.textContent = t.toFixed(1)
    if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, t / b.done)})`
    gsap.set(q('.game-soak'), { opacity: Math.min(1, t / b.done) })
  }

  useGSAP(() => {
    gsap.from('.dunk-head > *', { y: 36, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 72%' } })
    gsap.from('.dunk-stage', { y: 50, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 72%' } })
    baseY.current = Number(gsap.getProperty(root.current!.querySelector('.game-biscuit'), 'y')) || 0
  }, { scope: root })

  // swap the biscuit drawing when a new one is picked
  useEffect(() => {
    q('.game-selected-biscuit').forEach((u) => u.setAttribute('href', `#dunk-game-${b.id}`))
  }, [b.id])

  const lift = (ease = 'back.out(1.6)') => gsap.to(q('.game-biscuit'), { y: baseY.current, duration: 0.7, ease, overwrite: true })

  const finish = useCallback((elapsed: number, forced = false) => {
    cancelAnimationFrame(raf.current)
    setHolding(false)
    const r: Result = forced || elapsed >= b.done ? 'lost' : elapsed >= b.lo ? 'saved' : 'dry'
    setResult(r)
    if (r === 'saved') setScore((s) => ({ ...s, saved: s.saved + 1 }))
    if (r === 'lost') {
      setScore((s) => ({ ...s, lost: s.lost + 1 }))
      gsap.set(q('.game-biscuit-fragment'), { opacity: 1 })
      gsap.fromTo(q('.game-biscuit-fragment'), { y: 0, rotate: 0 }, { y: 140, rotate: 32, svgOrigin: '75 160', opacity: 0, duration: 1.1, ease: 'power2.in' })
    }
    gsap.to(q('.game-ripples'), { opacity: 0, duration: 0.4 })
    lift()
  }, [b])

  const reset = () => {
    setResult(null)
    showTime(0)
    gsap.set(q('.game-biscuit-fragment'), { opacity: 0, y: 0, rotate: 0 })
    lift('power3.out')
  }

  const begin = () => {
    if (holding) return
    reset()
    setHolding(true)
    gsap.to(q('.game-biscuit'), { y: baseY.current + DIP, duration: 0.45, ease: 'power2.out', overwrite: true })
    gsap.to(q('.game-ripples'), { opacity: 1, duration: 0.3, delay: 0.3 })
    start.current = performance.now()
    const loop = () => {
      const e = (performance.now() - start.current) / 1000
      showTime(e)
      if (e >= b.done) return finish(e, true)
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
  }
  const end = () => { if (holding) finish((performance.now() - start.current) / 1000) }

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const pct = (v: number) => `${(v / b.done) * 100}%`
  const msg = result === 'saved' ? 'Perfect dunk. Eat it before it changes its mind.' : result === 'lost' ? 'The cha won. Fish it out with a spoon.' : result === 'dry' ? 'Too timid. That biscuit is still dry.' : b.line

  return (
    <section id="the-dunk-test" ref={root} className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div className="dunk-head">
          <p className="eyebrow mb-4 text-chili">09 · Play with your food</p>
          <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)]">The dunk<br /><span className="text-chili">test.</span></h2>
          <p className="mt-6 max-w-md text-bark/70">Every biscuit has a number. Hold the button to dunk, and let go before the cha wins.</p>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BISCUITS.map((x, i) => (
              <button key={x.id} onClick={() => { setSel(i); reset() }} className={`rounded-xl border px-3 py-2.5 text-left transition-colors duration-300 ${sel === i ? 'border-bark bg-bark text-cream' : 'border-bark/20 hover:border-bark/60'}`}>
                <span className="block font-serif font-bold">{x.name}</span>
                <span className="eyebrow block text-[8px] opacity-60">{x.sub}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-end justify-between">
            <span className={`font-serif text-7xl font-extrabold leading-none tabular-nums transition-colors ${result === 'lost' ? 'text-chili' : ''}`}><span ref={timeRef}>0.0</span><sup className="text-2xl">s</sup></span>
            <span className="eyebrow text-right text-[10px] leading-6 text-bark/60">Saved <b className="text-bark">{String(score.saved).padStart(2, '0')}</b><br />Lost <b className="text-chili">{String(score.lost).padStart(2, '0')}</b></span>
          </div>
          <div className="relative mt-4 h-3 overflow-hidden rounded-full bg-bark/10">
            <div className="absolute inset-y-0 bg-leaf" style={{ left: pct(b.lo), width: pct(b.hi - b.lo) }} />
            <div ref={barRef} className="absolute inset-0 origin-left bg-bark/45" style={{ transform: 'scaleX(0)' }} />
          </div>
          <div className="eyebrow mt-2 flex justify-between text-[9px] text-bark/50">
            <span>Dry</span><span>Sweet spot {b.lo}–{b.hi} s</span><span>Gone at {b.done} s</span>
          </div>
          <p className="mt-6 min-h-[3em] font-serif text-lg italic" aria-live="polite">{msg}</p>
        </div>

        <div className="dunk-stage relative mx-auto w-full max-w-[480px] rounded-[2rem] bg-[linear-gradient(170deg,#f8eedb,#ead6af)] p-6">
          <Svg name="dunk" className="mx-auto w-[86%]" />
          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); begin() }}
              onPointerUp={end}
              onPointerCancel={end}
              onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); begin() } }}
              onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); end() } }}
              className={`touch-none select-none rounded-full px-8 py-4 font-medium transition-all duration-200 ${holding ? 'scale-95 bg-chili text-cream' : 'bg-bark text-cream hover:bg-chili'}`}
            >
              {holding ? 'Dunking…' : 'Hold to dunk'}
            </button>
            {result && <button onClick={reset} className="btn btn-ghost !py-3.5"><span>Again ↺</span></button>}
          </div>
          <p className="eyebrow mt-4 text-center text-[9px] text-bark/40">Live · {b.name} · gone at {b.done} s · space bar works too</p>
        </div>
      </div>
    </section>
  )
}
