"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Contact Us", href: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#0d4a25]/95 backdrop-blur-md shadow-lg"
          : "bg-[#0d4a25]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 lg:h-12 lg:w-12 overflow-hidden rounded-full border-2 border-[#F5D020] transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/images/NUlogo.png"
                alt="NUD Computer Science Society Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold tracking-wide text-[#F5D020] lg:text-base">
                NUD CS Society
              </p>
              <p className="text-[10px] tracking-widest text-[#c4c4c4] uppercase lg:text-xs">
                National University - Dasmarinas
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-md
                    ${
                      isActive
                        ? "text-[#F5D020]"
                        : "text-[#e0e0e0] hover:text-[#F5D020]"
                    }
                  `}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-1/2 h-0.5 bg-[#F5D020] transition-all duration-300 -translate-x-1/2 rounded-full ${
                      isActive ? "w-3/4" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </Link>
              )
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="flex items-center justify-center rounded-md p-2 text-[#F5D020] transition-colors duration-300 hover:bg-[#F5D020]/10 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          isMobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-[#F5D020]/20 bg-[#0d4a25]/95 px-4 py-3 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`block rounded-md px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#F5D020]/10 text-[#F5D020]"
                    : "text-[#e0e0e0] hover:bg-[#F5D020]/10 hover:text-[#F5D020]"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
