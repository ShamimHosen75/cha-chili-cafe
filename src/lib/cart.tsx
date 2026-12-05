import { createContext, useContext, useState, type ReactNode } from 'react'

type Cart = { count: number; items: Record<string, number>; add: (name: string) => void; bump: number }
const CartCtx = createContext<Cart>({ count: 0, items: {}, add: () => {}, bump: 0 })

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({})
  const [bump, setBump] = useState(0)
  const add = (name: string) => {
    setItems((s) => ({ ...s, [name]: (s[name] ?? 0) + 1 }))
    setBump((b) => b + 1)
  }
  const count = Object.values(items).reduce((a, b) => a + b, 0)
  return <CartCtx.Provider value={{ count, items, add, bump }}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)
