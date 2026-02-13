"use client"

import { useState } from "react"
import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"
import { X, Calendar, MapPin, Clock, Users } from "lucide-react"

interface EventData {
  id: number
  image: string
  title: string
  course: string
  date: string
  time: string
  location: string
  attendees: string
  shortDescription: string
  fullDescription: string
}

const events: EventData[] = [
  {
    id: 1,
    image: "/images/event-1.jpg",
    title: "NUD Hackathon 2026",
    course: "BSCS / BSIT",
    date: "March 15-16, 2026",
    time: "8:00 AM - 6:00 PM",
    location: "NUD Main Building, Computer Lab 3",
    attendees: "200+ Participants",
    shortDescription:
      "A 48-hour coding competition where teams build innovative solutions to real-world problems.",
    fullDescription:
      "The NUD Hackathon 2026 is the flagship competitive programming event of the Computer Science Society. Teams of 3-5 students will tackle industry-sponsored challenges spanning artificial intelligence, web development, and mobile applications. Cash prizes, certificates, and internship opportunities await the top performers. Mentors from leading tech companies will be available throughout the event to guide participants.",
  },
  {
    id: 2,
    image: "/images/event-2.jpg",
    title: "AI & Machine Learning Summit",
    course: "BSCS",
    date: "April 5, 2026",
    time: "9:00 AM - 4:00 PM",
    location: "NUD Auditorium",
    attendees: "300+ Attendees",
    shortDescription:
      "An industry-led seminar featuring keynote speakers from top AI research laboratories.",
    fullDescription:
      "The AI & Machine Learning Summit brings together leading researchers, industry practitioners, and students for a day of knowledge sharing and networking. Keynote speakers from Google AI, Microsoft Research, and local startups will present cutting-edge developments in natural language processing, computer vision, and reinforcement learning. Interactive workshops and panel discussions will give students hands-on experience with the latest AI tools and frameworks.",
  },
  {
    id: 3,
    image: "/images/event-3.jpg",
    title: "Web Development Bootcamp",
    course: "BSCS / BSIT",
    date: "April 20-22, 2026",
    time: "1:00 PM - 5:00 PM",
    location: "NUD Computer Lab 1",
    attendees: "50 Slots",
    shortDescription:
      "A 3-day intensive bootcamp covering modern web technologies from React to Next.js.",
    fullDescription:
      "This hands-on bootcamp is designed for students who want to level up their web development skills. Over three days, participants will learn React fundamentals, Next.js server-side rendering, API development with Node.js, and database integration with PostgreSQL. Each participant will build and deploy a fully functional portfolio website by the end of the bootcamp. Prior knowledge of HTML, CSS, and basic JavaScript is required.",
  },
  {
    id: 4,
    image: "/images/event-4.jpg",
    title: "Tech for Community Outreach",
    course: "All Programs",
    date: "May 10, 2026",
    time: "7:00 AM - 3:00 PM",
    location: "Dasmarinas Community Center",
    attendees: "100+ Volunteers",
    shortDescription:
      "A community service event teaching basic digital literacy and coding to local youth.",
    fullDescription:
      "Tech for Community is the society's flagship outreach program where CS students volunteer to teach basic computer skills, internet safety, and introductory programming to children and senior citizens in the Dasmarinas community. The program includes interactive workshops using Scratch for kids and digital tools training for adults. This event reflects our commitment to making technology accessible and bridging the digital divide in our community.",
  },
  {
    id: 5,
    image: "/images/event-5.jpg",
    title: "Research Symposium 2026",
    course: "BSCS",
    date: "June 8, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "NUD Conference Hall",
    attendees: "150+ Presenters",
    shortDescription:
      "Annual research symposium showcasing undergraduate thesis projects and academic papers.",
    fullDescription:
      "The annual Research Symposium is a platform for BSCS students to present their thesis projects, research papers, and capstone innovations. Categories include AI & Machine Learning, Cybersecurity, Software Engineering, and Data Science. Distinguished faculty members and industry experts serve as judges and provide valuable feedback. Outstanding research papers will be recommended for publication in recognized journals. The event fosters a culture of inquiry and academic excellence.",
  },
  {
    id: 6,
    image: "/images/event-6.jpg",
    title: "Game Development Showcase",
    course: "BSCS / BSIT",
    date: "July 20, 2026",
    time: "10:00 AM - 6:00 PM",
    location: "NUD Student Activity Center",
    attendees: "250+ Visitors",
    shortDescription:
      "A showcase of student-created video games with live demonstrations and play sessions.",
    fullDescription:
      "The Game Development Showcase celebrates student creativity in game design and development. Teams present original games built using Unity, Unreal Engine, and Godot across multiple categories including 2D platformers, 3D adventures, puzzle games, and educational games. Visitors can play all showcased games and vote for the People's Choice Award. Industry professionals from local game studios attend to scout talent and offer feedback. Workshops on game design principles and career opportunities in the gaming industry are also featured.",
  },
]

export function EventsContent() {
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: cardsRef, isInView: cardsInView } = useInView()

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 transition-all duration-700 ${
            headerInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            What{"'"}s Happening
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Upcoming Events
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-secondary" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
            Stay connected with the latest activities, workshops, seminars, and competitions
            organized by the NUD Computer Science Society.
          </p>
        </div>

        {/* Event Cards Grid */}
        <div
          ref={cardsRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {events.map((event, index) => (
            <button
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className={`group text-left overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                cardsInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d4a25]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute top-3 right-3 rounded-md bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {event.course}
                </div>
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-bold text-card-foreground transition-colors duration-300 group-hover:text-primary">
                  {event.title}
                </h3>
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar size={14} className="text-primary" />
                  <span>{event.date}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {event.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary transition-all duration-300 group-hover:gap-2">
                  Learn More
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in-up"
          style={{ animationDuration: "0.3s" }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#000000]/60 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-[#0d4a25]/80 p-2 text-[#F5D020] transition-all duration-300 hover:bg-[#0d4a25] hover:scale-110"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="relative h-56 sm:h-64">
              <Image
                src={selectedEvent.image}
                alt={selectedEvent.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d4a25]/80 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="mb-2 inline-block rounded-md bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {selectedEvent.course}
                </span>
                <h3 className="text-2xl font-bold text-[#ffffff]">{selectedEvent.title}</h3>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8">
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Calendar, label: selectedEvent.date },
                  { icon: Clock, label: selectedEvent.time },
                  { icon: MapPin, label: selectedEvent.location },
                  { icon: Users, label: selectedEvent.attendees },
                ].map((detail) => (
                  <div key={detail.label} className="flex items-center gap-3 rounded-lg bg-muted p-3">
                    <div className="rounded-md bg-primary/10 p-1.5 text-primary">
                      <detail.icon size={16} />
                    </div>
                    <span className="text-sm text-foreground">{detail.label}</span>
                  </div>
                ))}
              </div>

              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                Event Details
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selectedEvent.fullDescription}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] active:scale-95"
                >
                  Register Now
                </button>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
