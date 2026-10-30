'use client'

import { ShoppingBag } from 'lucide-react'
import { formatBRL } from '@/lib/menu'
import { useCart } from './cart-provider'

export function CartBar({ onOpen }: { onOpen: () => void }) {
  const { count, subtotal } = useCart()
  if (count === 0) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={onOpen}
        className="pointer-events-auto mx-auto flex h-16 w-full max-w-lg animate-in items-center gap-3 rounded-2xl bg-secondary pr-2 pl-3 text-secondary-foreground shadow-2xl shadow-black/30 duration-300 fade-in slide-in-from-bottom-8 active:scale-[0.98]"
      >
        <span className="relative flex size-11 items-center justify-center rounded-xl bg-white/10">
          <ShoppingBag className="size-5" aria-hidden="true" />
          <span
            key={count}
            className="absolute -top-1.5 -right-1.5 flex size-6 animate-in items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground duration-300 zoom-in-50"
          >
            {count}
          </span>
        </span>
        <span className="flex flex-col items-start text-left">
          <span className="text-xs text-secondary-foreground/70">
            {count} {count === 1 ? 'item' : 'itens'}
          </span>
          <span className="text-base font-bold tabular-nums">{formatBRL(subtotal)}</span>
        </span>
        <span className="ml-auto flex h-12 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground">
          Ver sacola
        </span>
      </button>
    </div>
  )
}
