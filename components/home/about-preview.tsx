import Image from "next/image"
import Link from "next/link"

export function AboutPreview() {
  return (
    <section className="bg-accent py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/courtyard.jpg"
              alt="Riad Zaytouna courtyard with traditional Moroccan architecture"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              Our Story
            </p>
            <h2 className="font-serif text-3xl font-bold text-accent-foreground md:text-4xl text-balance">
              Three Generations of Culinary Tradition
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-accent-foreground/80">
              Riad Zaytouna brings together three generations of culinary tradition. Our chef, trained
              in Fes and Paris, crafts dishes that honor Morocco{"'"}s rich heritage while embracing
              contemporary techniques. Every meal tells a story.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-accent-foreground/80">
              Set in a beautifully restored 18th-century riad, we invite you to experience the very
              best of Moroccan cuisine in an atmosphere of refined elegance.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center rounded-sm bg-secondary px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-secondary-foreground transition-all hover:bg-secondary/90"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
