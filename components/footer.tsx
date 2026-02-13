import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#d4d4d4]">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#F5D020]">
                <Image
                  src="/images/NUlogo.png"
                  alt="NUD CS Society Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#F5D020]">NUD CS Society</p>
                <p className="text-[10px] uppercase tracking-widest text-[#888]">
                  National University - Dasmarinas
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#999]">
              Empowering future tech leaders through innovation, education, and community collaboration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#F5D020]">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Events", href: "/events" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#999] transition-colors duration-300 hover:text-[#F5D020]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#F5D020]">
              Contact Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#F5D020]" />
                <p className="text-sm text-[#999]">
                  Sampaloc 1 Bridge, SM Dasmarinas, Governor{"'"}s Dr, Dasmarinas, 4114 Cavite
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-[#F5D020]" />
                <a
                  href="mailto:lordedgardian.tavu@gmail.com"
                  className="text-sm text-[#999] transition-colors duration-300 hover:text-[#F5D020]"
                >
                  lordedgardian.tavu@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-[#F5D020]" />
                <p className="text-sm text-[#999]">(046) 416-1050</p>
              </div>
            </div>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#F5D020]">
              Stay Connected
            </h3>
            <p className="text-sm leading-relaxed text-[#999]">
              Follow us on social media and stay updated with the latest news and events.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Twitter", "LinkedIn"].map((social) => (
                <span
                  key={social}
                  className="rounded-md border border-[#333] px-3 py-1.5 text-xs text-[#999] transition-all duration-300 hover:border-[#F5D020] hover:text-[#F5D020] cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-[#222] pt-6 text-center">
          <p className="text-xs text-[#666]">
            &copy; {new Date().getFullYear()} NUD Computer Science Society. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
