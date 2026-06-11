import type { Metadata } from "next"
import { Merriweather, Source_Sans_3 } from "next/font/google"
import "./globals.css"

import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { WhatsAppButton } from "@/components/layout/WhatsAppButton"
import { siteConfig } from "@/config/site"
import { getOrganizationSchema } from "@/lib/metadata"

const headingFont = Merriweather({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700"],
})

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.baseUrl),
  keywords: [
    "High Speed Rail",
    "HSRSC",
    "Kerala High Speed Rail",
    "Public Awareness",
    "Public Awareness",
    "Sustainable Transport",
    "Infrastructure Communication",
  ],
  alternates: {
    canonical: siteConfig.baseUrl,
  },
  authors: [{ name: "HSRSC" }],
  creator: "HSRSC",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.baseUrl,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationSchema = getOrganizationSchema()

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${headingFont.variable} ${bodyFont.variable} min-h-screen bg-background text-foreground antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
