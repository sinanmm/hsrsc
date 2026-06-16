"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { siteConfig } from "@/config/site"
import {
  Users,
  BriefcaseBusiness,
  Leaf,
  TrainFront,
  MapPinned,
  Gauge,
  ArrowRight
} from "lucide-react"

const highlightIcons = [
  Users,
  BriefcaseBusiness,
  Leaf,
  TrainFront,
  MapPinned,
  Gauge,
]

export function InteractiveHighlights() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  return (
    <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
      {/* Left List */}
      <div className="flex flex-col gap-3">
        {siteConfig.projectHighlights.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={item.title}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group flex items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                isActive 
                  ? "border-primary bg-primary shadow-md scale-[1.02]" 
                  : "border-slate-200 bg-white hover:border-primary/30 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"}`}>
                  <span className="font-bold text-sm">{index + 1}</span>
                </div>
                <span className={`font-heading text-lg font-bold transition-colors ${isActive ? "text-white" : "text-slate-900 group-hover:text-primary"}`}>
                  {item.title}
                </span>
              </div>
              <ArrowRight className={`h-5 w-5 transition-all duration-300 ${isActive ? "text-white translate-x-1 opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4"}`} />
            </button>
          )
        })}
      </div>

      {/* Right Display Area */}
      <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] bg-[#0a111a] p-10 text-white shadow-2xl flex flex-col justify-center border border-primary/20">
        <div className="absolute inset-0 bg-[url('/hero-rail-bg.png')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-[#0a111a] opacity-90"></div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl transition-all duration-700"></div>
        
        <AnimatePresence mode="wait">
          {siteConfig.projectHighlights.map((item, index) => {
            if (index !== activeIndex) return null
            const Icon = highlightIcons[index]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10"
              >
                <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 shadow-inner backdrop-blur-md border border-white/20">
                  <Icon className="h-10 w-10 text-accent" />
                </div>
                <h3 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white mb-6">
                  {item.title}
                </h3>
                <p className="text-xl leading-relaxed text-white/80 font-light">
                  {item.description}
                </p>
                <div className="mt-10">
                  <div className="h-1 w-16 bg-accent rounded-full"></div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
