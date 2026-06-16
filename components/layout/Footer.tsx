import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, MessageSquareText, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="relative bg-[#050a10] text-slate-400 overflow-hidden">
      {/* Premium top border glow */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-50"></div>
      
      {/* Ambient background blur */}
      <div className="absolute top-0 right-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
      
      <div className="container-shell relative z-10 py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          
          <div className="xl:col-span-1">
            <Link href="/" className="mb-6 flex items-center gap-4 group">
              <div className="relative rounded-2xl border border-white/5 bg-white/5 p-2 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:bg-white/10 group-hover:border-white/20">
                <Image
                  src="/logo.png"
                  alt="HSRSC logo"
                  width={60}
                  height={60}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div>
                <span className="block font-heading text-xl font-bold text-white transition-colors duration-300 group-hover:text-accent">
                  {siteConfig.shortName}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 transition-colors duration-300 group-hover:text-slate-400">
                  Public Support Committee
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400 mb-8">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {siteConfig.socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative overflow-hidden rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-accent/50 hover:text-white hover:shadow-[0_0_15px_rgba(var(--accent),0.3)] hover:-translate-y-1"
                >
                  <span className="relative z-10">{link.label}</span>
                  <div className="absolute inset-0 z-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="h-px w-6 bg-accent"></span> Quick Links
            </h3>
            <ul className="space-y-3 text-sm font-medium">
              {siteConfig.mainNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group flex items-center gap-2 transition-all duration-300 hover:text-white hover:translate-x-1">
                    <span className="h-1 w-1 rounded-full bg-slate-700 transition-colors duration-300 group-hover:bg-accent"></span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="h-px w-6 bg-accent"></span> HSRSC Information
            </h3>
            <ul className="space-y-3 text-sm font-medium">
              {siteConfig.mainNav.slice(5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group flex items-center gap-2 transition-all duration-300 hover:text-white hover:translate-x-1">
                    <span className="h-1 w-1 rounded-full bg-slate-700 transition-colors duration-300 group-hover:bg-accent"></span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="h-px w-6 bg-accent"></span> Contact
            </h3>
            <ul className="space-y-5 text-sm">
              <li className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/5 transition-all duration-300 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:scale-110">
                  <MapPin className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-1" />
                </div>
                <span className="mt-1.5 leading-relaxed transition-colors duration-300 group-hover:text-slate-200">{siteConfig.contact.address}</span>
              </li>
              <li className="group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/5 transition-all duration-300 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:scale-110">
                  <Phone className="h-4 w-4 text-accent transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <span className="transition-colors duration-300 group-hover:text-slate-200">{siteConfig.contact.phone}</span>
              </li>
              <li className="group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/5 transition-all duration-300 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:scale-110">
                  <Mail className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                </div>
                <span className="transition-colors duration-300 group-hover:text-slate-200">{siteConfig.contact.email}</span>
              </li>
              <li className="group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/5 transition-all duration-300 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:scale-110">
                  <MessageSquareText className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                </div>
                <span className="transition-colors duration-300 group-hover:text-slate-200">{siteConfig.contact.contactPerson}, <span className="text-slate-500 text-xs uppercase tracking-wider">{siteConfig.contact.role}</span></span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs font-medium tracking-wide text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600"></span>
            This is a public support committee website and not a government authority website.
          </p>
        </div>
      </div>
    </footer>
  )
}
