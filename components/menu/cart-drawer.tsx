'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, Bike, CircleCheck, ShoppingBag } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet'
import { DELIVERY_FEE, formatBRL } from '@/lib/menu'
import { useCart } from './cart-provider'
import { QuantityStepper } from './quantity-stepper'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartDrawer({ open, onOpenChange }: Props) {
  const { items, subtotal, count, setQuantity, clear } = useCart()
  const [orderNumber, setOrderNumber] = useState<number | null>(null)
  const total = subtotal + (count > 0 ? DELIVERY_FEE : 0)

  function handleCheckout() {
    setOrderNumber(Math.floor(1000 + Math.random() * 9000))
    clear()
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) setOrderNumber(null)
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full gap-0 border-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <div className="flex items-center gap-2 border-b px-2 py-2">
          <SheetClose
            className="flex size-11 items-center justify-center rounded-full transition hover:bg-muted active:scale-90"
            aria-label="Voltar ao cardápio"
          >
            <ArrowLeft className="size-5" />
          </SheetClose>
          <div>
            <SheetTitle className="font-display text-lg font-extrabold">Sua sacola</SheetTitle>
            <SheetDescription className="text-xs">Restaurante Santos Dumont</SheetDescription>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="ml-auto rounded-lg px-3 py-2 text-sm font-semibold text-primary transition hover:bg-accent"
            >
              Limpar
            </button>
          )}
        </div>

        {orderNumber !== null ? (
          <div className="flex flex-1 animate-in flex-col items-center justify-center gap-3 px-8 text-center duration-300 fade-in zoom-in-95">
            <span className="flex size-20 items-center justify-center rounded-full bg-success/10 text-success">
              <CircleCheck className="size-10" />
            </span>
            <p className="font-display text-2xl font-extrabold">Pedido enviado!</p>
            <p className="text-sm text-muted-foreground">
              Pedido <span className="font-semibold text-foreground">#{orderNumber}</span> recebido. A
              previsão de entrega é de 30–45 min.
            </p>
            <SheetClose className="mt-4 h-12 rounded-xl bg-secondary px-6 text-sm font-bold text-secondary-foreground active:scale-95">
              Voltar ao cardápio
            </SheetClose>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingBag className="size-9" />
            </span>
            <p className="text-lg font-bold">Sua sacola está vazia</p>
            <p className="text-sm text-muted-foreground">Adicione itens do cardápio para continuar.</p>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <ul className="divide-y">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-3 px-4 py-4 animate-in fade-in">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">{item.name}</p>
                      {item.details.length > 0 && (
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.details.join(' · ')}
                        </p>
                      )}
                      {item.notes && (
                        <p className="mt-1 text-xs text-muted-foreground italic">
                          {'"'}
                          {item.notes}
                          {'"'}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold tabular-nums">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </span>
                        <QuantityStepper
                          size="sm"
                          value={item.quantity}
                          onChange={(q) => setQuantity(item.key, q)}
                          label={item.name}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="px-4 pb-4">
                <SheetClose className="w-full rounded-xl border border-dashed py-3 text-sm font-semibold text-primary transition hover:bg-accent">
                  Adicionar mais itens
                </SheetClose>
              </div>
            </div>

            <div className="border-t bg-card px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <dl className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">{formatBRL(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Bike className="size-4" aria-hidden="true" />
                    Taxa de entrega
                  </dt>
                  <dd className="tabular-nums">{formatBRL(DELIVERY_FEE)}</dd>
                </div>
                <div className="mt-1 flex justify-between text-base font-bold">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatBRL(total)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-4 flex h-14 w-full items-center justify-between rounded-xl bg-primary px-5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 transition active:scale-[0.98]"
              >
                <span>Finalizar pedido</span>
                <span className="tabular-nums">{formatBRL(total)}</span>
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
