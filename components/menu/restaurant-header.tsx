import Image from 'next/image'
import { Bike, Clock, MapPin, Star } from 'lucide-react'
import { DELIVERY_FEE, formatBRL } from '@/lib/menu'

export function RestaurantHeader() {
  return (
    <header className="px-4 pt-5 pb-4">
      <div className="flex items-center gap-3">
        <Image
          src="/images/logo-santos-dumont.png"
          alt="Logo Restaurante Santos Dumont"
          width={64}
          height={64}
          priority
          className="size-16 shrink-0 rounded-2xl object-cover ring-1 ring-border"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl leading-tight font-extrabold tracking-tight text-balance">
              Restaurante Santos Dumont
            </h1>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              Aberto agora
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="font-semibold text-foreground">4,8</span>
              <span>(2,3 mil)</span>
            </span>
          </div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 divide-x divide-border rounded-2xl border bg-card py-2.5 text-center">
        <div className="flex flex-col items-center gap-0.5 px-2">
          <dt className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            Entrega
          </dt>
          <dd className="text-sm font-semibold">30–45 min</dd>
        </div>
        <div className="flex flex-col items-center gap-0.5 px-2">
          <dt className="flex items-center gap-1 text-xs text-muted-foreground">
            <Bike className="size-3.5" aria-hidden="true" />
            Taxa
          </dt>
          <dd className="text-sm font-semibold">{formatBRL(DELIVERY_FEE)}</dd>
        </div>
        <div className="flex flex-col items-center gap-0.5 px-2">
          <dt className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            Distância
          </dt>
          <dd className="text-sm font-semibold">2,1 km</dd>
        </div>
      </dl>
    </header>
  )
}
