import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import content from "@/lib/content.json"
import JsonLd from "@/components/json-ld"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Source One | Global Talent, Payroll & Compliance",
  description:
    "Scale global teams with compliance, payroll, and staffing expertise. ISO-certified, AI-powered sourcing, and flexible engagement models.",
  openGraph: {
    title: "Source One | Global Talent, Payroll & Compliance",
    description: "Scale global teams with compliance, payroll, and staffing expertise.",
    url: "https://msourceone.com", // Replace with actual URL
    siteName: "Source One",
    images: [
      {
        url: "/og-image.png", // Replace with actual OG image path
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd content={content} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
