import { CheckCircle2, Eye, Flag, Users } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "About HSRSC",
  description:
    "Learn who HSRSC is, what it stands for, and why informed public participation matters in infrastructure awareness.",
  path: "/about",
})

const pillars = [
  {
    title: "Who We Are",
    icon: Users,
    description:
      "HSRSC is a public-oriented, non-profit support committee focused on awareness, dialogue, and transparent communication around High Speed Rail in Kerala.",
  },
  {
    title: "Mission",
    icon: Flag,
    description:
      "To improve public understanding, reduce misinformation, and encourage informed participation in sustainable transport discussions.",
  },
  {
    title: "Vision",
    icon: Eye,
    description:
      "A well-informed public sphere where infrastructure conversations are shaped by facts, openness, and long-term regional thinking.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About HSRSC"
        title="An institutional public-awareness platform for responsible infrastructure dialogue"
        description="HSRSC exists to support informed understanding of High Speed Rail, public communication, and meaningful civic participation."
      />
      <section className="py-20">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
                    <pillar.icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 font-heading text-3xl font-bold text-slate-900">{pillar.title}</h2>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 rounded-[2rem] bg-white p-8 shadow-sm lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
              Why Public Awareness Matters
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold text-slate-900">
              Informed participation strengthens public trust and project literacy
            </h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {[
                "Citizens deserve clear explanations of major transport proposals and their broader social context.",
                "Open communication helps reduce rumor-driven narratives and improves public confidence.",
                "Infrastructure literacy supports better civic discussion on mobility, sustainability, and regional growth.",
                "Well-structured awareness work allows communities to engage thoughtfully, not reactively.",
              ].map((item) => (
                <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <p className="text-base leading-7 text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
