import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCircle, Briefcase, Network, Building } from "lucide-react"

export const metadata: Metadata = {
  title: "Governance",
  description: "The governance structure and organizational framework of the HSRSC.",
}

export default function GovernancePage() {
  const structure = [
    { title: "General Body", icon: <Users className="h-6 w-6" />, desc: "The supreme authority of HSRSC, comprising all registered members who participate in the Annual General Meetings." },
    { title: "Executive Committee", icon: <Briefcase className="h-6 w-6" />, desc: "The core decision-making body responsible for the day-to-day operations and strategic direction of the committee." },
    { title: "Chairman", icon: <UserCircle className="h-6 w-6" />, desc: "The organizational head responsible for presiding over meetings and guiding the overall vision." },
    { title: "Secretary", icon: <UserCircle className="h-6 w-6" />, desc: "The chief administrative officer managing correspondence, records, and executive implementation." },
    { title: "Treasurer", icon: <UserCircle className="h-6 w-6" />, desc: "The financial custodian responsible for fund management, accounts, and ensuring transparent audits." },
    { title: "Advisory Council", icon: <Network className="h-6 w-6" />, desc: "A panel of experts (legal, technical, social) providing strategic counsel to the Executive Committee." },
  ]

  const wings = [
    "Coordinators", "Departments", "Youth Wing", "Women's Wing", "Volunteer Wing", "Regional Units"
  ]

  return (
    <>
      <PageHeader 
        title="Governance Structure" 
        description="A transparent, accountable, and highly organized institutional framework."
      />
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Core Leadership</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {structure.map((item, i) => (
                <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="bg-primary/5 rounded-t-xl border-b border-primary/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary text-white rounded-lg flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
            <div className="text-center mb-10">
              <Building className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Departments & Wings</h2>
              <p className="text-slate-600">Specialized operational units driving specific initiatives on the ground.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
              {wings.map((wing, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-100 font-semibold text-primary hover:bg-primary hover:text-white transition-colors cursor-default">
                  {wing}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
