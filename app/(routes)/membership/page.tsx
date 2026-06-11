import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { MembershipForm } from "@/components/forms/MembershipForm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Shield, HeartHandshake, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Membership",
  description: "Join HSRSC and support the cause of responsible infrastructure growth.",
}

export default function MembershipPage() {
  return (
    <>
      <PageHeader 
        title="Membership" 
        description="Become a part of the movement for sustainable and transparent development."
      />
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Membership Eligibility</h2>
                <p className="text-slate-600 mb-6">
                  Membership is open to any citizen over the age of 18 who subscribes to the aims and objectives of the HSRSC, has a clean legal record, and is committed to working for the public benefit without personal profit motives.
                </p>
                
                <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">Categories of Membership</h3>
                <div className="space-y-4">
                  <Card className="shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <Award className="text-accent-gold h-5 w-5" />
                        <CardTitle className="text-lg">Founder Member</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="text-slate-600 text-sm">
                      Individuals who initiated the formation of the committee. They have permanent voting rights and serve as the core advisory backbone.
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <HeartHandshake className="text-primary h-5 w-5" />
                        <CardTitle className="text-lg">General Member</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="text-slate-600 text-sm">
                      Individuals admitted upon payment of the prescribed subscription fee. They participate in general body meetings and elect the executive committee.
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <Shield className="text-slate-400 h-5 w-5" />
                        <CardTitle className="text-lg">Honorary Member</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="text-slate-600 text-sm">
                      Distinguished persons invited by the Executive Committee to guide the organization. They do not have voting rights but provide invaluable expertise.
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Rights & Responsibilities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Member Rights</h4>
                    <ul className="space-y-2">
                      {["Voting in General Body meetings", "Proposing amendments", "Access to audit reports", "Participation in organizational events"].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Member Responsibilities</h4>
                    <ul className="space-y-2">
                      {["Upholding the constitution of HSRSC", "Paying annual subscriptions on time", "Participating in awareness drives", "Maintaining public decorum"].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8 sticky top-28">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Apply for Membership</h2>
                <p className="text-slate-500 text-sm mb-6">Fill out the form below to register your interest. Our coordination team will reach out to you.</p>
                <MembershipForm />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
