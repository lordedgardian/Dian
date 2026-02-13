"use client"

import { useInView } from "@/hooks/use-in-view"
import { ImageCarousel } from "@/components/image-carousel"

const teamMembers = [
  {
    image: "/images/team-1.jpg",
    title: "Prof. Mark Reyes",
    description: "Faculty Adviser & Senior Lecturer",
  },
  {
    image: "/images/team-2.jpg",
    title: "Prof. Ana Santos",
    description: "Research Coordinator",
  },
  {
    image: "/images/team-3.jpg",
    title: "Prof. Carlos Mendoza",
    description: "Industry Liaison Officer",
  },
  {
    image: "/images/team-4.jpg",
    title: "Prof. Maria Cruz",
    description: "Student Affairs Head",
  },
]

export function TeamSection() {
  const { ref, isInView } = useInView()

  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            The People Behind
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Our Team
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-secondary" />
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <ImageCarousel items={teamMembers} />
        </div>
      </div>
    </section>
  )
}
