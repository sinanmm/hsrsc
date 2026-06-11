"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ChevronRight, Menu, X } from "lucide-react"

import { siteConfig } from "@/config/site"
import { cn } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-background/90 backdrop-blur-md">
      <div className="container-shell">
        <div className="flex min-h-24 items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-4">
              <div className="rounded-2xl border border-primary/10 bg-white p-2 shadow-sm">
                <Image
                  src="/hsrsc-logo-mark.svg"
                  alt="HSRSC logo"
                  width={70}
                  height={70}
                  className="h-14 w-14 md:h-16 md:w-16"
                  priority
                />
              </div>
              <div className="max-w-[14rem]">
                <span className="block font-heading text-lg font-bold leading-tight text-primary md:text-xl">
                  {siteConfig.shortName}
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Public Support Committee
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden xl:flex items-center rounded-full border border-primary/10 bg-white/80 px-3 py-2 shadow-sm">
            {siteConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-primary",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                )}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex xl:hidden items-center rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            Menu
          </div>

          <button
            className="xl:hidden rounded-full border border-primary/10 bg-white p-3 text-foreground shadow-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="xl:hidden border-t border-primary/10 bg-white/95">
          <nav className="container-shell flex flex-col py-4">
            {siteConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{item.title}</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
