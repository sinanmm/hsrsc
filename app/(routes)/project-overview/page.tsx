import { BarChart3, Globe2, Leaf, TimerReset, TrainFront } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Project Overview",
  description:
    "Overview of the High Speed Rail concept, public benefits, travel efficiency, sustainability, and economic development context.",
  path: "/project-overview",
})

const overviewCards = [
  {
    title: "High Speed Rail Concept",
    icon: TrainFront,
    description: "A long-distance, high-capacity rail mobility concept aimed at faster regional movement and stronger transport integration.",
  },
  {
    title: "Public Benefits",
    icon: Globe2,
    description: "Improved accessibility, stronger corridor-level awareness, and clearer understanding of long-term infrastructure outcomes.",
  },
  {
    title: "Travel Efficiency",
    icon: TimerReset,
    description: "Potential reduction in travel time between major urban, regional, and airport-linked destinations.",
  },
  {
    title: "Economic Development",
    icon: BarChart3,
    description: "Better connectivity can support commerce, tourism, labor mobility, and wider regional opportunity.",
  },
  {
    title: "Sustainable Transportation",
    icon: Leaf,
    description: "Rail-centered public transport discussions are essential for lower-emission and future-ready mobility planning.",
  },
]

export default function ProjectOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Overview"
        title="Understanding High Speed Rail through public-interest communication"
        description="An accessible overview of what High Speed Rail means, why it matters, and how it connects with Kerala's long-term transport future."
      />
      <section className="py-20">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="rounded-[2rem] bg-primary p-8 text-white shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">Key Statistics</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {siteConfig.routeStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/8 p-5">
                    <p className="text-sm uppercase tracking-[0.22em] text-white/60">{stat.label}</p>
                    <p className="mt-2 font-heading text-3xl font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {overviewCards.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-5 font-heading text-2xl font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-3 text-base leading-7 text-muted-foreground">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
