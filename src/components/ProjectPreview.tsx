import {
  BookOpen,
  Code2,
  Coffee,
  Film,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import type { Project } from '../types/portfolio'

interface ProjectPreviewProps {
  kind: Project['previewKind']
  imageUrl?: string
  title?: string
}

export function ProjectPreview({ kind, imageUrl, title }: ProjectPreviewProps) {
  if (imageUrl && imageUrl.trim().length > 0) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#0c0c0f]">
        <img
          src={imageUrl}
          alt={title ? `${title} preview` : 'Project preview'}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#0c0c0f]">
      {/* Subtle browser chrome header */}
      <div className="flex h-7 items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="h-3 w-28 rounded-full bg-white/[0.05]" />
        <div className="w-8" />
      </div>

      {/* Bespoke mini UI mockup per project */}
      <div className="relative h-[calc(100%-1.75rem)] w-full p-4">
        {kind === 'tech-hub' && (
          <div className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500/20 text-amber-400">
                  <BookOpen className="h-3.5 w-3.5" />
                </div>
                <span className="text-[11px] font-semibold text-zinc-100">Tech-Hub</span>
              </div>
              <div className="flex gap-1.5">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-tech text-[9px] text-amber-400">
                  React
                </span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono-tech text-[9px] text-zinc-400">
                  Node
                </span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono-tech text-[9px] text-zinc-400">
                  Mongo
                </span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {['Frontend', 'APIs', 'DBMS', 'DSA', 'Java', 'Git'].map((topic, idx) => (
                <div
                  key={topic}
                  className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
                >
                  <div
                    className={`h-1 w-8 rounded-full ${
                      idx === 0 || idx === 3 ? 'bg-amber-400/70' : 'bg-white/20'
                    }`}
                  />
                  <span className="text-[10px] font-medium text-zinc-300">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {kind === 'restaurant' && (
          <div className="grid h-full grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-[11px] font-semibold text-zinc-100">Live Menu</span>
              </div>
              {[
                { name: 'Woodfire Margherita', price: '₹340' },
                { name: 'Smoked Paneer Bowl', price: '₹290' },
                { name: 'Cold Brew Tonic', price: '₹180' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5"
                >
                  <span className="text-[10px] text-zinc-200">{item.name}</span>
                  <span className="font-mono-tech text-[9px] text-amber-400">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-amber-500/20 bg-amber-500/[0.06] p-2.5">
              <div>
                <p className="font-mono-tech text-[9px] uppercase text-amber-300/80">
                  Order #104
                </p>
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-4/5 rounded bg-white/10" />
                </div>
              </div>
              <div className="rounded bg-amber-500 px-2 py-1 text-center text-[9px] font-semibold text-zinc-950">
                ₹810 Total
              </div>
            </div>
          </div>
        )}

        {kind === 'movie' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Film className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-[11px] font-semibold text-zinc-100">
                  Seat Booking
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-tech text-[8px] text-amber-400">
                  Spring Boot
                </span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono-tech text-[8px] text-zinc-400">
                  TiDB
                </span>
              </div>
            </div>
            {/* Screen indicator */}
            <div className="mx-auto h-1 w-3/5 rounded-full bg-amber-400/50" />
            {/* Mini seat grid */}
            <div className="grid grid-cols-8 gap-1 px-2">
              {Array.from({ length: 24 }).map((_, i) => {
                const selected = i === 10 || i === 11 || i === 19
                const booked = i === 2 || i === 3 || i === 13 || i === 21
                return (
                  <span
                    key={i}
                    className={`h-3 rounded-[3px] border ${
                      selected
                        ? 'border-amber-400 bg-amber-500/80'
                        : booked
                          ? 'border-white/5 bg-white/10'
                          : 'border-white/15 bg-white/[0.03]'
                    }`}
                  />
                )
              })}
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-1.5">
              <span className="font-mono-tech text-[8px] text-zinc-400">
                3 seats selected · 7:30 PM
              </span>
              <span className="rounded bg-amber-500 px-2 py-0.5 text-[8px] font-semibold text-zinc-950">
                Confirm
              </span>
            </div>
          </div>
        )}

        {kind === 'cafe' && (
          <div className="flex h-full items-center justify-between gap-3 rounded-lg border border-amber-500/15 bg-gradient-to-br from-amber-500/[0.08] via-zinc-900/40 to-zinc-950 p-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-medium text-amber-300">
                <Coffee className="h-3 w-3" />
                Pocket Cafe
              </div>
              <p className="text-sm font-semibold leading-tight text-zinc-100">
                Fresh brews,
                <br />
                crafted daily.
              </p>
              <div className="inline-block rounded-full bg-zinc-100 px-2.5 py-1 text-[9px] font-semibold text-zinc-900">
                Explore Menu
              </div>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {['Espresso', 'Flat White', 'Matcha'].map((drink) => (
                <div
                  key={drink}
                  className="rounded-md border border-white/[0.08] bg-black/30 px-3 py-1.5 text-[9px] text-zinc-300"
                >
                  {drink}
                </div>
              ))}
            </div>
          </div>
        )}

        {kind === 'myntra' && (
          <div className="flex h-full flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-[11px] font-semibold text-zinc-100">
                  Storefront Grid
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono-tech text-[9px] text-zinc-200">
                Bag (3)
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {['40% OFF', 'NEW', '25% OFF'].map((badge, idx) => (
                <div
                  key={badge}
                  className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
                >
                  <div className="flex justify-end">
                    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono-tech text-[7px] text-amber-300">
                      {badge}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-4/5 rounded bg-white/25" />
                    <div className="font-mono-tech text-[9px] text-zinc-400">
                      ₹{1299 + idx * 400}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {kind === 'portfolio' && (
          <div className="flex h-full flex-col justify-between rounded-lg border border-white/[0.07] bg-[#09090b] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[9px] text-zinc-400">
                portfolio-v2.tsx
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] text-amber-300">
                <Sparkles className="h-2.5 w-2.5" />
                ⌘K Ready
              </span>
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-zinc-100">
                Editorial clarity,
                <span className="text-amber-400"> engineered.</span>
              </p>
              <div className="mt-2.5 flex gap-1.5">
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[9px] font-medium text-zinc-900">
                  Case Studies
                </span>
                <span className="rounded-md border border-white/10 px-2 py-0.5 text-[9px] text-zinc-400">
                  Dark / Light
                </span>
              </div>
            </div>
          </div>
        )}

        {kind === 'generic' && (
          <div className="flex h-full flex-col justify-between rounded-lg border border-amber-500/15 bg-gradient-to-br from-amber-500/[0.07] via-zinc-900/50 to-zinc-950 p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-tech text-[9px] text-zinc-300">
                Featured Build
              </span>
            </div>
            <div>
              <p className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-100">
                {title || 'New Project'}
              </p>
              <div className="mt-2.5 flex gap-1.5">
                <span className="h-1.5 w-10 rounded-full bg-amber-400/70" />
                <span className="h-1.5 w-6 rounded-full bg-white/15" />
                <span className="h-1.5 w-4 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle hover sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
    </div>
  )
}
