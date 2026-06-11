import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeInfo,
  BriefcaseBusiness,
  Gauge,
  Leaf,
  MapPinned,
  Plane,
  TrainFront,
  Users,
} from "lucide-react"

import { Reveal } from "@/components/motion/Reveal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { siteConfig } from "@/config/site"

const highlightIcons = [
  Users,
  BriefcaseBusiness,
  Leaf,
  TrainFront,
  MapPinned,
  Gauge,
]

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-primary/10 bg-[#091a2f]">
      <div className="navy-overlay absolute inset-0"></div>
      <div className="absolute inset-0 opacity-35">
        <Image
          src="/hero-rail-visual.svg"
          alt="Stylized high speed rail visual"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <div className="container-shell relative z-10 grid min-h-[78vh] items-center gap-12 py-18 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <Reveal className="max-w-3xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/85">
            {siteConfig.hero.badge}
          </span>
          <div className="mt-8 flex items-center gap-4">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-3 shadow-lg">
              <Image
                src="/hsrsc-logo-mark.svg"
                alt="HSRSC logo"
                width={88}
                height={88}
                className="h-18 w-18"
                priority
              />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-white/40 to-transparent"></div>
          </div>
          <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Supporting Awareness, Connectivity, and Sustainable Development
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            {siteConfig.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild className="bg-accent text-white hover:bg-accent/90">
              <Link href="/about">Learn More</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/20 bg-white/10 text-white hover:bg-white/15"
            >
              <Link href="/route-stations">View Route</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel-sheen rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.routeStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#0b213d]/70 p-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/60">{stat.label}</p>
                  <p className="mt-3 font-heading text-3xl font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-accent/30 bg-[#132d50] p-5 text-white/85">
              <p className="text-sm uppercase tracking-[0.22em] text-accent">Public Positioning</p>
              <p className="mt-3 text-base leading-7">
                HSRSC supports informed dialogue, fact-based awareness, and public communication around High Speed Rail. This is not an authority portal, but a citizen-facing institutional platform.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function ProjectHighlights() {
  return (
    <section className="py-20">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
            Project Highlights
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-slate-900">
            Public-oriented communication around a transformative mobility vision
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Designed to feel national, institutional, and trustworthy while keeping complex infrastructure topics understandable for the public.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {siteConfig.projectHighlights.map((item, index) => {
            const Icon = highlightIcons[index]

            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <Card className="group h-full overflow-hidden rounded-[1.75rem] border-white/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="p-7">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-2xl font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function RouteMapShowcase() {
  return (
    <section className="bg-white py-20">
      <div className="container-shell">
        <div className="grid gap-8 xl:grid-cols-[0.38fr_0.62fr]">
          <Reveal className="rounded-[2rem] bg-primary p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">
              Kerala High Speed Rail Route
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold">
              Visual overview of the proposed corridor and stations
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/78">
              A premium route section that can directly host the official corridor graphic once the final asset is added to `public/rail map new.png`.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {siteConfig.routeStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/8 p-4">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/65">{stat.label}</p>
                  <p className="mt-2 font-heading text-2xl font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-lg">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                <Image
                  src="/route-map-visual.svg"
                  alt="Kerala High Speed Rail route visual overview"
                  fill
                  className="object-contain p-4"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function StationsTimeline() {
  return (
    <section className="py-20">
      <div className="container-shell">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
            20 Stations
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-slate-900">
            A route-led station display with strong public readability
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            The corridor moves from southern Kerala through central growth zones and onward to northern destinations, integrating city access and airport connectivity.
          </p>
        </Reveal>

        <div className="mt-12 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.stations.map((station, index) => (
              <Reveal key={station} delay={index * 0.02}>
                <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="absolute left-5 top-0 h-5 w-px -translate-y-5 bg-accent"></div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
                        Station
                      </p>
                      <h3 className="mt-1 font-heading text-xl font-bold text-slate-900">{station}</h3>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeCta() {
  return (
    <section className="bg-white py-20">
      <div className="container-shell">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-primary px-8 py-10 text-white shadow-xl lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/65">
                  Public Participation
                </p>
                <h2 className="mt-4 max-w-3xl font-heading text-4xl font-bold">
                  Encourage informed civic participation in Kerala&apos;s transport future
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
                  Explore reports, awareness material, route information, and contact channels designed for clear, transparent public communication.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Button size="lg" asChild className="bg-accent text-white hover:bg-accent/90">
                  <Link href="/reports">View Reports</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-white/20 bg-white/10 text-white hover:bg-white/15"
                >
                  <Link href="/contact" className="inline-flex items-center gap-2">
                    Contact HSRSC
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function OverviewRibbon() {
  const items = [
    { label: "Awareness-led", icon: BadgeInfo },
    { label: "Institutional Tone", icon: BriefcaseBusiness },
    { label: "Airport-linked", icon: Plane },
    { label: "People-first", icon: Users },
  ]

  return (
    <section className="border-y border-primary/10 bg-[#0d2d52] py-5">
      <div className="container-shell flex flex-wrap items-center justify-center gap-5 md:gap-10">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
            <item.icon className="h-4 w-4 text-accent" />
            {item.label}
          </div>
        ))}
      </div>
    </section>
  )
}
