import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useCart } from '../lib/cart'

/** Pill that rolls "Add +" up into "Added ✓" for a beat. Never opens the card it sits on. */
export default function AddButton({ id, large = false }: { id: string; large?: boolean }) {
  const { add } = useCart()
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = (e: MouseEvent) => {
    e.stopPropagation()
    add(id)
    setDone(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setDone(false), 1100)
  }

  const size = large ? 'px-6 py-3.5 text-sm' : 'px-4 py-2 text-xs'
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden rounded-full bg-bark font-medium text-cream transition-colors duration-300 hover:bg-chili ${size}`}
    >
      <span className={`block transition-transform duration-300 ease-out ${done ? '-translate-y-[180%]' : ''}`}>{large ? 'Add to order +' : 'Add +'}</span>
      <span aria-hidden className={`absolute inset-0 grid place-items-center transition-transform duration-300 ease-out ${done ? '' : 'translate-y-[180%]'}`}>Added ✓</span>
    </button>
  )
}
