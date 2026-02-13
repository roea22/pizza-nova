import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"

const dishes = [
  {
    name: "Slow-Cooked Lamb Tagine",
    description: "Tender lamb with caramelized prunes and almonds",
    price: "280 MAD",
    image: "/images/lamb-tagine.jpg",
  },
  {
    name: "Royal Couscous",
    description: "Seven vegetables, traditional spices, house-made semolina",
    price: "220 MAD",
    image: "/images/royal-couscous.jpg",
  },
  {
    name: "Saffron Sea Bass",
    description: "Fresh catch with preserved lemon and olive tapenade",
    price: "260 MAD",
    image: "/images/saffron-sea-bass.jpg",
  },
]

export function FeaturedDishes() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Signature Creations"
          subtitle="Each dish is a tribute to Morocco's culinary heritage, crafted with the finest local ingredients"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="group overflow-hidden rounded-lg bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold text-primary">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
