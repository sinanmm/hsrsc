import { CalendarClock, Handshake, Presentation, Radio, Users } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Activities",
  description:
    "Explore HSRSC activities including awareness campaigns, seminars, public meetings, educational outreach, and community engagement programmes.",
  path: "/activities",
})

const icons = [Radio, Presentation, Users, CalendarClock, Handshake]

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Activities"
        title="Awareness programmes built around dialogue, education, and public engagement"
        description="Our activities are structured to help communities access facts, ask questions, and participate in informed transport discussions."
      />
      <section className="py-20">
        <div className="container-shell">
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-slate-300 lg:block"></div>
            <div className="space-y-6">
              {siteConfig.activities.map((activity, index) => {
                const Icon = icons[index]

                return (
                  <Reveal key={activity.title} delay={index * 0.06}>
                    <div className="grid gap-5 lg:grid-cols-[80px_1fr]">
                      <div className="hidden lg:flex justify-center">
                        <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <h2 className="font-heading text-2xl font-bold text-slate-900">{activity.title}</h2>
                          <span className="rounded-full bg-muted px-4 py-2 text-sm font-semibold text-secondary">
                            {activity.phase}
                          </span>
                        </div>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">{activity.summary}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
