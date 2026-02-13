"use client"

import { useState, useCallback, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselItem {
  image: string
  title: string
  description?: string
}

interface ImageCarouselProps {
  items: CarouselItem[]
  autoPlay?: boolean
}

export function ImageCarousel({ items, autoPlay = true }: ImageCarouselProps) {
  const [current, setCurrent] = useState(0)
  const itemsPerView = 3

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % items.length)
  }, [items.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length)
  }, [items.length])

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next, autoPlay])

  const getVisibleItems = () => {
    const visible = []
    for (let i = 0; i < Math.min(itemsPerView, items.length); i++) {
      visible.push(items[(current + i) % items.length])
    }
    return visible
  }

  return (
    <div className="relative">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {getVisibleItems().map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d4a25]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <div className="p-5">
              <h4 className="text-base font-semibold text-card-foreground">{item.title}</h4>
              {item.description && (
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={prev}
          className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110"
          aria-label="Previous items"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-400 ${
                index === current ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
              }`}
              aria-label={`Go to item ${index + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110"
          aria-label="Next items"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
