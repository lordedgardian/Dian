"use client"

import { useInView } from "@/hooks/use-in-view"
import { ImageCarousel } from "@/components/image-carousel"

const projects = [
  {
    image: "/images/project-1.jpg",
    title: "AI & Robotics Expo",
    description: "Student-led robotics and artificial intelligence showcase",
  },
  {
    image: "/images/project-2.jpg",
    title: "Mobile App Development",
    description: "Cross-platform app prototyping and development",
  },
  {
    image: "/images/project-3.jpg",
    title: "Cybersecurity Research",
    description: "Network security analysis and vulnerability research",
  },
]

export function ProjectsSection() {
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
            What We Build
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Our Projects
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-secondary" />
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <ImageCarousel items={projects} />
        </div>
      </div>
    </section>
  )
}
