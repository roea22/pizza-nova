import { Landmark, Sun, Users } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const features = [
  {
    icon: Landmark,
    title: "Historic Riad",
    description: "Restored 18th-century architecture with original zellige tilework and carved cedar ceilings",
  },
  {
    icon: Sun,
    title: "Rooftop Terrace",
    description: "Panoramic medina views and starlit dining on our beautifully appointed terrace",
  },
  {
    icon: Users,
    title: "Intimate Dining",
    description: "Only 40 seats for a personalized, attentive dining experience",
  },
]

export function Ambiance() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="An Unforgettable Setting"
          subtitle="Dine in the timeless beauty of a centuries-old Moroccan riad"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center rounded-lg border border-border bg-card p-10 text-center transition-shadow hover:shadow-md"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
