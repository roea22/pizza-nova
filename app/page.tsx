import { Hero } from "@/components/home/hero"
import { FeaturedDishes } from "@/components/home/featured-dishes"
import { AboutPreview } from "@/components/home/about-preview"
import { Ambiance } from "@/components/home/ambiance"
import { Testimonials } from "@/components/home/testimonials"
import { HoursLocation } from "@/components/home/hours-location"

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <AboutPreview />
      <Ambiance />
      <Testimonials />
      <HoursLocation />
    </>
  )
}
