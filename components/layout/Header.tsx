"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ChevronRight, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { siteConfig } from "@/config/site"
import { cn } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [hoveredPath, setHoveredPath] = React.useState<string | null>(null)

  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 border-b border-primary/10 shadow-lg shadow-primary/5 backdrop-blur-lg"
          : "bg-background/90 border-b border-white/40 backdrop-blur-md"
      )}
    >
      <div className="container-shell">
        <div
          className={cn(
            "flex items-center justify-between gap-6 transition-all duration-300",
            isScrolled ? "min-h-20" : "min-h-24"
          )}
        >
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center group">
              <div className="relative overflow-hidden transition-all duration-300">
                <Image
                  src="/logo.png"
                  alt="HSRSC logo"
                  width={120}
                  height={120}
                  className={cn(
                    "object-contain transition-all duration-300",
                    isScrolled ? "h-16 w-16 md:h-20 md:w-20" : "h-20 w-20 md:h-24 md:w-24"
                  )}
                  priority
                />
              </div>
              <div className="max-w-[14rem]">
                <span className="block font-heading text-lg font-bold leading-tight text-primary md:text-xl transition-colors duration-200 group-hover:text-secondary">
                  {siteConfig.shortName}
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Public Support Committee
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden xl:flex items-center gap-1">
            {siteConfig.mainNav.map((item) => {
              const isContact = item.title === "Contact"
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredPath(item.href)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                    isContact
                      ? "ml-4 bg-primary text-white shadow-md hover:bg-primary/90 hover:shadow-lg"
                      : pathname === item.href
                        ? "text-primary"
                        : "text-slate-600 hover:text-primary"
                  )}
                >
                  {!isContact && pathname === item.href && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-1.5 left-4 right-4 h-[2px] rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {!isContact && hoveredPath === item.href && pathname !== item.href && (
                    <motion.span
                      layoutId="hoverNav"
                      className="absolute inset-0 z-0 rounded-full bg-slate-100"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </Link>
              )
            })}
          </nav>

          <div
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="hidden lg:flex xl:hidden items-center rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Menu
          </div>

          <button
            className="xl:hidden rounded-full border border-primary/10 bg-white p-3 text-foreground shadow-sm hover:bg-slate-50 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="xl:hidden border-t border-primary/10 bg-white/95 overflow-hidden"
          >
            <nav className="container-shell flex flex-col py-6 gap-2">
              {siteConfig.mainNav.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200",
                      pathname === item.href
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span>{item.title}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
