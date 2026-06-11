import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { Wallet, PieChart, Landmark, ShieldCheck, FileSearch, Banknote } from "lucide-react"

export const metadata: Metadata = {
  title: "Finance & Transparency",
  description: "Financial structure, audit processes, and transparency measures of HSRSC.",
}

export default function FinancePage() {
  const financeItems = [
    { title: "Source of Income", icon: <Wallet className="h-6 w-6" />, desc: "Generated strictly through legal means, primarily membership subscriptions, voluntary donations, and approved grants." },
    { title: "Corpus Fund", icon: <Landmark className="h-6 w-6" />, desc: "A base operational fund maintained to ensure the long-term sustainability of the committee's awareness activities." },
    { title: "Fund Utilization", icon: <PieChart className="h-6 w-6" />, desc: "Funds are solely utilized to fulfill the stated objectives: awareness campaigns, legal counsel for the public, and administrative logistics." },
    { title: "Audit Process", icon: <FileSearch className="h-6 w-6" />, desc: "Accounts are audited annually by an independent certified Chartered Accountant appointed during the AGM." },
    { title: "Transparency Measures", icon: <ShieldCheck className="h-6 w-6" />, desc: "All major expenditures are pre-approved by the Executive Committee and records are open for member inspection." },
    { title: "Non-Distribution Principle", icon: <Banknote className="h-6 w-6" />, desc: "No part of the income or property shall be paid or transferred directly or indirectly by way of profit to any member." },
  ]

  return (
    <>
      <PageHeader 
        title="Finance & Transparency" 
        description="Our commitment to ethical fund management and complete financial accountability."
      />
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Financial Framework</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                HSRSC operates on a strict non-profit model. Every contribution we receive is channeled directly into public welfare and awareness initiatives.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {financeItems.map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 rail-gradient opacity-10"></div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-white mb-4">Accountability is Our Foundation</h2>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  We believe that public trust is earned through absolute transparency. Detailed financial summaries are presented to the General Body annually, ensuring every member knows exactly how funds are empowering the community.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm border border-white/20">
                  <ShieldCheck className="h-4 w-4 text-accent-gold" />
                  100% Non-Profit Operation
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  )
}
