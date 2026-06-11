import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/PageHeader"
import { ContactForm } from "@/components/forms/ContactForm"
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react"
import { siteConfig } from "@/config/site"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Contact HSRSC through office details or send an enquiry via WhatsApp-integrated form.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        eyebrow="Contact"
        title="Professional contact channels for public enquiries"
        description="Reach the HSRSC office directly or send your message through the integrated WhatsApp enquiry workflow."
      />
      <section className="py-20 bg-slate-50">
        <div className="container-shell">
          <div className="grid max-w-7xl gap-12 lg:grid-cols-[0.42fr_0.58fr]">
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-3xl font-bold text-slate-900">Office Information</h2>
                <p className="mt-5 text-base leading-8 text-slate-600">
                  HSRSC maintains a professional public contact channel for awareness-related enquiries, programme coordination, and information requests.
                </p>
              </div>

              <div className="space-y-5 rounded-[2rem] bg-white p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{siteConfig.contact.officeName}</h3>
                    <div className="space-y-1 text-sm leading-relaxed text-slate-600">
                      {siteConfig.contact.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Public Contact</h3>
                    <p className="text-slate-600 text-sm">{siteConfig.contact.contactPerson}</p>
                    <p className="text-slate-500 text-sm">{siteConfig.contact.role}</p>
                    <p className="mt-2 text-slate-600 text-sm">{siteConfig.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email Address</h3>
                    <p className="text-slate-600 text-sm">{siteConfig.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <MessageCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">WhatsApp Support</h3>
                    <p className="text-slate-600 text-sm">{siteConfig.contact.whatsapp}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
                <p className="text-sm text-yellow-800">
                  <span className="font-semibold">Communication Note:</span> This is a public support committee website and not a government authority portal. Please rely on official government notifications for statutory decisions and approvals.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-[2rem] shadow-lg border border-slate-200 p-6 md:p-10">
                <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
