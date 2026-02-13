import { Clock, MapPin } from "lucide-react"

export function HoursLocation() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Hours */}
          <div className="flex flex-col items-center rounded-lg border border-border bg-card p-10 text-center">
            <Clock className="h-10 w-10 text-primary" />
            <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
              Opening Hours
            </h3>
            <div className="mt-6 space-y-2 text-muted-foreground">
              <p className="text-lg font-medium text-foreground">Tuesday - Sunday</p>
              <p>Lunch: 12:00 - 15:00</p>
              <p>Dinner: 19:00 - 23:00</p>
              <p className="mt-4 text-sm font-medium text-primary">Closed Mondays</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center rounded-lg border border-border bg-card p-10 text-center">
            <MapPin className="h-10 w-10 text-primary" />
            <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
              Find Us
            </h3>
            <p className="mt-6 text-muted-foreground">
              12 Derb El Ferrane, Medina<br />
              Marrakech 40000, Morocco
            </p>
            <a
              href="https://maps.google.com/?q=Riad+Zaytouna+Marrakech"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center rounded-sm bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-accent/90"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
