import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu | Riad Zaytouna",
  description:
    "Explore our menu of traditional Moroccan dishes with a contemporary twist. From lamb tagine to saffron sea bass, each dish tells a story.",
}

const starters = [
  {
    name: "Moroccan Mezze Platter",
    description: "Hummus, zaalouk, taktouka, marinated olives, fresh bread",
    price: "95 MAD",
  },
  {
    name: "Pastilla Royale",
    description:
      "Delicate phyllo pastry with spiced chicken and almonds, dusted with cinnamon",
    price: "85 MAD",
  },
  {
    name: "Harira Soup",
    description: "Traditional lentil and tomato soup with fresh herbs and lemon",
    price: "60 MAD",
  },
]

const mains = [
  {
    name: "Slow-Cooked Lamb Tagine",
    description: "With caramelized prunes, almonds, and aromatic spices",
    price: "280 MAD",
  },
  {
    name: "Royal Couscous",
    description: "Seven vegetables, chickpeas, raisins, house-made semolina",
    price: "220 MAD",
  },
  {
    name: "Chicken with Preserved Lemons",
    description: "Free-range chicken, green olives, saffron sauce",
    price: "200 MAD",
  },
  {
    name: "Saffron Sea Bass",
    description: "Fresh Mediterranean catch, preserved lemon, olive tapenade",
    price: "260 MAD",
  },
  {
    name: "Vegetarian Tagine",
    description: "Seasonal vegetables, apricots, toasted almonds",
    price: "150 MAD",
  },
  {
    name: "Grilled Kefta",
    description: "Spiced ground lamb, tomato chermoula, cumin flatbread",
    price: "180 MAD",
  },
]

const desserts = [
  {
    name: "Orange Blossom Creme Brulee",
    description: "Classic French dessert with Moroccan twist",
    price: "65 MAD",
  },
  {
    name: "Almond Briouats",
    description: "Crispy pastries filled with almond paste and honey",
    price: "55 MAD",
  },
  {
    name: "Mint Tea & Moroccan Cookies",
    description: "Traditional selection",
    price: "45 MAD",
  },
  {
    name: "Date and Walnut Cake",
    description: "With cardamom ice cream",
    price: "60 MAD",
  },
]

const beverages = [
  { name: "Fresh Moroccan Mint Tea", price: "25 MAD" },
  { name: "Traditional Coffee", price: "20 MAD" },
  { name: "Fresh Orange Juice", price: "30 MAD" },
  { name: "Selection of Moroccan Wines", price: "45-85 MAD / glass" },
  { name: "Signature Mocktails", price: "45 MAD" },
]

interface MenuItemProps {
  name: string
  description?: string
  price: string
}

function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/50 py-5 last:border-0">
      <div>
        <h3 className="font-serif text-lg font-semibold text-foreground">{name}</h3>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <span className="shrink-0 font-serif text-base font-semibold text-primary">
        {price}
      </span>
    </div>
  )
}

interface MenuCategoryProps {
  title: string
  priceRange: string
  items: MenuItemProps[]
}

function MenuCategory({ title, priceRange, items }: MenuCategoryProps) {
  return (
    <div className="mb-16">
      <div className="mb-6 flex items-end justify-between border-b-2 border-primary/20 pb-3">
        <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          {title}
        </h2>
        <span className="text-sm font-medium text-muted-foreground">{priceRange}</span>
      </div>
      <div>
        {items.map((item) => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>
    </div>
  )
}

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[50vh] items-center justify-center">
        <Image
          src="/images/pastilla.jpg"
          alt="Beautifully plated Moroccan pastilla"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-card md:text-6xl">
            Our Menu
          </h1>
          <p className="mt-4 text-lg text-card/80">
            A culinary journey through Morocco
          </p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <MenuCategory title="Starters" priceRange="60 - 95 MAD" items={starters} />
          <MenuCategory title="Main Courses" priceRange="150 - 320 MAD" items={mains} />
          <MenuCategory title="Desserts" priceRange="45 - 65 MAD" items={desserts} />

          {/* Beverages */}
          <div className="mb-16">
            <div className="mb-6 border-b-2 border-primary/20 pb-3">
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                Beverages
              </h2>
            </div>
            <div>
              {beverages.map((item) => (
                <MenuItem key={item.name} {...item} />
              ))}
            </div>
          </div>

          {/* Note */}
          <div className="rounded-lg border border-border bg-card p-6 text-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              All dishes can be adapted for dietary requirements. Please inform your
              server of any allergies.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
