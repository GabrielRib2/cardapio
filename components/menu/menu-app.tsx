'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { type Product, categories, products } from '@/lib/menu'
import { CartProvider, useCart } from './cart-provider'
import { CartBar } from './cart-bar'
import { CartDrawer } from './cart-drawer'
import { CategoryTabs } from './category-tabs'
import { ProductCard } from './product-card'
import { ProductSheet } from './product-sheet'
import { RestaurantHeader } from './restaurant-header'

export function MenuApp() {
  return (
    <CartProvider>
      <Menu />
    </CartProvider>
  )
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function Menu() {
  const { addItem, count } = useCart()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const [selected, setSelected] = useState<Product | null>(null)
  const [productOpen, setProductOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const scrollingTo = useRef<string | null>(null)

  const sections = useMemo(() => {
    const q = normalize(query.trim())
    return categories
      .map((category) => ({
        category,
        items: products.filter(
          (p) =>
            (p.categoryId === category.id ||
              p.additionalCategoryIds?.includes(category.id)) &&
            (!q || normalize(`${p.name} ${p.description}`).includes(q)),
        ),
      }))
      .filter((s) => s.items.length > 0)
  }, [query])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingTo.current) return
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActiveCategory(visible.target.id.replace('cat-', ''))
      },
      { rootMargin: '-140px 0px -55% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(`cat-${s.category.id}`)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  function handleSelectCategory(id: string) {
    setActiveCategory(id)
    scrollingTo.current = id
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      scrollingTo.current = null
    }, 700)
  }

  function openProduct(product: Product) {
    setSelected(product)
    setProductOpen(true)
  }

  function quickAdd(product: Product) {
    if (product.groups.some((g) => g.required)) {
      openProduct(product)
      return
    }
    addItem({
      key: product.id,
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice: product.price,
      quantity: 1,
      details: [],
      notes: '',
    })
  }

  const visibleCategories = sections.map((s) => s.category)

  return (
    <div className="mx-auto min-h-dvh max-w-2xl bg-background">
      <RestaurantHeader />

      <div className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-lg">
        <div className="px-4 pt-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Buscar no cardápio
            </label>
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar no cardápio"
              autoComplete="off"
              className="h-12 w-full rounded-xl border-0 bg-muted pr-11 pl-11 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-background active:scale-90"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        {visibleCategories.length > 0 && (
          <CategoryTabs
            categories={visibleCategories}
            activeId={activeCategory}
            onSelect={handleSelectCategory}
          />
        )}
      </div>

      <main className={count > 0 ? 'pb-32' : 'pb-10'}>
        {sections.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-6 py-20 text-center">
            <Search className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="text-lg font-bold">Nenhum item encontrado</p>
            <p className="text-sm text-muted-foreground">
              {'Não encontramos resultados para "'}
              {query}
              {'". Tente outro termo.'}
            </p>
          </div>
        ) : (
          sections.map(({ category, items }, sectionIndex) => (
            <section
              key={category.id}
              id={`cat-${category.id}`}
              aria-labelledby={`title-${category.id}`}
              className="scroll-mt-32 px-4 pt-6"
            >
              <h2
                id={`title-${category.id}`}
                className="mb-3 font-display text-xl font-extrabold tracking-tight"
              >
                {category.name}
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {items.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                    onQuickAdd={quickAdd}
                    priority={sectionIndex === 0 && i < 2}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      <CartBar onOpen={() => setCartOpen(true)} />

      <ProductSheet
        product={selected}
        open={productOpen}
        onOpenChange={setProductOpen}
        onAdded={() => setProductOpen(false)}
      />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  )
}
