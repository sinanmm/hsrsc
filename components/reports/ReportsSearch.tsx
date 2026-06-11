"use client"

import * as React from "react"
import { Download, FileText, Search } from "lucide-react"

import { siteConfig } from "@/config/site"

export function ReportsSearch() {
  const [query, setQuery] = React.useState("")

  const filteredReports = siteConfig.reports.filter((report) => {
    const target = `${report.title} ${report.category} ${report.summary}`.toLowerCase()
    return target.includes(query.toLowerCase())
  })

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search reports, briefings, and awareness documents"
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-base outline-none transition focus:border-primary"
        />
      </div>

      <div className="grid gap-6">
        {filteredReports.map((report) => (
          <div
            key={report.title}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
                    {report.category}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-slate-900">{report.title}</h3>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">{report.summary}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 lg:flex-col lg:items-end">
                <span className="text-sm font-semibold text-muted-foreground">{report.size}</span>
                <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredReports.length === 0 && (
          <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white p-10 text-center text-muted-foreground">
            No reports match your current search.
          </div>
        )}
      </div>
    </div>
  )
}
