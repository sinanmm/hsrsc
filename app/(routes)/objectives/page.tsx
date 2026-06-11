import { BookOpenCheck, Megaphone, Network, Presentation, Users } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Objectives",
  description:
    "Professional overview of HSRSC objectives including awareness creation, public engagement, information dissemination, and infrastructure literacy.",
  path: "/objectives",
})

const cards = [
  { title: "Awareness Creation", icon: Megaphone },
  { title: "Public Engagement", icon: Users },
  { title: "Information Dissemination", icon: Presentation },
  { title: "Community Outreach", icon: Network },
  { title: "Infrastructure Literacy", icon: BookOpenCheck },
]

export default function ObjectivesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Objectives"
        title="A clear mandate focused on awareness, engagement, and public understanding"
        description="HSRSC's objectives are designed to make infrastructure conversations more transparent, fact-based, and citizen-friendly."
      />
      <section className="py-20">
        <div className="container-shell grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.05}>
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
                  <card.icon className="h-6 w-6" />
                </div>
                <h2 className="mt-6 font-heading text-2xl font-bold text-slate-900">{card.title}</h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  Structured public communication to improve clarity, build trust, and support informed participation.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
