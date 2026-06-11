import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { Map, MapPin, GitMerge, TrendingUp, ShieldAlert } from "lucide-react"

export const metadata: Metadata = {
  title: "Branches & Expansion",
  description: "HSRSC regional chapters, expansion strategy, and area of operation.",
}

export default function BranchesPage() {
  return (
    <>
      <PageHeader 
        title="Branches & Expansion" 
        description="Growing our network to reach every affected community and stakeholder."
      />
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 max-w-6xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                <Map className="h-4 w-4" />
                Area of Operation
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">State-wide Reach, Local Impact</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                While our central headquarters orchestrates the overarching strategy, the true impact of HSRSC is felt through our localized presence. We operate primarily across Kerala, focusing intensely on districts directly adjacent to proposed high-speed rail corridors.
              </p>
              <ul className="space-y-4">
                {['Thiruvananthapuram', 'Kollam', 'Ernakulam', 'Thrissur', 'Kozhikode', 'Kasaragod'].map((district, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-accent shrink-0" />
                    <span className="font-medium text-slate-700">{district} Hubs</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl bg-white p-8 shadow-lg border border-slate-200 aspect-square md:aspect-video lg:aspect-square flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
              <Map className="h-32 w-32 text-primary/20 absolute" />
              <div className="relative z-10 text-center">
                <div className="text-5xl font-black text-primary mb-2">14</div>
                <div className="text-lg font-bold text-slate-700">Districts Covered</div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Expansion Strategy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6">
                  <GitMerge className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Regional Chapters</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Establishing dedicated chapters in major transit nodes. These chapters act as independent yet aligned entities that understand micro-local demographics and specific community anxieties.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Branch Units</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Penetrating deeper into rural and semi-urban panchayats through micro-units. These units facilitate direct door-to-door awareness campaigns and data collection.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6">
                  <ShieldAlert className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Central Supervision Model</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Despite decentralized operations, all branches strictly adhere to the central guidelines. No branch is authorized to operate bank accounts or make policy statements without HQ approval.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
