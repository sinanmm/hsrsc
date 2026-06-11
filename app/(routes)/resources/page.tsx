"use client"

import * as React from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Search, FileText, Download, FileQuestion, BookOpen, Newspaper } from "lucide-react"

const resources = [
  { id: 1, type: "Article", title: "Understanding High-Speed Rail Technology", category: "Awareness", icon: <Newspaper className="h-5 w-5" /> },
  { id: 2, type: "Report", title: "Socio-Economic Impact Study 2024", category: "Reports", icon: <FileText className="h-5 w-5" /> },
  { id: 3, type: "Brochure", title: "HSRSC Official Information Pamphlet", category: "Brochures", icon: <BookOpen className="h-5 w-5" /> },
  { id: 4, type: "Guide", title: "Land Acquisition Rights & Procedures", category: "Public Communication", icon: <FileText className="h-5 w-5" /> },
  { id: 5, type: "Myth vs Fact", title: "Debunking Environmental Misinformation", category: "Myth vs Fact", icon: <FileQuestion className="h-5 w-5" /> },
  { id: 6, type: "PDF", title: "Annual Compliance Report 2023", category: "Reports", icon: <Download className="h-5 w-5" /> },
]

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [filter, setFilter] = React.useState("All")

  const categories = ["All", ...Array.from(new Set(resources.map(r => r.category)))]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === "All" || resource.category === filter
    return matchesSearch && matchesFilter
  })

  return (
    <>
      <PageHeader 
        title="Resources & Awareness" 
        description="Access reports, articles, and factual communication materials."
      />
      <section className="py-20 bg-slate-50 min-h-[60vh]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full pl-10 pr-4 py-2 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="py-2 px-4 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="p-2 bg-slate-100 rounded-lg text-primary">
                      {resource.icon}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {resource.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex-1 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <button className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mt-auto w-fit">
                    View Document <ArrowUpRightIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
              <FileQuestion className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-1">No resources found</h3>
              <p className="text-slate-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}

        </div>
      </section>
    </>
  )
}

function ArrowUpRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}
