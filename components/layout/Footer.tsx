import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, MessageSquareText, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="bg-[#091a2f] text-slate-300">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-1">
            <Link href="/" className="mb-5 flex items-center gap-4">
              <div className="rounded-2xl bg-white p-2 shadow-sm">
                <Image
                  src="/hsrsc-logo-mark.svg"
                  alt="HSRSC logo"
                  width={60}
                  height={60}
                  className="h-14 w-14"
                />
              </div>
              <div>
                <span className="block font-heading text-xl font-bold text-white">
                  {siteConfig.shortName}
                </span>
                <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Public Support Committee
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-accent hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.mainNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white">HSRSC Information</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.mainNav.slice(5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white">Contact</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquareText className="h-5 w-5 shrink-0 text-accent" />
                <span>{siteConfig.contact.contactPerson}, {siteConfig.contact.role}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>This is a public support committee website and not a government authority website.</p>
        </div>
      </div>
    </footer>
  )
}
