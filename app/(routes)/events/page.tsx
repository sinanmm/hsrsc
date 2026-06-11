import { CalendarDays, Clock3, MapPin } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Events",
  description:
    "Browse HSRSC upcoming events and past public-awareness programmes.",
  path: "/events",
})

function EventSection({
  title,
  events,
}: {
  title: string
  events: ReadonlyArray<{
    title: string
    date: string
    location: string
    description: string
  }>
}) {
  return (
    <div>
      <h2 className="font-heading text-3xl font-bold text-slate-900">{title}</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {events.map((event, index) => (
          <Reveal key={event.title} delay={index * 0.05}>
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">{event.location}</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-slate-900">{event.title}</h3>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-accent" />
                  {event.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  {event.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-accent" />
                  Public Session
                </span>
              </div>
              <p className="mt-5 text-base leading-7 text-muted-foreground">{event.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Upcoming and past awareness programmes"
        description="A modern event layout for public sessions, seminars, meetings, and community-facing engagement initiatives."
      />
      <section className="py-20">
        <div className="container-shell space-y-16">
          <EventSection title="Upcoming Events" events={siteConfig.events.upcoming} />
          <EventSection title="Past Events" events={siteConfig.events.past} />
        </div>
      </section>
    </>
  )
}
