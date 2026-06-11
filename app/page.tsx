import type { Metadata } from "next"

import {
  Hero,
  HomeCta,
  OverviewRibbon,
  ProjectHighlights,
  RouteMapShowcase,
  StationsTimeline,
} from "@/components/home/HomeSections"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
}

export default function Home() {
  return (
    <>
      <Hero />
      <OverviewRibbon />
      <ProjectHighlights />
      <RouteMapShowcase />
      <StationsTimeline />
      <HomeCta />
    </>
  )
}
