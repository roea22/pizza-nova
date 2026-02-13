import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center">
      <Image
        src="/images/hero.jpg"
        alt="Elegant Moroccan dining room at Riad Zaytouna"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-foreground/60" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-secondary">
          Modern Moroccan Fusion
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight text-card md:text-6xl lg:text-7xl text-balance">
          {"Experience Morocco's Flavors, Reimagined"}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-card/80 md:text-xl">
          {"Traditional cuisine meets modern elegance in the heart of Marrakech's Medina"}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/reservations"
            className="inline-flex items-center rounded-sm bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90"
          >
            Reserve a Table
          </Link>
          <Link
            href="/menu"
            className="inline-flex items-center rounded-sm border-2 border-card/40 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-card transition-all hover:border-card hover:bg-card/10"
          >
            View Menu
          </Link>
        </div>

        <a
          href="tel:+2125XXXXXXXX"
          className="mt-8 inline-block text-sm text-card/70 transition-colors hover:text-card"
        >
          +212 5XX-XXXXXX
        </a>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-10 w-6 rounded-full border-2 border-card/40 p-1">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-card/60" />
        </div>
      </div>
    </section>
  )
}
