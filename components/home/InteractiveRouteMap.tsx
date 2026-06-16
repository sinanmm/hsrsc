"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { siteConfig } from "@/config/site"
import { Map, Train, Navigation, Plane } from "lucide-react"

const features = [
  {
    id: "overview",
    title: "Corridor Overview",
    description: "A continuous 465 KM high-capacity link stretching across the state, designed to drastically reduce travel times and congestion.",
    icon: Map
  },
  {
    id: "nodes",
    title: "Strategic Transit Nodes",
    description: "20 planned stations connecting major urban centers, commercial hubs, and three international airports for seamless multimodal transit.",
    icon: Train
  },
  {
    id: "impact",
    title: "Regional Connectivity",
    description: "Fostering balanced economic growth by linking northern, central, and southern districts into a single, cohesive economic zone.",
    icon: Navigation
  }
]

export function InteractiveRouteMap() {
  const [activeFeature, setActiveFeature] = React.useState(0)

  return (
    <div className="mt-12 rounded-[2.5rem] bg-white border border-slate-200/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="grid lg:grid-cols-[420px_1fr]">
        
        {/* Left Content Area */}
        <div className="p-10 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/30">
          <div>
            <h3 className="font-heading text-3xl font-bold text-slate-900 mb-10">Route Exploration</h3>
            
            <div className="flex flex-col gap-3">
              {features.map((feature, index) => {
                const isActive = index === activeFeature
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(index)}
                    className={`text-left group relative p-5 rounded-2xl transition-all duration-500 ${
                      isActive ? 'bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-200/80 scale-[1.02]' : 'hover:bg-slate-100/80 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                        isActive ? 'bg-primary text-white shadow-md' : 'bg-slate-200/60 text-slate-500 group-hover:bg-white group-hover:text-primary group-hover:shadow-sm'
                      }`}>
                        <feature.icon className="h-5 w-5" />
                      </div>
                      <h4 className={`font-bold text-lg transition-colors duration-500 ${
                        isActive ? 'text-primary' : 'text-slate-700 group-hover:text-slate-900'
                      }`}>
                        {feature.title}
                      </h4>
                    </div>
                    
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm leading-relaxed text-slate-500 pt-3 pl-16">
                            {feature.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>
          </div>
          
          <div className="mt-14 pt-8 border-t border-slate-200/60">
            <div className="grid grid-cols-2 gap-6">
              {siteConfig.routeStats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-primary font-heading">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Map Area */}
        <div className="relative bg-slate-50/50 overflow-hidden min-h-[500px] flex items-center justify-center p-6 lg:p-12">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // Spring-like ease
              className="relative w-full max-w-[480px] h-[600px] lg:h-[700px]"
            >
              <div className="absolute inset-0 bg-white border border-slate-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.06)] overflow-hidden flex items-center justify-center">
                
                {/* The base map */}
                <Image
                  src="/route-map-visual.png"
                  alt="Kerala High Speed Rail route visual overview"
                  fill
                  className={`object-cover object-center transition-all duration-1000 ease-out ${
                    activeFeature === 1 ? 'scale-[1.15] opacity-20 blur-[2px]' : 
                    activeFeature === 2 ? 'scale-[1.05] opacity-30 blur-[1px]' : 
                    'scale-100 opacity-100'
                  }`}
                />
                
                {/* Overlay for Feature 1: Nodes */}
                {activeFeature === 1 && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    className="absolute inset-0 z-10"
                  >
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }} 
                        animate={{ pathLength: 1, opacity: 1 }} 
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d="M 35% 25% Q 40% 50% 50% 70% T 75% 25%" 
                        fill="none" 
                        stroke="rgba(13,45,82,0.15)" 
                        strokeWidth="4" 
                        strokeDasharray="8 8"
                      />
                    </svg>
                    
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.3 }} className="absolute top-[25%] left-[35%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="h-5 w-5 bg-primary rounded-full border-[3px] border-white shadow-lg"></div>
                      <div className="mt-2 bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-md border border-slate-100 text-slate-700">North Hub</div>
                    </motion.div>
                    
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.5 }} className="absolute top-[70%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="h-6 w-6 bg-accent rounded-full border-[3px] border-white shadow-lg flex items-center justify-center">
                         <div className="h-2 w-2 bg-white rounded-full"></div>
                      </div>
                      <div className="mt-2 bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-md border border-slate-100 text-slate-700">Central Junction</div>
                    </motion.div>
                    
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.7 }} className="absolute top-[25%] left-[75%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="h-5 w-5 bg-primary rounded-full border-[3px] border-white shadow-lg"></div>
                      <div className="mt-2 bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-md border border-slate-100 text-slate-700">South Terminus</div>
                    </motion.div>
                  </motion.div>
                )}

                {/* Overlay for Feature 2: Connectivity */}
                {activeFeature === 2 && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-tr from-primary/5 to-transparent"
                  >
                     <div className="relative z-20 flex flex-col items-center">
                        <div className="flex items-center gap-6 mb-8">
                          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="h-20 w-20 rounded-[1.25rem] bg-white shadow-xl flex items-center justify-center border border-slate-100 relative">
                             <Train className="h-8 w-8 text-primary" />
                             <div className="absolute -bottom-3 bg-slate-800 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Rail</div>
                          </motion.div>
                          
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} className="flex gap-1">
                             <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                             <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                             <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                          </motion.div>
                          
                          <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="h-20 w-20 rounded-[1.25rem] bg-white shadow-xl flex items-center justify-center border border-slate-100 relative">
                             <Plane className="h-8 w-8 text-accent" />
                             <div className="absolute -bottom-3 bg-accent text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Air</div>
                          </motion.div>
                        </div>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-sm font-bold tracking-[0.2em] uppercase text-slate-600 bg-white/90 backdrop-blur-md px-6 py-2.5 rounded-full shadow-sm border border-slate-100 mt-2">Seamless Transfer</motion.p>
                     </div>
                  </motion.div>
                )}

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

