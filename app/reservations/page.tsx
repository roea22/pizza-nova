"use client"

import Image from "next/image"
import { useState } from "react"
import { CalendarDays, Clock, Users, Phone, Info } from "lucide-react"

const timeSlots = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
]

const guestOptions = Array.from({ length: 7 }, (_, i) => i + 2)

const infoItems = [
  "Reservations recommended, especially for rooftop seating",
  "Smart casual dress code",
  "Children welcome (high chairs available)",
  "Private dining available for groups 10+",
  "Cancellation policy: 24 hours notice appreciated",
]

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[50vh] items-center justify-center">
        <Image
          src="/images/candlelit-table.jpg"
          alt="Candlelit table set for a romantic dinner"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-card md:text-6xl">
            Reserve Your Table
          </h1>
          <p className="mt-4 text-lg text-card/80">
            Join us for an unforgettable dining experience
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="rounded-lg border border-border bg-card p-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                    <CalendarDays className="h-8 w-8 text-accent" />
                  </div>
                  <h2 className="mt-6 font-serif text-2xl font-bold text-foreground">
                    Reservation Received
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-muted-foreground">
                    Thank you for your reservation request. We will confirm your booking within
                    24 hours via email or phone.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                        Email <span className="text-primary">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                        Phone Number <span className="text-primary">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="+212 6XX-XXXXXX"
                      />
                    </div>
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div>
                      <label htmlFor="date" className="mb-2 block text-sm font-medium text-foreground">
                        <CalendarDays className="mr-1.5 inline h-4 w-4" />
                        Date <span className="text-primary">*</span>
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="time" className="mb-2 block text-sm font-medium text-foreground">
                        <Clock className="mr-1.5 inline h-4 w-4" />
                        Time <span className="text-primary">*</span>
                      </label>
                      <select
                        id="time"
                        name="time"
                        required
                        className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="">Select time</option>
                        <optgroup label="Lunch (12:00 - 15:00)">
                          {timeSlots.slice(0, 6).map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </optgroup>
                        <optgroup label="Dinner (19:00 - 23:00)">
                          {timeSlots.slice(6).map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="guests" className="mb-2 block text-sm font-medium text-foreground">
                        <Users className="mr-1.5 inline h-4 w-4" />
                        Guests <span className="text-primary">*</span>
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        required
                        className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="">Select</option>
                        {guestOptions.map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 8 ? "+" : ""} guests
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label htmlFor="requests" className="mb-2 block text-sm font-medium text-foreground">
                      Special Requests
                    </label>
                    <textarea
                      id="requests"
                      name="requests"
                      rows={4}
                      className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Dietary requirements, occasion, seating preference..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-sm bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90 sm:w-auto"
                  >
                    Confirm Reservation
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* What to Know */}
              <div className="rounded-lg border border-border bg-card p-8">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-foreground">
                  <Info className="h-5 w-5 text-primary" />
                  What to Know
                </h3>
                <ul className="mt-6 space-y-4">
                  {infoItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Contact */}
              <div className="rounded-lg bg-accent p-8 text-center">
                <Phone className="mx-auto h-8 w-8 text-secondary" />
                <h3 className="mt-4 font-serif text-lg font-semibold text-accent-foreground">
                  Prefer to Call?
                </h3>
                <a
                  href="tel:+2125XXXXXXXX"
                  className="mt-2 block text-lg font-medium text-accent-foreground hover:text-secondary"
                >
                  +212 5XX-XXXXXX
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
