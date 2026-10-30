'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { type OptionGroup, type Product, formatBRL } from '@/lib/menu'
import { ProductBadge } from './product-card'
import { useCart } from './cart-provider'
import { QuantityStepper } from './quantity-stepper'

type Props = {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdded: () => void
}

export function ProductSheet({ product, open, onOpenChange, onAdded }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="mx-auto max-h-[94dvh] w-full max-w-lg gap-0 overflow-hidden rounded-t-3xl border-0 p-0 sm:bottom-4 sm:rounded-3xl"
      >
        {product && <ProductDetails key={product.id} product={product} onAdded={onAdded} />}
      </SheetContent>
    </Sheet>
  )
}

function ProductDetails({ product, onAdded }: { product: Product; onAdded: () => void }) {
  const { addItem } = useCart()
  const [selections, setSelections] = useState<Record<string, string[]>>({})
  const [notes, setNotes] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [showErrors, setShowErrors] = useState(false)
  const groupRefs = useRef<Record<string, HTMLFieldSetElement | null>>({})

  const priceAdjustment = product.groups.reduce((sum, group) => {
    const chosen = selections[group.id] ?? []
    if (group.priceMode === 'fixed') {
      const option = group.options.find((o) => chosen.includes(o.id))
      return sum + (option ? option.price - product.price : 0)
    }
    return sum + group.options.filter((o) => chosen.includes(o.id)).reduce((s, o) => s + o.price, 0)
  }, 0)
  const unitPrice = product.price + priceAdjustment
  const total = unitPrice * quantity

  const missing = product.groups.filter((g) => g.required && !(selections[g.id]?.length > 0))

  function toggle(group: OptionGroup, optionId: string) {
    setSelections((prev) => {
      const current = prev[group.id] ?? []
      if (group.type === 'single') return { ...prev, [group.id]: [optionId] }
      if (current.includes(optionId)) {
        return { ...prev, [group.id]: current.filter((id) => id !== optionId) }
      }
      if (group.max && current.length >= group.max) return prev
      return { ...prev, [group.id]: [...current, optionId] }
    })
  }

  function handleAdd() {
    if (missing.length > 0) {
      setShowErrors(true)
      groupRefs.current[missing[0].id]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const details = product.groups.flatMap((group) =>
      group.options
        .filter((o) => selections[group.id]?.includes(o.id))
        .map((o) =>
          group.priceMode === 'fixed'
            ? o.label
            : o.price > 0
              ? `${o.label} (+${formatBRL(o.price)})`
              : o.label,
        ),
    )
    const trimmedNotes = notes.trim()
    const key = [product.id, ...details, trimmedNotes].join('|')
    addItem({
      key,
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice,
      quantity,
      details,
      notes: trimmedNotes,
    })
    onAdded()
  }

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[4/3] w-full bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 512px) 512px, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-x-0 top-0 flex justify-center pt-2 sm:hidden" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-white/70" />
          </div>
          <SheetClose
            className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-card/95 text-foreground shadow-md backdrop-blur transition active:scale-90"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </SheetClose>
        </div>

        <div className="px-5 pt-5 pb-6">
          {product.badges.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1">
              {product.badges.map((b) => (
                <ProductBadge key={b} badge={b} product={product} />
              ))}
            </div>
          )}
          <SheetTitle className="font-display text-2xl leading-tight font-extrabold tracking-tight text-foreground">
            {product.name}
          </SheetTitle>
          <SheetDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {product.longDescription}
          </SheetDescription>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold">{formatBRL(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatBRL(product.originalPrice)}
              </span>
            )}
            {product.serves && (
              <span className="ml-auto text-xs text-muted-foreground">{product.serves}</span>
            )}
          </div>
        </div>

        {product.groups.map((group) => (
          <OptionGroupField
            key={group.id}
            ref={(el) => {
              groupRefs.current[group.id] = el
            }}
            group={group}
            productId={product.id}
            selected={selections[group.id] ?? []}
            invalid={showErrors && missing.some((m) => m.id === group.id)}
            onToggle={(optionId) => toggle(group, optionId)}
          />
        ))}

        <div className="px-5 py-5">
          <label htmlFor={`notes-${product.id}`} className="text-base font-bold">
            Alguma observação?
          </label>
          <Textarea
            id={`notes-${product.id}`}
            value={notes}
            onChange={(e) => setNotes(e.target.value.slice(0, 140))}
            placeholder="Ex.: sem cebola, maionese à parte..."
            rows={3}
            className="mt-2 resize-none rounded-xl text-base md:text-sm"
          />
          <p className="mt-1 text-right text-xs text-muted-foreground">{notes.length}/140</p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <QuantityStepper
          value={quantity}
          onChange={setQuantity}
          min={1}
          label={product.name}
        />
        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            'flex h-12 flex-1 items-center justify-between gap-2 rounded-xl px-4 text-sm font-bold transition-all duration-150 active:scale-[0.98]',
            missing.length > 0
              ? 'bg-muted text-muted-foreground'
              : 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90',
          )}
        >
          <span className="whitespace-nowrap">
            {missing.length > 0 ? 'Escolha opções' : 'Adicionar'}
          </span>
          <span className="whitespace-nowrap tabular-nums">{formatBRL(total)}</span>
        </button>
      </div>
    </>
  )
}

