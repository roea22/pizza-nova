import Image from "next/image"
import type { Metadata } from "next"
import { Leaf, Recycle, BookOpen, Heart, Award } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "About Us | Riad Zaytouna",
  description:
    "Discover the story behind Riad Zaytouna - three generations of Moroccan culinary tradition, led by Chef Youssef Benjelloun.",
}

const values = [
  {
    icon: Leaf,
    title: "Authentic Ingredients",
    description: "We source from local producers and traditional souks",
  },
  {
    icon: Recycle,
    title: "Sustainable Practices",
    description: "Zero-waste kitchen, composting, eco-friendly operations",
  },
  {
    icon: BookOpen,
    title: "Cultural Heritage",
    description: "Preserving Moroccan culinary traditions for future generations",
  },
  {
    icon: Heart,
    title: "Community",
    description: "Supporting local artisans, farmers, and family businesses",
  },
]

const awards = [
  "TripAdvisor Travelers' Choice Award 2023",
  'Featured in Conde Nast Traveler "Best Restaurants in Marrakech"',
  "Michelin Guide Recommendation 2024",
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[50vh] items-center justify-center">
        <Image
          src="/images/chef-youssef.jpg"
          alt="Chef Youssef Benjelloun at work in the kitchen"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-card md:text-6xl">
            Our Story
          </h1>
          <p className="mt-4 text-lg text-card/80">
            Three generations, one passion
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Est. 2018
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
                Three Generations, One Passion
              </h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
                <p>
                  Riad Zaytouna was born from a dream to share Morocco{"'"}s culinary soul with the
                  world. Our chef, Youssef Benjelloun, learned the secrets of Moroccan cooking from
                  his grandmother in the souks of Fes, refined his techniques at Le Cordon Bleu in
                  Paris, and returned home to create something truly special.
                </p>
                <p>
                  In 2018, we restored this 18th-century riad in the heart of Marrakech{"'"}s Medina,
                  preserving its zellige tilework, carved cedar ceilings, and tranquil courtyard.
                  Today, Riad Zaytouna is a place where tradition meets innovation{"—"}where the tagine
                  simmering on the stove carries the same spices our grandmothers used, but the
                  presentation reflects our contemporary vision.
                </p>
                <p>
                  Every ingredient is sourced from local farms and markets. Every dish is prepared
                  with respect for tradition and passion for excellence. Every guest becomes part of
                  our family.
                </p>
              </div>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg lg:mt-12">
              <Image
                src="/images/interior-dining.jpg"
                alt="Riad Zaytouna interior dining room with zellige tiles"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-lg bg-card p-8 text-center shadow-sm"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src="/images/chef-youssef.jpg"
                alt="Chef Youssef Benjelloun"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Meet the Chef
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Chef Youssef Benjelloun
              </h2>
              <blockquote className="mt-8 border-l-4 border-primary pl-6">
                <p className="font-serif text-lg italic leading-relaxed text-foreground">
                  {"\"Cooking is storytelling. Each dish carries the history of Morocco—the Berber spices, the Arab influences, the Mediterranean flavors. My mission is to honor these stories while creating new ones.\""}
                </p>
              </blockquote>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                Trained in the family kitchens of Fes and the rigorous halls of Le Cordon Bleu in
                Paris, Chef Youssef brings a unique perspective that bridges centuries of Moroccan
                tradition with contemporary culinary innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-accent py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <SectionHeading title="Awards & Recognition" light />
          <div className="grid gap-6 md:grid-cols-3">
            {awards.map((award) => (
              <div
                key={award}
                className="flex flex-col items-center rounded-lg border border-accent-foreground/10 p-8"
              >
                <Award className="h-8 w-8 text-secondary" />
                <p className="mt-4 font-serif text-base font-medium text-accent-foreground">
                  {award}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
