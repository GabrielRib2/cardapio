'use client'

import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'

export type CartItem = {
  key: string
  productId: string
  name: string
  image: string
  unitPrice: number
  quantity: number
  details: string[]
  notes: string
}

type Action =
  | { type: 'add'; item: CartItem }
  | { type: 'setQuantity'; key: string; quantity: number }
  | { type: 'clear' }

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((i) => i.key === action.item.key)
      if (existing) {
        return state.map((i) =>
          i.key === action.item.key
            ? { ...i, quantity: Math.min(99, i.quantity + action.item.quantity) }
            : i,
        )
      }
      return [...state, action.item]
    }
    case 'setQuantity':
      if (action.quantity <= 0) return state.filter((i) => i.key !== action.key)
      return state.map((i) =>
        i.key === action.key ? { ...i, quantity: Math.min(99, action.quantity) } : i,
      )
    case 'clear':
      return []
  }
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: CartItem) => void
  setQuantity: (key: string, quantity: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [])

  const addItem = useCallback((item: CartItem) => dispatch({ type: 'add', item }), [])
  const setQuantity = useCallback(
    (key: string, quantity: number) => dispatch({ type: 'setQuantity', key, quantity }),
    [],
  )
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
      addItem,
      setQuantity,
      clear,
    }),
    [items, addItem, setQuantity, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
