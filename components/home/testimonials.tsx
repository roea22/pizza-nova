import { Star } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const testimonials = [
  {
    quote: "The best meal we had in Morocco. The lamb tagine was unforgettable!",
    author: "Sarah M.",
    location: "France",
  },
  {
    quote: "Elegant atmosphere, exceptional service, authentic flavors with a modern twist.",
    author: "Ahmed K.",
    location: "Casablanca",
  },
  {
    quote: "Hidden gem in the Medina. The rooftop dinner under the stars was magical.",
    author: "Lisa & Tom",
    location: "USA",
  },
]

export function Testimonials() {
  return (
    <section className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="What Our Guests Say"
          subtitle="Rated 4.9 out of 5 stars from 278 reviews"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="rounded-lg bg-card p-8 shadow-sm"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-secondary text-secondary"
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                {'"'}{testimonial.quote}{'"'}
              </blockquote>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
