"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

type Category = "all" | "food" | "interior" | "rooftop"

const photos = [
  { src: "/images/riad-entrance.jpg", alt: "Riad Zaytouna traditional entrance with ornate door", category: "interior" as const },
  { src: "/images/lamb-tagine.jpg", alt: "Slow-cooked lamb tagine with prunes and almonds", category: "food" as const },
  { src: "/images/rooftop-terrace.jpg", alt: "Rooftop terrace with panoramic medina views at sunset", category: "rooftop" as const },
  { src: "/images/interior-dining.jpg", alt: "Interior dining room with zellige tiles and carved cedar", category: "interior" as const },
  { src: "/images/saffron-sea-bass.jpg", alt: "Saffron sea bass with preserved lemon", category: "food" as const },
  { src: "/images/courtyard.jpg", alt: "Riad courtyard with central fountain and lush plants", category: "interior" as const },
  { src: "/images/royal-couscous.jpg", alt: "Royal couscous with seven vegetables beautifully presented", category: "food" as const },
  { src: "/images/candlelit-table.jpg", alt: "Romantic candlelit table setting", category: "interior" as const },
  { src: "/images/pastilla.jpg", alt: "Pastilla royale dusted with cinnamon", category: "food" as const },
  { src: "/images/mint-tea.jpg", alt: "Traditional Moroccan mint tea service", category: "food" as const },
  { src: "/images/bread-oven.jpg", alt: "Traditional bread fresh from the oven", category: "food" as const },
  { src: "/images/hero.jpg", alt: "Elegant dining atmosphere at Riad Zaytouna", category: "interior" as const },
]

const filters: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Food", value: "food" },
  { label: "Interior", value: "interior" },
  { label: "Rooftop", value: "rooftop" },
]

export default function GalleryPage() {
  const [active, setActive] = useState<Category>("all")
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = active === "all" ? photos : photos.filter((p) => p.category === active)

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[50vh] items-center justify-center">
        <Image
          src="/images/courtyard.jpg"
          alt="Riad Zaytouna courtyard"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-card md:text-6xl">Gallery</h1>
          <p className="mt-4 text-lg text-card/80">
            A glimpse into our world
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Filter Buttons */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActive(filter.value)}
                className={cn(
                  "rounded-sm px-6 py-2.5 text-sm font-medium uppercase tracking-wider transition-all",
                  active === filter.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((photo, index) => (
              <button
                key={photo.src}
                onClick={() => setLightbox(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/20" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 text-card hover:text-card/80"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-h-[85vh] max-w-5xl w-full aspect-[4/3]">
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
