import { PageHeader } from "@/components/layout/PageHeader"
import { ReportsSearch } from "@/components/reports/ReportsSearch"
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Reports",
  description:
    "Search and browse downloadable reports, citizen resources, and PDF-ready awareness material from HSRSC.",
  path: "/reports",
})

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reports"
        title="Downloadable reports and public resource documents"
        description="A PDF-ready reports section with search support for briefs, summaries, and citizen-facing awareness documents."
      />
      <section className="py-20">
        <div className="container-shell">
          <ReportsSearch />
        </div>
      </section>
    </>
  )
}
