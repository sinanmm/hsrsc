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
import { InteractiveHighlights } from "./InteractiveHighlights"
import { InteractiveRouteMap } from "./InteractiveRouteMap"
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
    <section className="relative overflow-hidden bg-[#0a111a]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a111a]/80 via-transparent to-[#0a111a] z-0"></div>
      <div className="absolute inset-0 opacity-40 animate-smooth-zoom z-0">
        <Image
          src="/hero-rail-bg.png"
          alt="High-speed rail over a lush green landscape"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <div className="navy-overlay absolute inset-0 mix-blend-multiply opacity-60 z-0"></div>
      
      <div className="container-shell relative z-10 grid min-h-[calc(100vh-6rem)] items-center gap-16 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-6 mb-10">
            <div className="relative transition-transform duration-500 hover:scale-105">
              <Image
                src="/logo.png"
                alt="HSRSC logo mark"
                width={400}
                height={400}
                className="h-56 w-56 object-contain md:h-72 md:w-72 lg:h-80 lg:w-80"
                priority
              />
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-accent/80 to-transparent"></div>
          </div>
          
          <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {siteConfig.hero.badge}
          </span>
          
          <h1 className="mt-8 max-w-4xl font-heading text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Supporting Awareness, Connectivity & <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Sustainable Development</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/70 md:text-xl">
            {siteConfig.hero.subtitle}
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild className="bg-white text-[#0a111a] hover:bg-white/90 shadow-lg px-8 font-semibold rounded-full">
              <Link href="/about">Learn More</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/20 bg-white/5 text-white hover:bg-white/15 backdrop-blur-sm px-8 rounded-full"
            >
              <Link href="/route-stations">View Route</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="hidden lg:block">
          <div className="relative rounded-[2.5rem] border border-white/10 bg-[#0a111a]/40 p-8 shadow-2xl backdrop-blur-xl">
            <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl pointer-events-none"></div>
            <div className="relative grid gap-5 sm:grid-cols-2">
              {siteConfig.routeStats.map((stat) => (
                <div key={stat.label} className="flex flex-col justify-center rounded-2xl border border-white/5 bg-white/5 p-6 backdrop-blur-md transition-colors hover:bg-white/10">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/50">{stat.label}</p>
                  <p className="mt-2 font-heading text-3xl font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-5 rounded-2xl border border-accent/20 bg-accent/5 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.25em] text-accent">Public Positioning</p>
              <p className="mt-3 text-sm font-light leading-relaxed text-white/80">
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
        <InteractiveHighlights />
      </div>
    </section>
  )
}

export function RouteMapShowcase() {
  return (
    <section className="bg-white py-24">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-3xl text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
            Project Corridor
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-slate-900">
            Interactive Route Exploration
          </h2>
        </Reveal>

        <InteractiveRouteMap />
      </div>
    </section>
  )
}

export { StationsTimeline } from "./StationsTimeline"

export function HomeCta() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="container-shell relative z-10">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0d2d52] px-8 py-16 text-white shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(13,45,82,0.4)] lg:px-16 lg:py-20 border border-slate-800/50">
            {/* Interactive Animated Background Elements */}
            <div className="absolute -top-[50%] -left-[10%] h-[200%] w-[50%] -rotate-12 bg-gradient-to-r from-white/[0.04] to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 mix-blend-overlay pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-[80px] transition-all duration-700 group-hover:bg-accent/30 group-hover:scale-125 pointer-events-none"></div>
            <div className="absolute -top-24 left-10 h-64 w-64 rounded-full bg-blue-400/10 blur-[60px] transition-all duration-700 group-hover:translate-x-10 group-hover:translate-y-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
            
            <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/80 backdrop-blur-md mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></span>
                  Public Participation
                </div>
                <h2 className="mt-2 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
                  Encourage informed civic participation in Kerala&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">transport future</span>
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                  Explore reports, awareness material, route information, and contact channels designed for clear, transparent public communication.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:min-w-[220px]">
                <Button size="lg" asChild className="group/btn relative overflow-hidden bg-accent text-white hover:bg-accent/90 shadow-xl shadow-accent/20 border-0 h-14 px-8 rounded-full transition-all duration-300 hover:shadow-accent/40">
                  <Link href="/reports">
                    <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
                      View Reports
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </span>
                    {/* Button Sheen Effect */}
                    <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full transition-transform duration-700 group-hover/btn:translate-x-full"></div>
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="group/btn h-14 border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white backdrop-blur-md px-8 rounded-full transition-all duration-300 hover:border-white/40"
                >
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 font-semibold">
                    Contact HSRSC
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
