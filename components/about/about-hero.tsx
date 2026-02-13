"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"

export function AboutHero() {
  const { ref, isInView } = useInView()

  return (
    <section ref={ref} className="py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left - Image */}
          <div
            className={`w-full lg:w-5/12 transition-all duration-700 ${
              isInView ? "animate-fade-in-left" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-primary/10">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/Gemini_Gen.png"
                  alt="Lord Edgardian J. Tavu - BSCS Program Chair"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d4a25]/90 to-transparent p-6">
                <p className="text-lg font-bold text-[#F5D020]">Lord Edgardian J. Tavu</p>
                <p className="text-sm text-[#e0e0e0]">BSCS Program Chair</p>
              </div>
            </div>
          </div>

          {/* Right - Description */}
          <div
            className={`w-full lg:w-7/12 transition-all duration-700 delay-200 ${
              isInView ? "animate-fade-in-right" : "opacity-0 translate-x-10"
            }`}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              About Our Leader
            </p>
            <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Lord Edgardian J. Tavu
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Lord Edgardian J. Tavu is an educator, researcher, and technology leader specializing
                in machine learning, artificial intelligence, and computer science education. He is
                currently the BSCS Program Chair at National University – Dasmarinas, where he leads
                curriculum development, faculty mentorship, academic quality assurance, and
                industry-aligned program innovations.
              </p>
              <p>
                He is pursuing his Doctor of Philosophy in Computer Science (PhDCS) at National
                University – Manila, with advanced coursework in Advanced Machine Learning, Data
                Mining, Computer Simulations, and Conversational AI Models. His academic path is
                strengthened by a Master{"'"}s degree in Computer Science, a Bachelor{"'"}s degree in
                Computer Science, and a Certificate in Teaching, reflecting his dual expertise in both
                technology and pedagogy.
              </p>
              <p>
                Lord holds multiple industry-recognized certifications, including Information
                Technology Specialist in Artificial Intelligence, Certified Research Specialist
                (CRS), and App Development with Swift – Associate. His skill set spans AI
                algorithms and model deployment, research design and analytics, software development,
                and emerging educational technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
