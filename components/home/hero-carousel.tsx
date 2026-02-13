"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/images/carousel-1.jpg",
    alt: "NUD Computer Science campus",
  },
  {
    image: "/images/carousel-2.jpg",
    alt: "Students in the technology lab",
  },
  {
    image: "/images/carousel-3.jpg",
    alt: "Graduation ceremony",
  },
]

export function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return
      setIsTransitioning(true)
      setCurrent(index)
      setTimeout(() => setIsTransitioning(false), 700)
    },
    [isTransitioning]
  )

  const next = useCallback(() => {
    goTo((current + 1) % slides.length)
  }, [current, goTo])

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length)
  }, [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d4a25]/60 via-[#0d4a25]/40 to-[#0d4a25]/80" />
        </div>
      ))}

      {/* Glassmorphic Center Card */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="glass rounded-2xl px-8 py-10 text-center sm:px-14 sm:py-14 max-w-2xl animate-scale-in">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#F5D020]">
            National University - Dasmarinas
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-[#ffffff] sm:text-5xl lg:text-6xl text-balance">
            NUD Computer Science Society
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-[#e0e0e0] sm:text-base max-w-lg mx-auto">
            Empowering future tech leaders through innovation, education, and community.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F5D020] px-8 py-3 text-sm font-semibold text-[#0d4a25] transition-all duration-300 hover:bg-[#e6c31c] hover:shadow-lg hover:shadow-[#F5D020]/20 hover:scale-105 active:scale-95"
          >
            Discover Us
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-[#0d4a25]/50 p-2 text-[#F5D020] backdrop-blur-sm transition-all duration-300 hover:bg-[#0d4a25]/80 hover:scale-110 sm:left-6 sm:p-3"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-[#0d4a25]/50 p-2 text-[#F5D020] backdrop-blur-sm transition-all duration-300 hover:bg-[#0d4a25]/80 hover:scale-110 sm:right-6 sm:p-3"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              index === current
                ? "w-8 bg-[#F5D020]"
                : "w-2.5 bg-[#ffffff]/40 hover:bg-[#ffffff]/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
