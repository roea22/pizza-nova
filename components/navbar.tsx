"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex flex-col" onClick={() => setMobileOpen(false)}>
          <span className={cn(
            "font-serif text-2xl font-bold tracking-tight transition-colors",
            scrolled ? "text-primary" : "text-card"
          )}>
            Riad Zaytouna
          </span>
          <span className={cn(
            "text-xs uppercase tracking-[0.25em] transition-colors",
            scrolled ? "text-muted-foreground" : "text-card/80"
          )}>
            Marrakech
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary",
                pathname === link.href
                  ? scrolled ? "text-primary" : "text-secondary"
                  : scrolled ? "text-foreground" : "text-card/90"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+2125XXXXXXXX"
            className={cn(
              "flex items-center gap-2 text-sm transition-colors",
              scrolled ? "text-foreground" : "text-card/90"
            )}
          >
            <Phone className="h-4 w-4" />
            <span className="sr-only">Call us</span>
          </a>
          <Link
            href="/reservations"
            className="rounded-sm bg-primary px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90"
          >
            Reserve
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "lg:hidden transition-colors",
            scrolled ? "text-foreground" : "text-card"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-3 text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservations"
              onClick={() => setMobileOpen(false)}
              className="mt-4 rounded-sm bg-primary px-5 py-3 text-center text-sm font-medium uppercase tracking-wider text-primary-foreground"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
