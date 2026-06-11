import { FileQuestion, Layers3, ShieldCheck } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Awareness",
  description:
    "Awareness resources, FAQ content, and myth-vs-fact explanations for informed public understanding of High Speed Rail.",
  path: "/awareness",
})

export default function AwarenessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Awareness"
        title="Resources, frequently asked questions, and myth-versus-fact guidance"
        description="A dedicated awareness hub designed to reduce misinformation and support informed public understanding."
      />
      <section className="py-20">
        <div className="container-shell space-y-12">
          <Reveal className="rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
                <Layers3 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">Resources</p>
                <h2 className="font-heading text-3xl font-bold text-slate-900">Public awareness resource section</h2>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {["Project explainer notes", "Citizen awareness briefs", "Frequently shared talking points"].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-base font-semibold text-slate-900">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
                <FileQuestion className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">FAQ</p>
                <h2 className="font-heading text-3xl font-bold text-slate-900">Modern accordion UI</h2>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {siteConfig.awarenessFaqs.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <summary className="cursor-pointer list-none font-heading text-xl font-bold text-slate-900">
                    {faq.question}
                  </summary>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] bg-primary p-8 text-white shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">Myth vs Fact</p>
                <h2 className="font-heading text-3xl font-bold">Clarifications for responsible public understanding</h2>
              </div>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {siteConfig.mythsAndFacts.map((item) => (
                <div key={item.myth} className="rounded-2xl border border-white/10 bg-white/8 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Myth</p>
                  <p className="mt-2 text-base leading-7 text-white">{item.myth}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-accent">Fact</p>
                  <p className="mt-2 text-base leading-7 text-white/78">{item.fact}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
