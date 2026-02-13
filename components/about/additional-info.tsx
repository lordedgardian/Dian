"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"
import { Award, GraduationCap, Briefcase } from "lucide-react"

export function AdditionalInfo() {
  const { ref, isInView } = useInView()

  return (
    <section ref={ref} className="bg-muted/50 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left - Content */}
          <div
            className={`w-full lg:w-7/12 transition-all duration-700 ${
              isInView ? "animate-fade-in-left" : "opacity-0 -translate-x-10"
            }`}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Our Society
            </p>
            <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Building the Future of Computing
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
              The NUD Computer Science Society is the official academic organization for BSCS
              students at National University – Dasmarinas. We are committed to providing a
              supportive environment where students can develop their technical skills, engage in
              research, and build meaningful connections within the tech industry.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: GraduationCap,
                  label: "500+",
                  desc: "Active Members",
                },
                {
                  icon: Award,
                  label: "50+",
                  desc: "Events Hosted",
                },
                {
                  icon: Briefcase,
                  label: "20+",
                  desc: "Industry Partners",
                },
              ].map((stat) => (
                <div
                  key={stat.desc}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:shadow-md hover:border-primary/30"
                >
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-foreground">{stat.label}</p>
                    <p className="text-xs text-muted-foreground">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div
            className={`w-full lg:w-5/12 transition-all duration-700 delay-200 ${
              isInView ? "animate-fade-in-right" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-primary/10">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about-section.jpg"
                  alt="NUD CS Society students collaborating"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
