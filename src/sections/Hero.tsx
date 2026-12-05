import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Svg, setTeaLevel } from '../art'
import { scrollToId } from '../lib/scroll'

const LEVEL = { fill: '.tea-fill', surface: '.tea-surface', meniscus: '.tea-meniscus' }

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const art = root.current!.querySelector('.hero-art')
    const tea = { y: 338 }
    const paint = () => setTeaLevel(art, tea.y, LEVEL)
    paint()

    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
    intro
      .from('.hero-line > span', { yPercent: 110, duration: 1.3, stagger: 0.1 })
      .from('.hero-art', { y: 60, autoAlpha: 0, duration: 1.4 }, 0.1)
      .from('.sticker', { scale: 0, rotate: -30, duration: 1, stagger: 0.07, ease: 'back.out(1.8)' }, 0.5)
      .from('.hero-fade', { autoAlpha: 0, y: 16, duration: 1, stagger: 0.06 }, 0.55)
      .to(tea, { y: 290, duration: 1.8, ease: 'power2.inOut', onUpdate: paint }, 0.5)

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=110%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    })
    tl.to(tea, { y: 78, onUpdate: paint }, 0)
      .to('.hero-art', { scale: 1.08, yPercent: -4 }, 0)
      .to('.sticker-a', { x: -50, y: -70, rotate: -25 }, 0)
      .to('.sticker-b', { x: 70, y: -50, rotate: 30 }, 0)
      .to('.sticker-c', { x: -70, y: 50, rotate: 18 }, 0)
      .to('.sticker-d', { x: 70, y: 60, rotate: -20 }, 0)
      .to('.scroll-hint', { autoAlpha: 0, duration: 0.15 }, 0)
      .to('.hero-copy', { y: -50, autoAlpha: 0, duration: 0.45 }, 0.55)
      .to('.hero-pour', { autoAlpha: 1, y: 0, duration: 0.4 }, 0.6)
  }, { scope: root })

  return (
    <section id="top" ref={root} className="relative flex h-svh min-h-[620px] items-start overflow-hidden bg-[radial-gradient(ellipse_at_62%_42%,#fbefd6_0%,#f3e4c6_55%,#e8d2a6_100%)] md:items-center">
      <div className="hero-copy relative z-10 mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-[1fr_1.1fr]">
        <div className="self-start pt-20 md:self-center md:pt-0">
          <p className="hero-fade eyebrow mb-4 text-chili md:mb-5">Cha house · since the first boil</p>
          <h1 className="display text-[clamp(3.4rem,9vw,8.5rem)]">
            <span className="hero-line block overflow-hidden pb-2"><span className="block">Cha first,</span></span>
            <span className="hero-line block overflow-hidden pb-2"><span className="block italic text-chili">always.</span></span>
          </h1>
          <p lang="bn" className="hero-fade bangla mt-1 text-[clamp(1.1rem,2.4vw,1.9rem)] md:mt-2 font-semibold text-bark/70">চা আগে, সবসময়।</p>
          <p className="hero-fade mt-3 max-w-md text-[15px] leading-relaxed text-bark/75 md:mt-6 md:text-[17px]">
            A small cha house in Puran Dhaka. Ginger pounded every morning, milk boiled up three times, poured from as high as the arm goes.
          </p>
          <div className="hero-fade mt-6 flex flex-wrap gap-3 md:mt-8">
            <button className="btn btn-dark" onClick={() => scrollToId('the-counter')}>See the menu <span aria-hidden>→</span></button>
            <button className="btn btn-ghost" onClick={() => scrollToId('visit')}><span>Find us</span></button>
          </div>
        </div>
        <div aria-hidden className="hidden md:block" />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute bottom-[3%] left-1/2 w-[min(80vw,420px)] -translate-x-1/2 md:bottom-auto md:left-auto md:right-[2%] md:top-1/2 md:w-[min(52vw,740px)] md:translate-x-0 md:-translate-y-1/2">
          <Svg name="hero" className="hero-art will-change-transform" />

          <div className="sticker sticker-a absolute left-[8%] top-[-6%]">
            <div className="bob grid h-20 w-20 place-items-center bg-chili text-cream md:h-24 md:w-24 [clip-path:polygon(50%_0,61%_14%,78%_6%,79%_24%,96%_28%,88%_44%,100%_56%,85%_65%,90%_83%,72%_82%,64%_98%,50%_88%,36%_98%,28%_82%,10%_83%,15%_65%,0_56%,12%_44%,4%_28%,21%_24%,22%_6%,39%_14%)]" style={{ ['--r' as string]: '-12deg' }}>
              <span className="text-center font-serif text-2xl font-extrabold leading-none">11<span className="text-sm">min</span><br /><span className="eyebrow text-[8px]">a batch</span></span>
            </div>
          </div>
          <div className="sticker sticker-b absolute right-[8%] top-[-10%]">
            <div className="bob grid h-20 w-20 place-items-center rounded-full bg-bark text-cream md:h-24 md:w-24" style={{ animationDelay: '-1.5s' }}>
              <span className="text-center font-serif text-3xl font-extrabold italic leading-none">3×<br /><span className="eyebrow text-[8px] not-italic">boiled up</span></span>
            </div>
          </div>
          <div className="sticker sticker-c absolute left-[-2%] top-[40%] hidden md:block">
            <div className="bob rounded-[2rem] bg-mustard px-6 py-4 text-bark shadow-lg" style={{ ['--r' as string]: '-6deg', animationDelay: '-3s' }}>
              <span className="block font-serif text-3xl font-extrabold leading-none"><span className="bangla font-bold">৳</span>20</span>
              <span className="eyebrow text-[8px]">a glass</span>
            </div>
          </div>
          <div className="sticker sticker-d absolute right-[-2%] top-[36%] hidden md:block">
            <div className="bob rounded-2xl bg-leaf px-5 py-4 text-bark shadow-lg" style={{ ['--r' as string]: '8deg', animationDelay: '-2s' }}>
              <span className="block font-serif text-3xl font-extrabold leading-none">6<span className="text-lg">am</span></span>
              <span className="eyebrow text-[8px]">first boil</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-pour pointer-events-none invisible absolute inset-x-0 bottom-10 z-10 translate-y-6 text-center opacity-0">
        <p className="eyebrow text-bark/70">Dudh cha · 90 ml · ৳20 · 6 am to 11 pm, every day</p>
      </div>
      <div className="scroll-hint hero-fade absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-center md:block">
        <span className="eyebrow inline-flex items-center gap-2 text-bark/60">Scroll for the first pan <span className="inline-block animate-bounce">↓</span></span>
      </div>
    </section>
  )
}
