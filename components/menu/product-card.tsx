import Image from 'next/image'
import { Flame, Leaf, Plus, Sparkles, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type Badge, type Product, discountPercent, formatBRL } from '@/lib/menu'

export function ProductBadge({ badge, product }: { badge: Badge; product: Product }) {
  const config = {
    popular: { label: 'Popular', icon: Flame, className: 'bg-secondary text-secondary-foreground' },
    discount: {
      label: `-${discountPercent(product)}%`,
      icon: Tag,
      className: 'bg-primary text-primary-foreground',
    },
    new: { label: 'Novo', icon: Sparkles, className: 'bg-accent text-accent-foreground' },
    veggie: { label: 'Vegano', icon: Leaf, className: 'bg-success/10 text-success' },
  }[badge]
  const Icon = config.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide',
        config.className,
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {config.label}
    </span>
  )
}

type Props = {
  product: Product
  onOpen: (product: Product) => void
  onQuickAdd: (product: Product) => void
  priority?: boolean
}

export function ProductCard({ product, onOpen, onQuickAdd, priority }: Props) {
  return (
    <article className="group relative flex gap-3 rounded-2xl border bg-card p-3 transition-all duration-200 hover:border-foreground/20 hover:shadow-md active:scale-[0.99]">
      <div className="flex min-w-0 flex-1 flex-col">
        {product.badges.length > 0 && (
          <div className="mb-1.5 flex flex-wrap gap-1">
            {product.badges.map((b) => (
              <ProductBadge key={b} badge={b} product={product} />
            ))}
          </div>
        )}
        <h3 className="text-base leading-snug font-bold">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none after:focus-visible:ring-2 after:focus-visible:ring-ring"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-base font-bold">{formatBRL(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatBRL(product.originalPrice)}
            </span>
          )}
        </div>
      </div>

      <div className="pointer-events-none relative size-28 shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="112px"
          priority={priority}
          className="rounded-xl object-cover"
        />
        <button
          type="button"
          onClick={() => onQuickAdd(product)}
          aria-label={`Adicionar ${product.name}`}
          className="pointer-events-auto absolute -right-1 -bottom-1 z-10 flex size-10 items-center justify-center rounded-full border-4 border-card bg-primary text-primary-foreground shadow-lg transition-transform duration-150 hover:scale-105 active:scale-90"
        >
          <Plus className="size-5" strokeWidth={3} />
        </button>
      </div>
    </article>
  )
}
