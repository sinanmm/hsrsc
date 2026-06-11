"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"

import { siteConfig } from "@/config/site"

const message = encodeURIComponent(
  "Hello HSRSC, I would like to know more about your public awareness initiatives."
)

export function WhatsAppButton() {
  return (
    <Link
      href={`https://wa.me/${siteConfig.contact.whatsappDigits}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#1f8f5f] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp Enquiry
    </Link>
  )
}
