import * as React from "react"
import { cn } from "@/components/ui/button"

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  eyebrow?: string
}

export function PageHeader({ title, description, eyebrow, className, ...props }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-primary/10 bg-white py-18 md:py-24",
        className
      )}
      {...props}
    >
      <div className="navy-overlay absolute inset-0 opacity-[0.96]"></div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
      <div className="container-shell relative z-10 max-w-4xl text-center">
        {eyebrow && (
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/80 md:text-xl">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
