"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion"
import { TrainFront } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Reveal } from "@/components/motion/Reveal"

export function StationsTimeline() {
  const targetRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  })

  const [activeIndex, setActiveIndex] = useState(0)

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // There are 23 stations. Progress 0 = index 0, Progress 1 = index 22.
    const index = Math.min(
      siteConfig.stations.length - 1,
      Math.max(0, Math.round(latest * (siteConfig.stations.length - 1)))
    )
    setActiveIndex(index)
  })

  // The container translates from 0% to -100% of its own width.
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"])
  
  // The active track width grows from 0% to 100% of the container's width.
  const trackWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-[#0a111a]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Dark gradient / Map background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_#0a111a_100%)] opacity-20"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('/hero-rail-bg.png')] bg-cover bg-center mix-blend-overlay"></div>
        
        {/* Header content */}
        <div className="absolute top-16 left-0 w-full z-20 px-4 sm:px-6 lg:px-8 pointer-events-none">
          <div className="mx-auto w-full max-w-7xl">
            <Reveal className="max-w-3xl pointer-events-auto">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                {siteConfig.stations.length} Stations
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold text-white sm:text-5xl">
                A route-led station display
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70 max-w-2xl hidden md:block">
                The corridor moves from southern Kerala through central growth zones and onward to northern destinations, integrating city access and airport connectivity.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Timeline Horizontal Container */}
        <div className="relative flex-1 flex items-center mt-20">
          
          {/* Static Train in the center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40">
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary border-4 border-accent shadow-[0_0_30px_rgba(176,139,62,0.8)] text-white"
            >
              <TrainFront className="h-8 w-8" />
            </motion.div>
          </div>

          {/* The moving track */}
          <motion.div 
            style={{ x: xTransform }}
            className="absolute left-[50vw] flex items-center h-full"
          >
            {/* The base Track line */}
            <div className="absolute left-0 right-0 h-2 bg-white/10 -translate-y-1/2 top-1/2 rounded-full shadow-inner" />
            
            {/* The active Track line */}
            <motion.div 
              style={{ width: trackWidth }}
              className="absolute left-0 h-2 bg-accent -translate-y-1/2 top-1/2 rounded-full shadow-[0_0_15px_rgba(176,139,62,0.8)] origin-left z-10"
            />

            {/* The stations */}
            <div className="flex items-center h-full">
              {siteConfig.stations.map((station, index) => {
                const isActive = index === activeIndex
                const isPast = index <= activeIndex
                const isEven = index % 2 === 0
                const isLast = index === siteConfig.stations.length - 1

                return (
                  <div 
                    key={station} 
                    className={`relative h-full flex flex-col justify-center ${isLast ? 'w-0' : 'w-[280px] md:w-[380px] lg:w-[480px]'}`}
                  >
                    {/* Station marker */}
                    <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                      <div className={`flex items-center justify-center rounded-full transition-all duration-500 ${
                        isActive 
                          ? "h-10 w-10 border-4 border-accent bg-white scale-125 shadow-[0_0_30px_rgba(176,139,62,1)]" 
                          : isPast 
                            ? "h-6 w-6 border-4 border-accent bg-accent shadow-[0_0_10px_rgba(176,139,62,0.5)]" 
                            : "h-5 w-5 border-2 border-white/20 bg-[#0a111a]"
                      }`}>
                        {isActive && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                        )}
                      </div>
                    </div>

                    {/* Card Content. Positioned alternating top/bottom */}
                    <div className={`absolute left-0 w-[240px] md:w-[300px] -translate-x-1/2 ${
                      isEven ? "bottom-[calc(50%+3rem)]" : "top-[calc(50%+3rem)]"
                    }`}>
                      <div className={`rounded-2xl border p-5 md:p-6 transition-all duration-500 backdrop-blur-md ${
                          isActive 
                            ? "border-accent/50 bg-white/10 shadow-lg shadow-accent/20 scale-105" 
                            : "border-white/5 bg-white/5 opacity-60"
                        }`}>
                        <div className={`mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                           isActive ? "bg-accent text-primary" : "bg-[#0a111a] border border-white/10 text-white/50"
                         }`}>
                          {index + 1}
                        </div>
                        <p className={`text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${
                          isActive ? "text-accent" : "text-white/40"
                        }`}>
                          Station {index + 1}
                        </p>
                        <h3 className={`mt-2 font-heading text-lg md:text-xl font-bold transition-colors duration-500 ${
                          isActive ? "text-white" : "text-white/60"
                        }`}>
                          {station}
                        </h3>
                        {isActive && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-3 text-sm text-white/70 overflow-hidden hidden md:block"
                          >
                            Approaching station. Prepare for arrival.
                          </motion.div>
                        )}
                      </div>
                    </div>

                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
