'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import type { Category } from '@/lib/menu'

type Props = {
  categories: Category[]
  activeId: string
  onSelect: (id: string) => void
}

export function CategoryTabs({ categories, activeId, onSelect }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLButtonElement>(`[data-id="${activeId}"]`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [activeId])

  return (
    <nav aria-label="Categorias do cardápio">
      <div ref={listRef} className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3">
        {categories.map((category) => {
          const active = category.id === activeId
          return (
            <button
              key={category.id}
              type="button"
              data-id={category.id}
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelect(category.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95',
                active
                  ? 'bg-secondary text-secondary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:text-foreground',
              )}
            >
              {category.name}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
