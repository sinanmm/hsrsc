import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, AlertCircle, FileSignature, CheckSquare, ChevronDown } from "lucide-react"

export const metadata: Metadata = {
  title: "Meetings & Compliance",
  description: "Operational guidelines, meeting structures, and compliance frameworks of HSRSC.",
}

export default function CompliancePage() {
  const complianceItems = [
    {
      title: "Notice Requirements",
      desc: "Clear guidelines on how and when members are notified prior to any official gathering.",
      details: "A minimum of 14 days written or digital notice is required for the Annual General Meeting. For Special General Meetings, a 7-day notice is mandatory. Executive Committee meetings require at least 3 days notice."
    },
    {
      title: "Quorum Overview",
      desc: "The minimum number of members required to constitute a valid meeting.",
      details: "One-third of the total registered members must be present to form a quorum for a General Body meeting. If the quorum is not met, the meeting is adjourned and reconvened as per bylaws where the present members constitute the quorum."
    },
    {
      title: "Records & Minutes",
      desc: "Mandatory documentation of all official proceedings and resolutions.",
      details: "The Secretary is responsible for maintaining a minute book. Every resolution passed in the Executive or General body must be recorded, signed by the Chairman, and made available for member inspection."
    },
    {
      title: "Amendments",
      desc: "The process for altering the constitution or bylaws of the organization.",
      details: "Any amendment to the aims, objectives, or rules requires a 3/4th majority vote of the members present at a specially convened General Body meeting, subject to registrar approval."
    }
  ]

  return (
    <>
      <PageHeader 
        title="Meetings & Compliance" 
        description="Ensuring orderly, democratic, and lawful functioning across all levels."
      />
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Types of Meetings</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <CalendarDays className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Annual General Meeting</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 text-sm">
                  Held once a year within six months of the financial year end. Used to pass the audited accounts, elect the new executive committee, and present the annual report.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <AlertCircle className="h-8 w-8 text-accent mb-2" />
                  <CardTitle>Special General Meeting</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 text-sm">
                  Convened by the Executive Committee or upon written requisition by 1/3rd of the members to address urgent issues that cannot wait until the AGM.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <FileSignature className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Executive Meetings</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 text-sm">
                  Held at least once every three months to manage day-to-day affairs, approve expenses, and review the progress of awareness campaigns.
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <CheckSquare className="h-8 w-8 text-slate-900" />
              <h2 className="text-2xl font-bold text-slate-900">Compliance Framework</h2>
            </div>
            
            <div className="space-y-4">
              {complianceItems.map((item, i) => (
                <details key={i} className="group bg-white rounded-lg shadow-sm border border-slate-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between p-6 text-slate-900 font-medium hover:bg-slate-50">
                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="text-sm text-slate-500 font-normal mt-1">{item.desc}</p>
                    </div>
                    <span className="relative size-5 shrink-0 ml-4">
                      <ChevronDown className="absolute inset-0 size-5 transition-transform duration-300 group-open:-rotate-180" />
                    </span>
                  </summary>
                  <div className="px-6 pb-6 pt-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100 mt-2">
                    {item.details}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