type GroupProps = {
  ref: React.Ref<HTMLFieldSetElement>
  group: OptionGroup
  productId: string
  selected: string[]
  invalid: boolean
  onToggle: (optionId: string) => void
}

function OptionGroupField({ ref, group, productId, selected, invalid, onToggle }: GroupProps) {
  const isSingle = group.type === 'single'
  const atMax = !isSingle && group.max !== undefined && selected.length >= group.max
  const name = `${productId}-${group.id}`
  const done = group.required && selected.length > 0

  return (
    <fieldset ref={ref} className="border-t-8 border-muted">
      <legend className="sr-only">{group.title}</legend>
      <div
        className={cn(
          'sticky top-0 z-10 flex items-center justify-between gap-3 bg-muted/90 px-5 py-3 backdrop-blur transition-colors',
          invalid && 'bg-destructive/10',
        )}
        aria-hidden="true"
      >
        <div>
          <p className="text-base font-bold">{group.title}</p>
          {group.description && (
            <p className="text-xs text-muted-foreground">
              {group.description}
              {!isSingle && group.max ? ` · ${selected.length}/${group.max}` : ''}
            </p>
          )}
        </div>
        {group.required ? (
          done ? (
            <span className="flex size-6 items-center justify-center rounded-full bg-success text-success-foreground">
              <Check className="size-4" strokeWidth={3} />
            </span>
          ) : (
            <span
              className={cn(
                'rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wide',
                invalid
                  ? 'animate-in zoom-in-95 bg-destructive text-white'
                  : 'bg-secondary text-secondary-foreground',
              )}
            >
              Obrigatório
            </span>
          )
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Opcional
          </span>
        )}
      </div>

      <ul className="divide-y divide-border px-5">
        {group.options.map((option) => {
          const checked = selected.includes(option.id)
          const disabled = !checked && atMax
          const id = `${name}-${option.id}`
          return (
            <li key={option.id}>
              <label
                htmlFor={id}
                className={cn(
                  'flex min-h-14 cursor-pointer items-center gap-3 py-3 transition-opacity',
                  disabled && 'cursor-not-allowed opacity-40',
                )}
              >
                <span className="flex-1">
                  <span className="block text-sm font-medium">{option.label}</span>
                  {option.price > 0 && (
                    <span className="block text-sm text-muted-foreground">
                      {group.priceMode === 'fixed'
                        ? formatBRL(option.price)
                        : `+ ${formatBRL(option.price)}`}
                    </span>
                  )}
                </span>
                <input
                  id={id}
                  type={isSingle ? 'radio' : 'checkbox'}
                  name={name}
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onToggle(option.id)}
                  aria-label={`${group.title}: ${option.label}`}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center border-2 transition-all duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
                    isSingle ? 'rounded-full' : 'rounded-md',
                    checked
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-input bg-card',
                  )}
                >
                  {checked &&
                    (isSingle ? (
                      <span className="size-2.5 rounded-full bg-primary-foreground animate-in zoom-in-50" />
                    ) : (
                      <Check className="size-4 animate-in zoom-in-50" strokeWidth={3} />
                    ))}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}
