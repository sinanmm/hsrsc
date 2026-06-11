import Image from "next/image"
import { MapPinned, Plane, TrainFront } from "lucide-react"

import { PageHeader } from "@/components/layout/PageHeader"
import { Reveal } from "@/components/motion/Reveal"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Route & Stations",
  description:
    "Explore the Kerala High Speed Rail route showcase, station list, and corridor statistics.",
  path: "/route-stations",
})

export default function RouteStationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Route & Stations"
        title="A corridor view of major stations, airport links, and regional connectivity"
        description="This page presents the route showcase, station timeline, and supporting public-facing corridor information."
      />
      <section className="py-20">
        <div className="container-shell space-y-10">
          <div className="grid gap-8 xl:grid-cols-[0.65fr_0.35fr]">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-slate-50">
                  <Image
                    src="/route-map-visual.svg"
                    alt="Kerala route map showcase"
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[2rem] bg-primary p-8 text-white shadow-xl">
                <h2 className="font-heading text-3xl font-bold">Corridor Overview</h2>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/8 p-4">
                    <TrainFront className="h-6 w-6 text-accent" />
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-white/65">Length</p>
                      <p className="font-heading text-2xl font-bold">465 KM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/8 p-4">
                    <MapPinned className="h-6 w-6 text-accent" />
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-white/65">Stations</p>
                      <p className="font-heading text-2xl font-bold">20 Stops</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/8 p-4">
                    <Plane className="h-6 w-6 text-accent" />
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-white/65">Airport Nodes</p>
                      <p className="font-heading text-2xl font-bold">TVM, Nedumbassery, Karipur</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.stations.map((station, index) => (
              <Reveal key={station} delay={index * 0.02}>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
                    Station {index + 1}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-slate-900">{station}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
