'use client'

import { Minus, Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label: string
  size?: 'default' | 'sm'
}

export function QuantityStepper({ value, onChange, min = 0, max = 99, label, size = 'default' }: Props) {
  const showTrash = min === 0 && value === 1
  const btn = cn(
    'flex items-center justify-center rounded-lg transition-all duration-150 active:scale-90 disabled:opacity-30',
    size === 'sm' ? 'size-8' : 'size-10',
  )
  return (
    <div
      className={cn(
        'flex items-center rounded-xl border bg-card',
        size === 'sm' ? 'h-9 px-0.5' : 'h-12 px-1',
      )}
      role="group"
      aria-label={`Quantidade de ${label}`}
    >
      <button
        type="button"
        className={cn(btn, 'text-primary')}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={showTrash ? `Remover ${label}` : `Diminuir quantidade de ${label}`}
      >
        {showTrash ? <Trash2 className="size-4" /> : <Minus className="size-4" strokeWidth={3} />}
      </button>
      <span
        className={cn('text-center font-bold tabular-nums', size === 'sm' ? 'w-6 text-sm' : 'w-8')}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={cn(btn, 'text-primary')}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Aumentar quantidade de ${label}`}
      >
        <Plus className="size-4" strokeWidth={3} />
      </button>
    </div>
  )
}
