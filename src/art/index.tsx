import type { HTMLAttributes } from 'react'

const files = import.meta.glob('./*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const ART: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([k, v]) => [k.replace('./', '').replace('.svg', ''), v]),
)

/** Inline an uploaded SVG so GSAP can animate its inner parts. */
export function Svg({ name, className = '', ...rest }: { name: string } & HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={`art ${className}`} dangerouslySetInnerHTML={{ __html: ART[name] ?? '' }} />
}

/** Shared gradients and symbols the menu, kitchen and closing art point at. Rendered once. */
export function ArtDefs() {
  return (
    <div aria-hidden className="art-defs">
      <div dangerouslySetInnerHTML={{ __html: ART['defs-counter'] + ART['defs-kitchen'] + ART['defs-closing'] }} />
    </div>
  )
}

/** Same glass geometry is used in the hero, serving and dunk scenes: bottom at 344, rim near 62. */
export function setTeaLevel(root: Element | null, y: number, names: { fill: string; surface: string; meniscus?: string }) {
  if (!root) return
  const rx = 74.51 + (302 - y) * 0.10285
  const fill = root.querySelector(names.fill)
  const surf = root.querySelector(names.surface)
  const men = names.meniscus ? root.querySelector(names.meniscus) : null
  fill?.setAttribute('y', String(y))
  fill?.setAttribute('height', String(Math.max(0, 344 - y)))
  surf?.setAttribute('cy', String(y))
  surf?.setAttribute('rx', String(rx))
  men?.setAttribute('cy', String(y + 1))
  men?.setAttribute('rx', String(rx - 4))
}
