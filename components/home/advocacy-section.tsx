"use client"

import { useInView } from "@/hooks/use-in-view"
import { BookOpen, Code, Users, Lightbulb } from "lucide-react"
import Link from "next/link"

const advocacyItems = [
  {
    icon: Code,
    title: "Tech Innovation",
    description:
      "We champion cutting-edge technology through hands-on projects, hackathons, and research initiatives that push the boundaries of what students can achieve.",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "Our society fosters a culture of academic rigor, providing peer mentoring, study groups, and access to industry-aligned learning resources.",
  },
  {
    icon: Users,
    title: "Community Building",
    description:
      "We connect students, alumni, and industry professionals to build a thriving network that supports career growth and collaborative opportunities.",
  },
  {
    icon: Lightbulb,
    title: "Digital Literacy",
    description:
      "We advocate for digital literacy across all disciplines, empowering individuals to navigate the digital world with confidence and competence.",
  },
]

export function AdvocacySection() {
  const { ref: sectionRef, isInView } = useInView()
  const { ref: cardsRef, isInView: cardsInView } = useInView()

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div
          ref={sectionRef}
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            What We Stand For
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Our Advocacy
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-secondary" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
            The NUD Computer Science Society is dedicated to fostering innovation, academic
            excellence, and community building among aspiring tech professionals. We empower
            students to become leaders in the ever-evolving world of technology.
          </p>
        </div>

        {/* Advocacy Cards */}
        <div
          ref={cardsRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {advocacyItems.map((item, index) => (
            <div
              key={item.title}
              className={`group rounded-xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 hover:border-primary/30 ${
                cardsInView
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-[#ffffff] group-hover:scale-110">
                <item.icon size={24} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Read More */}
        <div className="mt-12 text-center">
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Read More</span>
            <span className="absolute inset-0 -translate-x-full bg-[#0d4a25] transition-transform duration-500 group-hover:translate-x-0" />
            <svg
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
