"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone Numbers",
    details: ["(046) 416-1050", "(046) 402-0611", "+63 917 854 2310"],
  },
  {
    icon: MapPin,
    label: "Company Address",
    details: [
      "Sampaloc 1 Bridge, SM Dasmarinas, Governor's Dr, Dasmarinas, 4114 Cavite",
    ],
  },
  {
    icon: Mail,
    label: "Email Address",
    details: ["lordedgardian.tavu@gmail.com"],
  },
]

const faqs = [
  {
    question: "How can I become a member of the NUD Computer Science Society?",
    answer:
      "Membership is open to all currently enrolled BSCS students at National University – Dasmarinas. You can sign up during our annual membership drive at the start of each semester, or visit our office at the CS Department to fill out a membership form. A minimal membership fee applies to cover event costs and organizational materials.",
  },
  {
    question: "What are the benefits of joining the society?",
    answer:
      "Members gain access to exclusive workshops, hackathons, industry seminars, mentoring programs, and networking events. You will also receive priority registration for all society events, access to our online resource library, and certificate of membership that strengthens your professional portfolio.",
  },
  {
    question: "Do you offer internship placement assistance?",
    answer:
      "Yes! Our Industry Liaison Office works closely with partner companies to provide internship and job placement opportunities for our members. We conduct career fairs, resume workshops, and mock interview sessions to help students prepare for professional opportunities in the tech industry.",
  },
  {
    question: "How often are events and workshops held?",
    answer:
      "We host events throughout the academic year. Major events such as hackathons and summits are held once per semester, while smaller workshops, study sessions, and guest lectures are organized on a monthly or bi-weekly basis. Check our Events page for the latest schedule.",
  },
  {
    question: "Can non-CS students attend your events?",
    answer:
      "Many of our events are open to all NUD students regardless of their program. Events like Tech for Community outreach, general seminars, and career fairs welcome participants from all departments. Some specialized workshops may have prerequisites or be limited to CS students.",
  },
  {
    question: "How can I volunteer or contribute to the society?",
    answer:
      "We welcome volunteers for our events, outreach programs, and committee work. You can express your interest by contacting us through email or visiting our office. We have committees for events, marketing, technical projects, and community engagement that you can join.",
  },
]

export function ContactContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: mapRef, isInView: mapInView } = useInView()
  const { ref: infoRef, isInView: infoInView } = useInView()
  const { ref: faqRef, isInView: faqInView } = useInView()

  return (
    <>
      {/* Header */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div
            ref={headerRef}
            className={`text-center mb-14 transition-all duration-700 ${
              headerInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Get In Touch
            </p>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
              Contact Us
            </h2>
            <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-secondary" />
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
              Have questions or want to learn more about the NUD Computer Science Society?
              We{"'"}d love to hear from you. Reach out through any of the channels below.
            </p>
          </div>

          {/* Map & Contact Info Grid */}
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Map */}
            <div
              ref={mapRef}
              className={`lg:col-span-3 transition-all duration-700 ${
                mapInView ? "animate-fade-in-left" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="overflow-hidden rounded-xl border border-border shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3864.5752138476146!2d120.95714!3d14.3276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397d5cc2a0f2e6d%3A0x4e1e7c14a5a9d3c0!2sSM%20City%20Dasmarinas!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NUD Computer Science Society Location"
                  className="w-full"
                />
              </div>
            </div>

            {/* Contact Info Cards */}
            <div
              ref={infoRef}
              className={`lg:col-span-2 flex flex-col gap-4 transition-all duration-700 delay-200 ${
                infoInView ? "animate-fade-in-right" : "opacity-0 translate-x-10"
              }`}
            >
              {contactInfo.map((info, index) => (
                <div
                  key={info.label}
                  className={`group rounded-xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 ${
                    infoInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-[#ffffff] group-hover:scale-110">
                    <info.icon size={22} />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-card-foreground">
                    {info.label}
                  </h3>
                  {info.details.map((detail) => (
                    <p key={detail} className="text-sm leading-relaxed text-muted-foreground">
                      {info.icon === Mail ? (
                        <a
                          href={`mailto:${detail}`}
                          className="transition-colors duration-300 hover:text-primary"
                        >
                          {detail}
                        </a>
                      ) : (
                        detail
                      )}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/50 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div
            ref={faqRef}
            className={`text-center mb-14 transition-all duration-700 ${
              faqInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Common Questions
            </p>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-secondary" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:border-primary/30 ${
                  faqInView ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-muted/50"
                  aria-expanded={openFaq === index}
                >
                  <span className="pr-4 text-sm font-semibold text-card-foreground sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-primary transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openFaq === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="border-t border-border px-6 py-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
