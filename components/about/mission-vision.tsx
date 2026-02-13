"use client"

import { useInView } from "@/hooks/use-in-view"
import { Target, Eye, Sparkles } from "lucide-react"

const cards = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To cultivate a dynamic community of computer science professionals by providing innovative academic programs, research opportunities, and industry partnerships that empower students to excel in the ever-evolving technological landscape and contribute meaningfully to society.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the leading computer science society in the region, recognized for producing globally competitive graduates who drive technological innovation, uphold ethical standards, and lead transformative change across industries and communities worldwide.",
  },
  {
    icon: Sparkles,
    title: "Our Philosophy",
    description:
      "We believe that technology is a powerful tool for positive change. Through collaborative learning, hands-on experience, and a commitment to continuous improvement, we strive to develop well-rounded individuals who combine technical expertise with creativity, integrity, and social responsibility.",
  },
]

export function MissionVisionPhilosophy() {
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
            Our Foundation
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Mission, Vision & Philosophy
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-secondary" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className={`group rounded-xl border border-border bg-card p-8 text-center transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/30 ${
                isInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-[#ffffff] group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/25">
                <card.icon size={28} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-card-foreground">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
