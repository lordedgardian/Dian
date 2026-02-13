"use client"

import { useInView } from "@/hooks/use-in-view"
import { ImageCarousel } from "@/components/image-carousel"

const facilities = [
  {
    image: "/images/facility-1.jpg",
    title: "Computer Laboratory",
    description: "State-of-the-art workstations for programming and research",
  },
  {
    image: "/images/facility-2.jpg",
    title: "Lecture Hall",
    description: "Modern presentation and learning environment",
  },
  {
    image: "/images/facility-3.jpg",
    title: "Collaboration Space",
    description: "Open study pods for group projects and brainstorming",
  },
]

export function FacilitySection() {
  const { ref, isInView } = useInView()

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Where We Learn
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Our Facilities
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-secondary" />
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <ImageCarousel items={facilities} />
        </div>
      </div>
    </section>
  )
}
